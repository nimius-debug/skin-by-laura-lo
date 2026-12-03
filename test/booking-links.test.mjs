import assert from "node:assert/strict";
import { homePage } from "../src/pages/home.js";
import { BOOKING_URL, VIRTUAL_CONSULTATION_URL, SKIN_AUDIT_URL } from "../src/config.js";
import { toString } from "../src/html.js";

const markup = toString(homePage({ products: [], cfg: {} }));

assert.match(
  markup,
  new RegExp(`href="${VIRTUAL_CONSULTATION_URL}"[^>]*>Book an online skin visit`),
  "the online visit link opens the Virtual Skin Consultation directly",
);
assert.match(
  markup,
  new RegExp(`href="${BOOKING_URL}"[^>]*>Book a facial`),
  "general treatment booking still opens the complete service menu",
);
assert.match(
  markup,
  new RegExp(`href="${SKIN_AUDIT_URL}"[^>]*>\\s*Get my free skin check`),
  "the free skin check opens the Skin Audit",
);

console.log("PASS  consultation CTA is direct while general booking stays general");
