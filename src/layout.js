import { html, toString, raw } from "./html.js";
import {
  BOOKING_URL, EGIFT_URL, INSTAGRAM_URL, SUPPORT_EMAIL, STUDIO,
} from "./config.js";
import { FORMS } from "./forms/definitions.js";
import { promoBanner } from "./promo.js";
import { campaignBar, stickyDeals } from "./pages/black-friday.js";
import { THEMES } from "./themes.js";

// Change this whenever the shared CSS or client bundle changes. The Worker may
// be current while a browser still has an older asset URL in its HTTP cache.
const ASSET_VERSION = "20261216-package";

function announcement(cfg) {
  if (!cfg.shippingEnabled) {
    return cfg.pickupEnabled ? html`<span>Local pickup available in Tampa</span>` : "";
  }
  const free = cfg.freeShippingThresholdCents;
  const primary = cfg.freeShippingPromo
    ? "Free U.S. shipping on every order through Nov 30"
    : free > 0
    ? `Free U.S. shipping on orders $${(free / 100).toFixed(0)}+`
    : "Flat-rate U.S. shipping";
  return html`
    <svg class="announcement-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M2 6h11v9H2zM13 9h4.5L21 12.5V15h-8z"/><circle cx="6" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/></svg>
    <span class="announcement-main">${primary}</span>
    ${cfg.pickupEnabled ? html`<span class="announcement-detail">· Local pickup available in Tampa</span>` : ""}
  `;
}

function header(cfg, current, promo) {
  const mark = (path) => (current === path ? raw(' aria-current="page"') : "");
  return html`
    ${cfg.campaign ? campaignBar(cfg.campaign) : html`${promoBanner(promo)}
    <div class="announcement">${announcement(cfg)}</div>`}
    <header class="site-header">
      <a class="brand" href="/" aria-label="Skin by Laura Lo home">
        <img class="brand-logo" src="/media/skin-logo.svg" alt="" width="750" height="300" />
      </a>
      <div class="header-quick">
        <a class="header-icon" href="/shop#search" aria-label="Search products">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-4-4"></path></svg>
        </a>
        <a class="header-icon header-bag" href="/cart" aria-label="Your bag">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 8h14l-1 12H6z"></path><path d="M9 8a3 3 0 0 1 6 0"></path></svg>
          <span data-cart-count data-count="0">0</span>
        </a>
      </div>
      <button class="menu-button" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Toggle menu">
        <span></span><span></span>
      </button>
      <nav id="primary-nav" aria-label="Primary">
        <a href="/about"${mark("/about")}>About</a>
        <a href="/treatments"${mark("/treatments")}>Treatments</a>
        <a href="/shop"${mark("/shop")}>Shop</a>
        <a href="/ingredients"${mark("/ingredients")}>Ingredient checker</a>
        <a href="/gallery"${mark("/gallery")}>Gallery</a>
        <details class="nav-menu${current === "/forms" ? " is-current" : ""}">
          <summary>Forms</summary>
          <div class="nav-submenu">
            ${FORMS.map((form) => html`<a href="/forms/${form.slug}">${form.navLabel}</a>`)}
            <a class="nav-submenu-all" href="/forms">All forms</a>
          </div>
        </details>
        <a href="${EGIFT_URL}">eGift</a>
        <a class="nav-book" href="${BOOKING_URL}">Book now <span aria-hidden="true">&#8599;</span></a>
        <a class="cart-link" href="/cart">Bag <span data-cart-count>0</span></a>
      </nav>
    </header>
  `;
}

function footer() {
  return html`
    <footer class="site-footer">
      <div class="footer-main section-shell">
        <div class="footer-brand">
          <p class="eyebrow">Skin by Laura Lo</p>
          <h2>Let&#8217;s make your skin feel like <em>home.</em></h2>
          <a class="button button-light" href="${BOOKING_URL}">Book your appointment <span aria-hidden="true">&#8599;</span></a>
        </div>
        <div class="footer-links">
          <div>
            <p>Explore</p>
            <a href="/about">About</a>
            <a href="/treatments">Treatments</a>
            <a href="/shop">Shop</a>
            <a href="/ingredients">Ingredient checker</a>
            <a href="/gallery">Gallery</a>
            <a href="${EGIFT_URL}">eGift cards</a>
          </div>
          <div>
            <p>Visit</p>
            <a href="${STUDIO.mapsUrl}">${STUDIO.street}<br />${STUDIO.suite}<br />${STUDIO.city}, ${STUDIO.state} ${STUDIO.zip}</a>
          </div>
          <div>
            <p>Connect</p>
            <a href="${INSTAGRAM_URL}">Instagram</a>
            <a href="mailto:${SUPPORT_EMAIL}">Email Laura</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom section-shell">
        <span>&copy; ${new Date().getFullYear()} Skin by Laura Lo</span>
        <div><a href="/terms">Terms</a><a href="/privacy">Privacy</a></div>
      </div>
    </footer>
  `;
}

/**
 * Wrap page content in the full document shell.
 * `head` accepts pre-escaped markup for page-specific meta/JSON-LD.
 */
export function page({ title, description, body, cfg, current = "", head = "", canonical = "", promo = null, image = "", fullTitle: titleOverride = "", packages = [] }) {
  const fullTitle = titleOverride || (title
    ? `${title} · Skin by Laura Lo`
    : "Skin by Laura Lo · Tampa esthetician & Korean-infused facials");

  const theme = cfg.theme ? THEMES[cfg.theme] : null;

  return toString(html`<!doctype html>
<html lang="en"${theme ? html` data-theme="${cfg.theme}"` : ""}>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${fullTitle}</title>
<meta name="description" content="${description || "Korean-infused facials, acne guidance and curated home care from a licensed esthetician in Tampa, Florida."}" />
${canonical ? html`<link rel="canonical" href="${canonical}" />` : ""}
<meta property="og:title" content="${fullTitle}" />
<meta property="og:description" content="${description || "Korean-infused facials and curated home care in Tampa, Florida."}" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Skin by Laura Lo" />
${canonical ? html`<meta property="og:url" content="${canonical}" />` : ""}
${image ? html`<meta property="og:image" content="${image}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:image" content="${image}" />` : ""}
<meta name="theme-color" content="${theme?.themeColor || "#20231f"}" />
<link rel="preload" href="/fonts/instrument-sans.woff2" as="font" type="font/woff2" crossorigin />
<link rel="preload" href="/fonts/newsreader.woff2" as="font" type="font/woff2" crossorigin />
<link rel="stylesheet" href="/assets/styles.css?v=${ASSET_VERSION}" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
${typeof head === "string" ? raw(head) : head}
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
${cfg.previewDay ? html`<div class="preview-note" role="status">Preview of ${cfg.previewDay} · add ?preview=off to exit</div>` : ""}
${header(cfg, current, promo)}
<main id="main">${body}</main>
${footer()}
${current === "/" ? stickyDeals(cfg.campaign, packages[0] || null) : ""}
<script src="/assets/cart.js?v=${ASSET_VERSION}" defer></script>
</body>
</html>`);
}

export function htmlResponse(markup, { status = 200, cacheSeconds = 0 } = {}) {
  return new Response(markup, {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": cacheSeconds > 0
        ? `public, max-age=0, s-maxage=${cacheSeconds}`
        : "no-store",
      "x-content-type-options": "nosniff",
      "referrer-policy": "strict-origin-when-cross-origin",
    },
  });
}

export function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

