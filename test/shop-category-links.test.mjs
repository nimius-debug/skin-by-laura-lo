// Each shop category has its own link (/shop/<slug>): the shop opens with
// that category already picked, and the link preview names the category.
import assert from "node:assert/strict";
import worker from "../src/index.js";
import { CLIENT_JS } from "../src/client/cart.js";
import { categorySlug, shopCategories } from "../src/shop-categories.js";
import { squareFetch, SQUARE_ENV, ROUTINE_CATALOG } from "./helpers/routine-catalog.mjs";

ROUTINE_CATALOG.objects.push({
  id: "MASK", type: "ITEM", present_at_all_locations: true, item_data: {
    name: "Calming Sheet Mask", ecom_visibility: "VISIBLE", image_ids: ["IMG_MASK"],
    categories: [{ id: "CAT_MASK" }], reporting_category: { id: "CAT_MASK" },
    variations: [{ id: "V_MASK", item_variation_data: { pricing_type: "FIXED_PRICING",
      price_money: { amount: 900, currency: "USD" }, track_inventory: false } }],
  },
});
ROUTINE_CATALOG.related_objects.push(
  { id: "CAT_MASK", type: "CATEGORY", category_data: { name: "Masks & Peels" } },
  { id: "IMG_MASK", type: "IMAGE", image_data: { url: "https://items-images-production.s3.us-west-2.amazonaws.com/files/mask.jpg" } },
);

globalThis.fetch = squareFetch(globalThis.fetch);
const env = { ...SQUARE_ENV };
const get = (path) => worker.fetch(new Request(`https://test.skinbylauralo.com${path}`), env);

assert.equal(categorySlug("Masks & Peels"), "masks-and-peels");
assert.equal(categorySlug("Lips + eyes"), "lips-and-eyes");
assert.deepEqual(shopCategories([{ category: "Routines" }]).map((c) => c.slug), ["routines-1"], "a category can't take the Routines link");
console.log("PASS  category names become tidy link slugs");

let body = await (await get("/shop")).text();
assert.match(body, /<a href="\/shop" class="active"[^>]*data-filter="all"/, "All is picked on /shop");
assert.match(body, /<a href="\/shop\/masks-and-peels" class=""[^>]*data-filter="Masks &amp; Peels"/, "each pill is a real link");
assert.match(body, /<a href="\/shop\/routines"[^>]*data-view-routines/, "the Routines pill is a link too");
assert.match(body, /data-shop-share/, "the shop has a Share button");
console.log("PASS  every pill on the shop is a link to its category");

let response = await get("/shop/masks-and-peels");
assert.equal(response.status, 200);
body = await response.text();
assert.match(body, /<title>Masks &amp; Peels · Shop · Skin by Laura Lo<\/title>/);
assert.match(body, /<meta property="og:url" content="[^"]*\/shop\/masks-and-peels" \/>/);
assert.match(body, /<meta property="og:image" content="[^"]*mask\.jpg" \/>/, "the preview photo is from the category");
assert.match(body, /<meta property="og:description" content="Masks &amp; Peels hand-picked by Laura Lo: 1 product/);
assert.match(body, /<a href="\/shop\/masks-and-peels" class="active"/, "the category arrives already picked");
assert.match(body, /<a href="\/shop" class=""/, "All is not picked");
assert.match(body, /data-shop-count>1 product</, "the count shows the category's products");
assert.match(body, /<div data-product-item hidden\s+data-category="Cleansers"/, "other categories' products are hidden");
assert.match(body, /<div data-product-item\s+data-category="Masks &amp; Peels"/, "the category's products show");
console.log("PASS  a category link opens the shop on that category with its own preview");

body = await (await get("/shop/routines")).text();
assert.match(body, /<a href="\/shop\/routines" class="filter-pill-routines active"/);
assert.match(body, /<div class="shop-routines" data-shop-routines>/, "routines show");
assert.match(body, /data-product-grid hidden/, "the product grid is hidden");
console.log("PASS  /shop/routines opens the Routines view");

response = await get("/shop/not-a-category");
assert.equal(response.status, 302);
assert.equal(response.headers.get("location"), "/shop");
response = await get("/shop?category=masks%20%26%20peels&utm_source=sms");
assert.equal(response.status, 302);
assert.equal(response.headers.get("location"), "/shop/masks-and-peels?utm_source=sms", "old ?category= links move to the new link");
response = await get("/product-category/cleansers/");
assert.equal(response.headers.get("location"), "/product-category/cleansers");
response = await get("/product-category/cleansers");
assert.equal(response.headers.get("location"), "/shop/cleansers", "old WordPress category links land on the category");
response = await get("/product-category/gone");
assert.equal(response.headers.get("location"), "/shop");
console.log("PASS  unknown and old category links still land somewhere useful");

body = await (await get("/sitemap.xml")).text();
assert.ok(body.includes("/shop/masks-and-peels") && body.includes("/shop/cleansers"));
console.log("PASS  every category link is in the sitemap");

assert.match(CLIENT_JS, /history\.pushState\(\{ shopPath: path \}/, "picking a pill changes the address");
assert.match(CLIENT_JS, /addEventListener\("popstate"/, "Back and Forward switch the pill");
assert.match(CLIENT_JS, /shareLink\(shareButton/, "the Share button shares the category link");
console.log("PASS  the site script keeps the address in step with the picked category");
