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

// Round 2 (Dec 3): gaps found while testing on phones and laptops.
const { shopPage } = await import("../src/pages/shop.js");
const { cartPage } = await import("../src/pages/cart.js");
const { STYLES } = await import("../src/styles.js");
const { CLIENT_JS } = await import("../src/client/cart.js");
const acneWash = product("calm-wash", "Calm Wash", 2400, { description: "A gentle gel for acne-prone skin." });
const shop = toString(shopPage({ products: [acneWash], cfg: { squareConnected: true }, connected: true }));
assert.match(shop, /data-search="calm wash cleansers a gentle gel for acne-prone skin\."/, "search also looks at the category and description");
assert.match(CLIENT_JS, /getAttribute\("data-search"\)/);
console.log("PASS  shop search finds products by what they treat, not only by name");

const bag = toString(cartPage({ cfg: {}, products }));
const emptyState = bag.slice(bag.indexOf("data-cart-empty-template"));
assert.doesNotMatch(emptyState.slice(0, emptyState.indexOf("</template>")), /<h1|Your bag<\/p>/, "the empty bag doesn't repeat the page title");
assert.match(bag, /data-bag-extras-title/);
assert.match(CLIENT_JS, /Start with a <em>best seller<\/em>/, "an empty bag offers best sellers");
console.log("PASS  empty bag: one title, then best sellers to start with");

assert.match(STYLES, /--btn-bg: var\(--ink\);/, "main buttons are solid moss green");
assert.match(STYLES, /\.announcement \{ min-height: 44px;[^}]*font-size: 14px/, "the free shipping bar is easy to read");
assert.doesNotMatch(STYLES, /\.product-gallery \{ position: relative; \}/, "the product photo is not pushed down on laptops");
assert.match(STYLES, /@media \(min-width: 761px\) \{\n  \.home-rail \{ grid-auto-flow: row;/, "laptops see rows as grids, no swiping");
console.log("PASS  moss buttons, bigger shipping bar, laptop grids");

assert.match(CLIENT_JS, /Escape also closes the phone menu/);
assert.match(CLIENT_JS, /closest\('a\[href\$="#search"\]'\)/, "the search icon works when already on the shop");
console.log("PASS  Escape closes the phone menu; search icon focuses search on the shop");

// Polish pass (Dec 3): real type pair, sentence-case buttons, no gimmicks.
for (const font of ["newsreader.woff2", "newsreader-italic.woff2", "instrument-sans.woff2"]) {
  const file = await readFile(new URL(`../public/fonts/${font}`, import.meta.url));
  assert.equal(file.subarray(0, 4).toString(), "wOF2", `${font} is a woff2 font`);
}
assert.match(STYLES, /--font-serif: "Newsreader"/);
assert.match(STYLES, /--font-sans: "Instrument Sans"/);
assert.match(STYLES, /\.button \{ min-height: 50px;[^}]*text-transform: none;/, "buttons are sentence case");
assert.doesNotMatch(STYLES, /\.button-dark::after/, "no shine sweep on buttons");
assert.doesNotMatch(CLIENT_JS, /\n    initTilt\(\);/, "no 3D card tilt");
console.log("PASS  self-hosted Newsreader + Instrument Sans, sentence-case buttons, no gimmicks");

// About me (Dec 3): Laura's story, with a short teaser on the homepage.
const { aboutPage } = await import("../src/pages/content.js");
const aboutHtml = toString(aboutPage());
for (const part of ['id="story"', "Every skin is its own", "constant battle", "From finance to", "Come as <em>you are.</em>", "I can&#8217;t wait to meet you."]) {
  assert.ok(aboutHtml.includes(part), `the About page has: ${part}`);
}
assert.match(home, /href="\/about#story">Read my story/, "the homepage teaser links to the full story");
console.log("PASS  About page tells Laura's story; the homepage teaser links to it");
