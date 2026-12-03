// Site-wide constants and runtime-configurable settings.
// Anything a business owner might reasonably want to change lives here or in
// wrangler.toml [vars] — not buried in page markup.

import { campaignPhase } from "./campaign.js";
import { activeTheme } from "./themes.js";

export const BOOKING_URL =
  "https://book.squareup.com/appointments/rlfhvfyu6b6ltd/location/L8PR20K5XBXVQ";
export const VIRTUAL_CONSULTATION_URL =
  `${BOOKING_URL}/services/AIT25JGUYHWL7HC36TOB6JEJ`;
export const SKIN_AUDIT_URL = "https://audit.skinbylauralo.com/";
export const EGIFT_URL = "https://app.squareup.com/gift/MLPQV9JRB2FHB/order";
export const INSTAGRAM_URL = "https://www.instagram.com/skinbylauralo/";
export const SUPPORT_EMAIL = "skinbylauralo@gmail.com";

export const STUDIO = {
  name: "Skin by Laura Lo",
  street: "307 South Boulevard",
  suite: "Suite D",
  city: "Tampa",
  state: "FL",
  zip: "33606",
  mapsUrl:
    "https://maps.google.com/?q=307+South+Boulevard+Suite+D+Tampa+FL+33606",
};

export const HOURS = [
  ["Monday", "10:00am – 5:00pm"],
  ["Tuesday – Thursday", "Closed"],
  ["Friday", "10:00am – 5:00pm"],
  ["Saturday", "10:00am – 5:00pm · twice monthly"],
  ["Sunday", "10:00am – 5:00pm · once monthly"],
];

// Google rating shown on the homepage. Update as reviews accumulate.
export const RATING = { score: "5.0", count: 29 };

/**
 * Hero cutout — the image that breaks out of the frame on the homepage.
 *
 * MUST have a transparent background (PNG or WebP with alpha). A photo on a
 * white background will render as a visible rectangle and the pop-out effect
 * will not read. Portrait orientation, ideally 1200px+ on the long edge.
 *
 * Leave `src` null and the hero falls back to the first product image.
 */
export const HERO_IMAGE = {
  src: "/media/laura-hero.webp",
  alt: "Laura Lo, licensed esthetician, in her Tampa studio",
};

/**
 * Complete client transformations for the hero orbit. Each 4:5 image already
 * contains its matched after (top) and before (bottom), so a comparison never
 * separates while it travels around Laura. Use consenting clients' images
 * only and keep the chronological labels accurate.
 */
export const CLIENT_RESULTS = {
  images: [
    { src: "/media/result-composite-01.webp", alt: "Five-month in-person acne bootcamp result, after above and before below", label: "5 months of acne care" },
    { src: "/media/result-composite-02.webp", alt: "Six-month acne bootcamp and scar revision result, after above and before below", label: "6 months: acne and scars" },
    { src: "/media/result-composite-03.webp", alt: "Six-month acne bootcamp result, after above and before below", label: "6 months of acne care" },
    { src: "/media/result-composite-04.webp", alt: "Client skin transformation, after above and before below", label: "Clearer, calmer skin" },
    { src: "/media/result-composite-05.webp", alt: "Three-month in-person acne bootcamp result, after above and before below", label: "3 months of acne care" },
    { src: "/media/result-composite-06.webp", alt: "One-month virtual acne rosacea result, after above and before below", label: "1 month online: acne and redness" },
  ],
  caption: "Real client results",
};

// Gallery images. Add entries as real photography becomes available; the page
// renders an honest empty state until then rather than fake placeholders.
// Example: { src: "https://...", alt: "Before and after, acne treatment" }
export const GALLERY_IMAGES = [];

function num(value, fallback) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
}

function bool(value, fallback) {
  if (value === undefined || value === null || value === "") return fallback;
  return String(value).toLowerCase() === "true";
}

/** Resolve runtime settings from env vars, with safe defaults. */
export function settings(env = {}, now = new Date()) {
  const shippingEnabled = bool(env.SHIPPING_ENABLED, true);
  const timeZone = env.STORE_TIMEZONE || "America/New_York";

  // Black Friday 2026 (src/campaign.js). Off unless BLACK_FRIDAY_ENABLED is
  // "true", which is also the switch to pull the whole campaign in a hurry.
  const campaign = bool(env.BLACK_FRIDAY_ENABLED, false) ? campaignPhase(now, timeZone) : null;
  // Nov 27 to 30: free standard shipping on every order, no minimum.
  const freeShippingPromo = campaign === "sale" && shippingEnabled;
  const feeCents = freeShippingPromo ? 0 : num(env.SHIPPING_FEE_CENTS, 1000);
  const thresholdCents = freeShippingPromo ? 0 : num(env.FREE_SHIPPING_THRESHOLD_CENTS, 10000);

  return {
    siteUrl: env.SITE_URL || "https://skinbylauralo.com",
    campaign,
    // The site's look for this request (src/themes.js): null is the everyday theme.
    theme: activeTheme({ campaign }, env),
    freeShippingPromo,
    shippingEnabled,
    shippingFeeCents: feeCents,
    freeShippingThresholdCents: thresholdCents,
    shippingLabel: env.SHIPPING_LABEL || "U.S. shipping",
    pickupEnabled: bool(env.PICKUP_ENABLED, true),
    pickupPrepHours: num(env.PICKUP_PREP_HOURS, 24),
    catalogTtlSeconds: num(env.CATALOG_TTL_SECONDS, 120),
    hideSoldOut: bool(env.HIDE_SOLD_OUT, false),
    // A product with no Square category assigned still needs somewhere to
    // live, so it's labelled with a placeholder rather than dropped — but
    // that makes it easy to forget to actually categorize. Hiding it from
    // the site entirely (default on) surfaces the gap instead of quietly
    // shipping an uncategorized product to customers.
    hideUncategorized: bool(env.HIDE_UNCATEGORIZED, true),
    // How long a best-seller ranking stays cached before Square is asked
    // again. Sales data moves slowly, so this is hours, not seconds — kept
    // far higher than CATALOG_TTL_SECONDS on purpose.
    salesRankTtlSeconds: num(env.SALES_RANK_TTL_SECONDS, 21600), // 6 hours
    // Square sale start/end dates are studio wall-clock times.
    timeZone,
  };
}

/**
 * Shipping fee for a given subtotal. Single source of truth — the cart
 * preview and the real Payment Link both call this, so they cannot disagree.
 */
export function shippingFeeFor(subtotalCents, cfg) {
  if (!cfg.shippingEnabled) return 0;
  if (cfg.freeShippingThresholdCents > 0 && subtotalCents >= cfg.freeShippingThresholdCents) {
    return 0;
  }
  return cfg.shippingFeeCents;
}

export function formatMoney(cents) {
  return `$${(Math.round(cents) / 100).toFixed(2)}`;
}

/** Price markup: the sale price with the regular price struck out, or just the price. */
export function priceMarkup(priceCents, regularPriceCents) {
  if (!(regularPriceCents > priceCents)) return formatMoney(priceCents);
  return `<s class="price-regular"><span class="sr-only">Regular price </span>${formatMoney(regularPriceCents)}</s> ` +
    `<span class="price-sale"><span class="sr-only">Sale price </span>${formatMoney(priceCents)}</span>`;
}
