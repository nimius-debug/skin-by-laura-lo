// The catalog is shared between copies of the Worker through the data
// center's cache, and the last good copy keeps the shop open when Square
// fails. Each import below with its own ?copy= query is a separate copy of
// the Worker, with its own in-memory catalog, like a new isolate.
import assert from "node:assert/strict";
import { settings } from "../src/config.js";
import { CHECKER_CATALOG } from "./helpers/checker-catalog.mjs";
import { shopIngredientIndex } from "../src/ingredient-checker.js";

const env = { SQUARE_ACCESS_TOKEN: "tok", SQUARE_LOCATION_ID: "LOC1", SQUARE_ENVIRONMENT: "sandbox" };
const cfg = settings(env);

// A stand-in for caches.default: stores the body and honours max-age.
let clock = Date.parse("2026-12-22T12:00:00Z");
const realNow = Date.now;
Date.now = () => clock;
const store = new Map();
globalThis.caches = { default: {
  async match(request) {
    const hit = store.get(request.url);
    if (!hit || clock > hit.until) return undefined;
    return new Response(hit.body, { headers: { "content-type": "application/json" } });
  },
  async put(request, response) {
    const maxAge = Number(/max-age=(\d+)/.exec(response.headers.get("cache-control"))?.[1] || 0);
    store.set(request.url, { body: await response.text(), until: clock + maxAge * 1000 });
  },
} };

let squareCalls = 0;
let squareDown = false;
globalThis.fetch = async (url, options) => {
  const u = new URL(url);
  squareCalls += 1;
  if (squareDown) return new Response("<html>Forbidden</html>", { status: 403 });
  const body = options?.body ? JSON.parse(options.body) : {};
  const json = (data) => new Response(JSON.stringify(data), { headers: { "content-type": "application/json" } });
  if (u.pathname === "/v2/catalog/search") return json(body.object_types?.includes("PRICING_RULE") ? { objects: [] } : CHECKER_CATALOG);
  return json({});
};

let copies = 0;
const newCopy = async () => (await import(`../src/square.js?copy=${++copies}`)).getCatalog;
const quiet = async (fn) => {
  const original = console.error;
  const logged = [];
  console.error = (...args) => logged.push(args.join(" "));
  try { return { value: await fn(), logged }; } finally { console.error = original; }
};

// ------------------------------------------------------- shared between copies
const first = await newCopy();
const fromSquare = await first(env, cfg);
assert.ok(fromSquare.length >= 5, "the first copy reads the catalog from Square");
const callsAfterFirst = squareCalls;
assert.ok(callsAfterFirst > 0);

const second = await newCopy();
const fromShared = await second(env, cfg);
assert.equal(squareCalls, callsAfterFirst, "a second copy reads the shared catalog, not Square");
assert.deepEqual(fromShared, fromSquare, "the shared catalog is the same catalog");
const kept = await second(env, cfg, { includePackages: true });
assert.equal(await second(env, cfg, { includePackages: true }), kept, "and then keeps it in memory");
assert.equal(squareCalls, callsAfterFirst);
console.log("PASS  a new copy of the Worker reads the catalog other copies already fetched");

// -------------------------------------------------- refreshed after it expires
clock += (cfg.catalogTtlSeconds + 1) * 1000;
const third = await newCopy();
await third(env, cfg);
assert.ok(squareCalls > callsAfterFirst, "an expired shared catalog is fetched from Square again");
console.log("PASS  an expired catalog is fetched from Square again");

// ------------------------------------------------- Square down: last good copy
clock += (cfg.catalogTtlSeconds + 1) * 1000;
squareDown = true;
const fourth = await newCopy();
const before = squareCalls;
const { value: stale, logged } = await quiet(() => fourth(env, cfg));
assert.deepEqual(stale, fromSquare, "the last good catalog is shown when Square fails");
assert.ok(logged.some((line) => /last good catalog/.test(line)));
const afterFailure = squareCalls;
assert.ok(afterFailure > before);
await fourth(env, cfg);
assert.equal(squareCalls, afterFailure, "Square isn't asked again straight after a failure");
clock += 31 * 1000;
await quiet(() => fourth(env, cfg));
assert.ok(squareCalls > afterFailure, "it tries Square again after the wait");
console.log("PASS  a Square failure shows the last good catalog and backs off");

// ----------------------------------------- too old to show, or nothing to show
clock += 31 * 60 * 1000;
const fifth = await newCopy();
await assert.rejects(quiet(() => fifth(env, cfg)), /403/, "a catalog older than 30 minutes isn't shown");
const afterOld = squareCalls;
await assert.rejects(fifth(env, cfg), /waiting before retrying/);
assert.equal(squareCalls, afterOld, "a copy with nothing to show still waits before asking Square again");
console.log("PASS  with no recent catalog the failure shows, without hammering Square");

// ------------------------------------------------------- previews stay private
squareDown = false;
const sixth = await newCopy();
await sixth(env, cfg, { at: new Date("2026-11-27T12:00:00Z") });
const shared = JSON.parse(store.get(new URL("/__internal/square-catalog", cfg.siteUrl).toString()).body);
assert.ok(shared.fetchedAt < clock - 60 * 1000, "a preview read never replaces the shared catalog");
console.log("PASS  a campaign preview read is never shared");

// ---------------------------------------------- the ingredient index is reused
const products = await sixth(env, cfg, { includePackages: true });
assert.equal(shopIngredientIndex(products), shopIngredientIndex(products), "one index per catalog");
const rebuilt = shopIngredientIndex(products.slice());
assert.equal(rebuilt.checked[0].result, shopIngredientIndex(products).checked[0].result,
  "a rebuilt index reuses each product's formula check");
console.log("PASS  a new catalog reuses the formula checks");

// ------------------------------------------------ bot probes skip the catalog
const worker = (await import("../src/index.js")).default;
const beforeProbes = squareCalls;
for (const path of ["/.env", "/wp-login.php", "/woolentor-template/x", "/product-tag/serum"]) {
  const response = await worker.fetch(new Request(`https://test.skinbylauralo.com${path}`), env);
  assert.equal(response.status, 404, `${path} is not found`);
  assert.match(await response.text(), /<html/i, "with the normal not-found page");
}
assert.equal(squareCalls, beforeProbes, "without asking Square for the catalog");
const shop = await worker.fetch(new Request("https://test.skinbylauralo.com/shop"), env);
assert.equal(shop.status, 200);
assert.ok(squareCalls > beforeProbes || store.size > 0, "real pages still read the catalog");
console.log("PASS  a bot probing for unknown paths gets a 404 without a catalog read");

Date.now = realNow;
console.log("\nAll catalog sharing tests passed.");
