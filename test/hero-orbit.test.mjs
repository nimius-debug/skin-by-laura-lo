import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { CLIENT_RESULTS } from "../src/config.js";
import { toString } from "../src/html.js";
import { page } from "../src/layout.js";
import { homePage } from "../src/pages/home.js";

// The homepage hero is now a simple photo + one button (phone-first redesign,
// Dec 2026). The client results moved to the "Real results" swipe row, so
// this test keeps only what still applies: the six optimized result images
// and the cache-busting asset URLs.
const markup = toString(homePage({ products: [], cfg: {} }));
assert.equal(CLIENT_RESULTS.images.length, 6, "all six supplied transformations are listed");
for (const result of CLIENT_RESULTS.images) {
  assert.ok(markup.includes(`src="${result.src}"`), `${result.src} shows in the Real results row`);
}

for (const result of CLIENT_RESULTS.images) {
  const image = await readFile(new URL(`../public${result.src}`, import.meta.url));
  assert.equal(image.subarray(0, 4).toString(), "RIFF", `${result.src} is an optimized WebP asset`);
  assert.equal(image.subarray(8, 12).toString(), "WEBP", `${result.src} has a valid WebP header`);
  assert.ok(image.length < 300_000, `${result.src} stays lightweight enough to preload`);
}

const document = page({ body: "", cfg: { shippingEnabled: false, pickupEnabled: false } });
assert.match(document, /styles\.css\?v=\d{8}-[a-z-]+"/, "the shared CSS bypasses stale caches");
assert.match(document, /cart\.js\?v=\d{8}-[a-z-]+"/, "the client script bypasses stale caches");

console.log("PASS  client results show on the homepage as light WebP images");


