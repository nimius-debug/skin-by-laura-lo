import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { page } from "../src/layout.js";
import { STYLES } from "../src/styles.js";

const document = page({
  body: "",
  cfg: { shippingEnabled: false, pickupEnabled: false },
});
const logo = await readFile(new URL("../public/media/skin-logo.svg", import.meta.url), "utf8");

assert.match(document, /<img class="brand-logo" src="\/media\/skin-logo\.svg" alt="" width="750" height="300" \/>/, "the header uses the supplied logo asset");
assert.match(document, /aria-label="Skin by Laura Lo home"/, "the linked logo keeps an accessible name");
assert.match(logo, /viewBox="0 0 750 299\.999988"/, "the logo keeps its wide source viewBox");
assert.doesNotMatch(logo, /<text\b/i, "the logo is outlined and does not depend on installed fonts");
assert.match(STYLES, /\.routine-photos \{ display: grid; grid-template-columns: repeat\(3, minmax\(0, 1fr\)\);/, "routine photos sit side by side, never overlapping");
assert.match(document, /class="header-icon header-bag" href="\/cart"[\s\S]*?data-cart-count/, "phones get a bag icon with a count in the header");

console.log("PASS  supplied vector logo renders in the site header");
