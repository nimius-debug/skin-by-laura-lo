// Phone-first homepage (Dec 2026): products and one clear next step first.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { toString } from "../src/html.js";
import { homePage } from "../src/pages/home.js";
import { routineTile } from "../src/pages/routineComponents.js";
import { ROUTINES, resolveRoutine } from "../src/routines.js";
import { treatmentsPage } from "../src/pages/content.js";

const product = (slug, name, priceCents, extra = {}) => ({
  slug, name, priceCents, regularPriceCents: priceCents, available: true, category: "Cleansers",
  image: `https://img.example/${slug}.jpg`, defaultVariation: { id: `V_${slug}`, priceCents, inStock: true }, ...extra,
});
const slugs = [...new Set(ROUTINES.flatMap((routine) => routine.products.map((item) => item.slug)))];
const products = slugs.map((slug, index) => product(slug, `Product ${index}`, 1000 + index * 100));
products.push(product("sunny", "Sunny SPF", 3200, { category: "Sunscreen" }));

const home = toString(homePage({ products, cfg: {} }));

const order = ["data-home-hero", "home-needs", "home-best", 'id="routines"', "home-proof", 'id="about"', "skin-audit-section", "home-care"];
const at = order.map((marker) => home.indexOf(marker));
assert.ok(at.every((value, index) => value > 0 && (index === 0 || value > at[index - 1])), `sections in order: ${order.join(", ")}`);
console.log("PASS  hero, skin needs, best sellers, routines, proof, about, skin check, facials + visit");

assert.equal((home.match(/class="button button-dark home-hero-main"/g) || []).length, 1, "the hero has one main button");
for (const routine of ROUTINES) {
  assert.match(home, new RegExp(`class="need-button"[^>]*data-routine-open="${routine.slug}"`), `${routine.need} opens its routine`);
}
assert.match(home, /href="\/shop\?category=Sunscreen"/, "Sunscreen opens the shop's sunscreen filter");
console.log("PASS  each skin need button opens its routine");

assert.equal((home.match(/class="rail-card"/g) || []).length, 8, "eight best sellers");
assert.match(home, /class="rail-add" data-add-to-cart="V_/, "best sellers add straight to the bag");
console.log("PASS  best sellers have a price and an add button");

const tile = toString(routineTile(resolveRoutine(ROUTINES[0], products)));
const parts = ["routine-photos", "routine-tile-need", "routine-tile-name", "routine-tile-line", "routine-tile-bonus", "routine-tile-meta", "routine-tile-cta"].map((cls) => tile.indexOf(cls));
assert.ok(parts.every((value, index) => value > 0 && (index === 0 || value > parts[index - 1])), "routine card: photos, need, name, line, bonus, price, then the button");
assert.match(tile, /Free Skin Check with Laura/);
assert.match(tile, /\d+ products<\/span><strong>\$/);
console.log("PASS  routine cards name the routine and its price before the button");

const about = await readFile(new URL("../public/media/laura-about.webp", import.meta.url));
assert.equal(about.subarray(8, 12).toString(), "WEBP");
assert.ok(about.length < 200_000, "the About me photo stays light");
assert.match(home, /data-home-sticky/, "phones get the Shop / Book bar");
console.log("PASS  About me photo and the phone bar are in place");

const treatments = toString(treatmentsPage());
assert.doesNotMatch(treatments, /&amp;#8212;/, "no escaped dash shows as text on Treatments");
console.log("PASS  Treatments has no stray &#8212;");
