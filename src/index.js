import { settings, shippingFeeFor, BOOKING_URL, SUPPORT_EMAIL, STUDIO, formatMoney } from "./config.js";
import { getCatalog, indexVariations, isConfigured, createPaymentLink } from "./square.js";
import { page, htmlResponse, jsonResponse } from "./layout.js";
import { STYLES } from "./styles.js";
import { FORM_STYLES } from "./form-styles.js";
import { themeCss } from "./themes.js";
import { CLIENT_JS } from "./client/cart.js";
import { FORMS_JS } from "./client/forms.js";
import { formPage, formThanksPage, formsIndexPage, hasPhotos } from "./pages/forms.js";
import { formBySlug } from "./forms/definitions.js";
import { readSubmission } from "./forms/engine.js";
import { saveSubmission } from "./admin/forms.js";
import { homePage } from "./pages/home.js";
import { shopPage } from "./pages/shop.js";
import { shopCategories, findShopCategory, ROUTINES_SLUG } from "./shop-categories.js";
import { productPage } from "./pages/product.js";
import { cartPage, thankYouPage } from "./pages/cart.js";
import { checkerPage, ingredientPage, hasIngredientPage } from "./pages/ingredients.js";
import {
  betterAlternatives, checkIngredients, describeIngredient, findShopProduct, parseIngredientList,
  productTypeFor, productTypeLabel, PRODUCT_TYPES, searchShopProducts, shopIngredientIndex,
} from "./ingredient-checker.js";
import { PORE_CLOGGERS } from "./data/pore-cloggers.js";
import { productInsightFor } from "./product-insights.js";
import { relatedProductsFor } from "./related-products.js";
import { salePromo } from "./promo.js";
import { previewFor } from "./campaign.js";
import { addSignup } from "./notify.js";
import { ROUTINES, routineBySlug, routinePath, resolveRoutine, routineShareImage } from "./routines.js";
import {
  aboutPage, treatmentsPage, galleryPage, legalPage, notFoundPage,
} from "./pages/content.js";
import { handleAdminRequest } from "./admin/routes.js";
import { deleteStaleDrafts } from "./admin/db.js";
import { handleUnsubscribe } from "./admin/campaigns/routes.js";
import { handleResendWebhook } from "./admin/campaigns/webhook.js";
import { runScheduled } from "./admin/campaigns/schedule.js";
import { runNoteReminders } from "./admin/note-reminders.js";

// Every page the storefront renders below. Anything else is a 404.
const SITE_PAGE = /^\/(?:|routines(?:\/.*)?|ingredients(?:\/.*)?|shop(?:\/.*)?|product\/.+|product-category\/.*|black-friday|cart|thank-you|forms(?:\/.*)?|about|treatments|gallery|terms|privacy|sitemap\.xml)$/;

const MAX_QTY = 10;
const MAX_LINES = 50;

// Old WordPress paths that should not 404 after cutover.
const LEGACY_REDIRECTS = new Map([
  ["/shop", "/shop"],
  ["/products", "/shop"],
  ["/my-account", "/shop"],
  ["/gallery", "/gallery"],
  ["/terms-conditions", "/terms"],
  ["/privacy-policy", "/privacy"],
  ["/checkout/success", "/thank-you"],
]);

// WordPress and Square generated different slugs for a handful of the same
// products. Preserve bookmarked/search-indexed URLs after the domain cutover.
// Products that used to contain multiple choices return to the shop so a
// visitor can choose the correct shade or size instead of being misdirected.
const LEGACY_PRODUCT_REDIRECTS = new Map([
  ["/product/3d-cell-repair-boost", "/product/dermagarden-3d-cell-repair-boost"],
  ["/product/brilliant-tone", "/product/glymed-brilliant-tone"],
  ["/product/dermo-essential-moisture-rx-recharging-cream", "/product/moisture-rx-recharge"],
  ["/product/homme-serum", "/product/desembre-homme-spirulina-all-in-one-solution"],
  ["/product/hydrating-enzyme-masque", "/product/hydrating-mask"],
  ["/product/krx-active-31-revitalizing-eye-cream-2", "/product/krx-active-31-revitalizing-eye-cream"],
  ["/product/krx-all-day-glow-serum", "/product/krx-all-day-glow-vitamin-serum"],
  ["/product/krx-aqua-cream", "/product/krx-aquageltm-cream"],
  ["/product/krx-clear-prevent-anti-toner", "/product/krx-clear-prevent-anti-acne-toner"],
  ["/product/krx-skin-filter-tinted-sunscreen-spf-50-pa", "/shop"],
  ["/product/krx-soba-cream", "/product/soba-calm-cream"],
  ["/product/magic-molecule-hypochlorous-acid-spray", "/shop"],
  ["/product/mixi-clean-gel-cleanser", "/product/desembre-egf-waterdrop"],
  ["/product/mixi-clear-plex-5-2", "/product/mixi-clear-plex-5"],
  ["/product/mixi-mandelic-11-serum", "/product/mixi-mandelic-acid-11"],
  ["/product/mixi-mandelic-15-serum", "/product/mixi-mandelic-acid-15"],
  ["/product/mixi-mandelic-5-serum", "/product/mixi-mandelic-acid-5"],
  ["/product/mixi-mandelic-8-serum", "/product/mixi-mandelic-acid-8"],
]);

const FAVICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
<rect width="64" height="64" fill="#20231f"/>
<text x="32" y="44" font-family="Georgia,serif" font-size="34" fill="#fbf8f3" text-anchor="middle">L</text>
</svg>`;

function asset(body, contentType) {
  return new Response(body, {
    headers: {
      "content-type": contentType,
      "cache-control": "public, max-age=3600, s-maxage=86400",
      "x-content-type-options": "nosniff",
    },
  });
}

function redirect(location, status = 301) {
  return new Response(null, { status, headers: { location } });
}

// One split of each cached catalog, so every request in the cache window gets
// the very same products array. Work keyed to that array (the ingredient
// index behind every /ingredients page) is then done once per catalog
// refresh instead of on every request, which kept those pages over the free
// plan's CPU limit.
const catalogSplits = new WeakMap();

function splitCatalog(all, campaign) {
  const key = campaign ? "campaign" : "regular";
  let splits = catalogSplits.get(all);
  if (!splits) catalogSplits.set(all, splits = {});
  if (!splits[key]) {
    const products = all.filter((product) => !product.promoPackage);
    // The treatment package is only for sale while the campaign runs, even if
    // its Square item is still visible afterwards.
    const packages = campaign ? all.filter((product) => product.promoPackage) : [];
    splits[key] = { products, packages, sellable: products.concat(packages), connected: true };
  }
  return splits[key];
}

/** Catalog read that degrades to an empty shop rather than an error page. */
async function loadCatalog(env, cfg) {
  if (!isConfigured(env)) return { products: [], packages: [], sellable: [], connected: false };
  try {
    const all = await getCatalog(env, cfg, { includePackages: true, at: cfg.previewNow });
    return splitCatalog(all, Boolean(cfg.campaign));
  } catch (error) {
    console.error("Square catalog read failed:", error.message);
    return { products: [], packages: [], sellable: [], connected: true, failed: true };
  }
}

async function handleCatalogApi(env, cfg) {
  const { sellable } = await loadCatalog(env, cfg);
  const variations = {};

  for (const product of sellable) {
    for (const variation of product.variations) {
      variations[variation.id] = {
        name: product.name,
        variationName: product.variations.length > 1 ? variation.name : "",
        category: product.category,
        slug: product.slug,
        image: product.image,
        priceCents: variation.priceCents,
        regularPriceCents: variation.regularPriceCents,
        inStock: variation.inStock,
        // An in-studio treatment package: nothing to ship or pick up.
        ...(product.promoPackage ? { noShipping: true } : {}),
      };
    }
  }

  return jsonResponse({ variations });
}

async function handleCheckout(request, env, cfg, url) {
  if (!isConfigured(env)) {
    return jsonResponse({
      message: "The new Square store is ready, but the Square connection has not been activated yet.",
    }, 503);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ message: "We couldn't read your bag. Please refresh and try again." }, 400);
  }

  const requested = Array.isArray(payload?.items) ? payload.items : [];
  const fulfillment = payload?.fulfillment === "pickup" ? "pickup" : "shipping";

  if (!requested.length || requested.length > MAX_LINES) {
    return jsonResponse({ message: "Your bag is empty or too large to check out." }, 400);
  }

  const { sellable } = await loadCatalog(env, cfg);
  const index = indexVariations(sellable);

  const lineItems = [];
  // What has to be shipped or collected. A treatment package is neither, so
  // it never counts toward the shipping fee or the free-shipping threshold.
  let subtotalCents = 0;
  let needsDelivery = false;

  for (const entry of requested) {
    const id = typeof entry?.id === "string" ? entry.id : null;
    // Number() rather than parseInt(): parseInt("2; DROP") would yield 2.
    const quantity = Number(entry?.qty);
    if (!id || !Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QTY) {
      return jsonResponse({ message: "One of the items in your bag isn't valid. Please refresh and try again." }, 400);
    }

    const match = index.get(id);
    if (!match) {
      return jsonResponse({ message: "One of the products in your bag is no longer available." }, 400);
    }
    if (!match.variation.inStock) {
      return jsonResponse({ message: `${match.product.name} just sold out. Please remove it to continue.` }, 409);
    }

    lineItems.push({ variationId: id, quantity, sale: match.variation.sale });
    if (match.product.promoPackage) continue;
    needsDelivery = true;
    // Priced from the catalog, never from the browser.
    subtotalCents += match.variation.priceCents * quantity;
  }

  if (needsDelivery && fulfillment === "pickup" && !cfg.pickupEnabled) {
    return jsonResponse({ message: "Local pickup isn't available right now." }, 400);
  }
  if (needsDelivery && fulfillment === "shipping" && !cfg.shippingEnabled) {
    return jsonResponse({ message: "Shipping isn't available right now. Please choose local pickup." }, 400);
  }

  const delivery = needsDelivery ? fulfillment : "none";
  const shippingFeeCents = delivery === "shipping" ? shippingFeeFor(subtotalCents, cfg) : 0;

  try {
    const checkoutUrl = await createPaymentLink(env, {
      lineItems,
      fulfillment: delivery,
      // No coupon codes on top of a campaign's offers.
      allowCoupons: !cfg.campaign,
      shippingFeeCents,
      shippingLabel: cfg.shippingLabel,
      redirectUrl: `${url.origin}/thank-you`,
      supportEmail: SUPPORT_EMAIL,
      pickupPrepHours: cfg.pickupPrepHours,
      pickupNote: `Pickup at ${STUDIO.name}, ${STUDIO.street}, ${STUDIO.suite}, ${STUDIO.city}.`,
    });
    return jsonResponse({ url: checkoutUrl });
  } catch (error) {
    console.error("Square checkout error:", error.message);
    return jsonResponse({
      message: "Square checkout is temporarily unavailable. Please try again, or contact Laura.",
    }, 502);
  }
}

// A client form is a few KB; anything far bigger isn't one. A form with photos
// carries up to three, which the page shrinks before sending.
const MAX_FORM_BYTES = 64 * 1024;
const MAX_PHOTO_FORM_BYTES = 50 * 1024 * 1024;
// Sent faster than a person could read the first step: almost certainly a bot.
const MIN_FORM_MS = 4000;

async function handleFormSubmission(request, env, cfg, slug) {
  const form = formBySlug(slug);
  if (!form) return htmlResponse(page({ title: "Not found", body: notFoundPage(), cfg }), { status: 404 });
  if (Number(request.headers.get("content-length") || 0) > (hasPhotos(form) ? MAX_PHOTO_FORM_BYTES : MAX_FORM_BYTES)) {
    return new Response("That form is too large to send.", { status: 413 });
  }
  const data = await request.formData().catch(() => null);
  if (!data) return new Response("We couldn't read that form. Please go back and try again.", { status: 400 });

  const thanks = `/forms/${form.slug}/thanks`;
  // The hidden "website" box and the start time catch most bots. They get the
  // thank-you page, so there is nothing to learn from, but nothing is saved.
  const started = Number(data.get("started"));
  if (String(data.get("website") || "") || (started && Date.now() - started < MIN_FORM_MS)) {
    return redirect(thanks, 303);
  }

  const { answers, errors } = readSubmission(form, data);
  if (Object.keys(errors).length) {
    return htmlResponse(page({ title: form.title, body: formPage({ form, answers, errors }), cfg, current: "/forms" }), { status: 422 });
  }
  if (!env.CLIENT_NOTES_DB) {
    console.error("A client form arrived but CLIENT_NOTES_DB isn't bound.");
    return new Response("Forms can't be received right now. Please try again later, or email Laura.", { status: 503 });
  }
  await saveSubmission(env, form, answers);
  // Only her first name goes in the address, for the thank-you line.
  const firstName = (answers.full_name || "").split(/\s+/)[0];
  return redirect(`${thanks}?name=${encodeURIComponent(firstName)}`, 303);
}

async function route(request, env, state) {
    const url = new URL(request.url);
    let cfg = settings(env);
    let path = url.pathname;

    // Production has one canonical origin. Keep workers.dev usable for safe
    // previews, but collapse www and plain HTTP in a single permanent redirect
    // once the real hostname is routed to this Worker.
    const canonicalOrigin = new URL(cfg.siteUrl);
    const isProductionHost = url.hostname === canonicalOrigin.hostname
      || url.hostname === `www.${canonicalOrigin.hostname}`;
    if (isProductionHost && url.origin !== canonicalOrigin.origin) {
      const cleanPath = path.length > 1 ? path.replace(/\/+$/, "") : path;
      return redirect(`${canonicalOrigin.origin}${cleanPath || "/"}${url.search}`);
    }

    // Campaign preview links (?preview=2026-11-27), never on the live domain.
    const preview = previewFor(request, url, { allowed: !isProductionHost });
    if (preview.redirect) return preview.redirect;
    if (preview.date) {
      cfg = { ...settings(env, preview.date), previewNow: preview.date, previewDay: preview.day };
      state.preview = true;
    }

    // Normalise trailing slashes so old WordPress links resolve.
    if (path.length > 1 && path.endsWith("/")) {
      const stripped = path.replace(/\/+$/, "") || "/";
      const legacyProduct = LEGACY_PRODUCT_REDIRECTS.get(stripped);
      if (legacyProduct) return redirect(legacyProduct + url.search);
      if (stripped.startsWith("/product-category/")) return redirect(stripped + url.search);
      const legacy = LEGACY_REDIRECTS.get(stripped);
      if (legacy && legacy !== stripped) return redirect(legacy + url.search);
      return redirect(stripped + url.search);
    }

    // -------------------------------------------------------------- admin
    // A separate, internal tool for client consultation notes. Must sit
    // behind Cloudflare Access in production — see README. Kept out of the
    // storefront's own page()/layout.js shell entirely: different audience,
    // no cart, no header/footer.
    if (path === "/admin" || path.startsWith("/admin/")) {
      return handleAdminRequest(request, env, url);
    }
    // A short address to type on the iPad when adding the admin to its Home Screen.
    if (path === "/ipad") {
      return new Response(null, { status: 302, headers: { location: "/admin", "cache-control": "no-store" } });
    }

    // Unsubscribe links in the client emails. Public: the link itself is signed.
    if (path === "/email/unsubscribe") {
      return handleUnsubscribe(request, env, url);
    }
    // Resend's delivery events for campaign emails. Public: each request is signed.
    if (path === "/email/resend-webhook") {
      return handleResendWebhook(request, env);
    }

    // ------------------------------------------------------------- assets
    if (path === "/assets/styles.css") return asset(STYLES + FORM_STYLES + themeCss(), "text/css; charset=utf-8");
    if (path === "/assets/cart.js") return asset(CLIENT_JS, "text/javascript; charset=utf-8");
    if (path === "/assets/forms.js") return asset(FORMS_JS, "text/javascript; charset=utf-8");
    if (path === "/favicon.svg") return asset(FAVICON, "image/svg+xml");
    if (path === "/robots.txt") {
      return asset(`User-agent: *\nAllow: /\nSitemap: ${cfg.siteUrl}/sitemap.xml\n`, "text/plain; charset=utf-8");
    }

    // ---------------------------------------------------------------- api
    if (path === "/api/catalog" && request.method === "GET") {
      return handleCatalogApi(env, cfg);
    }
    // "Email me when it starts" on the Black Friday homepage (src/notify.js).
    if (path === "/api/notify") {
      if (request.method !== "POST") return jsonResponse({ message: "Method not allowed" }, 405);
      return handleNotify(request, env, cfg);
    }
    if (path === "/api/checkout") {
      if (request.method !== "POST") return jsonResponse({ message: "Method not allowed" }, 405);
      return handleCheckout(request, env, cfg, url);
    }

    // -------------------------------------------------------- client forms
    const formMatch = path.match(/^\/forms\/([a-z0-9-]+)(\/thanks)?$/);
    if (formMatch && request.method === "POST" && !formMatch[2]) {
      return handleFormSubmission(request, env, cfg, formMatch[1]);
    }

    // ------------------------------------------------------------ legacy
    if (path === "/booking" || path.startsWith("/booking/")) return redirect(BOOKING_URL, 302);
    const legacyProduct = LEGACY_PRODUCT_REDIRECTS.get(path);
    if (legacyProduct) return redirect(legacyProduct + url.search);
    const legacy = LEGACY_REDIRECTS.get(path);
    if (legacy && legacy !== path) return redirect(legacy);

    // ------------------------------------------------------------- pages
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method not allowed", { status: 405 });
    }

    // Bots probe for /.env, /wp-login.php and old WordPress pages all day.
    // Answer those without reading the catalog, which costs more CPU than
    // the rest of the page.
    if (!SITE_PAGE.test(path)) {
      return htmlResponse(page({ title: "Not found", body: notFoundPage(), cfg }), { status: 404 });
    }

    const canonical = `${cfg.siteUrl}${path === "/" ? "" : path}`;
    // The sale banner rides on the same cached catalog the shop reads, so it
    // starts and stops with the sale in Square.
    const catalog = await loadCatalog(env, cfg);

    // Old WordPress category links go to that category's shop link when the
    // name still matches a Square category, otherwise to the whole shop.
    if (path.startsWith("/product-category/")) {
      const legacySlug = decodeURIComponent(path.slice("/product-category/".length)).split("/").filter(Boolean).pop();
      const match = findShopCategory(catalog.products, legacySlug);
      return redirect(match ? match.path : "/shop", match ? 302 : 301);
    }
    const promo = salePromo(catalog.products);

    if (path === "/") {
      const { products, packages } = catalog;
      const notified = url.searchParams.get("notified") === "1";
      return htmlResponse(page({ promo, packages,
        body: homePage({ products, packages, cfg, notified }), cfg, current: "/", canonical,
        description: "Korean-infused facials, acne guidance and curated home care from a licensed esthetician in Tampa, Florida.",
      }), { cacheSeconds: 60 });
    }

    // A routine's own link: the homepage, with that routine's popout opened
    // by cart.js on load, and the routine's name and photo as the preview
    // when the link is pasted into a text or a post.
    if (path === "/routines") return redirect("/#routines", 302);
    if (path.startsWith("/routines/")) {
      const routine = routineBySlug(decodeURIComponent(path.slice("/routines/".length)));
      if (!routine) return redirect("/#routines", 302);
      const { products } = catalog;
      const resolved = resolveRoutine(routine, products);
      const image = routineShareImage(resolved);
      return htmlResponse(page({ promo,
        fullTitle: `${routine.name} routine · Skin by Laura Lo`,
        description: `${routine.oneLiner} A ${routine.concern.toLowerCase()} routine curated by Laura Lo.`,
        image,
        body: homePage({ products, cfg }), cfg, current: "/", canonical,
      }), { cacheSeconds: 60 });
    }

    // The ingredient checker. Results are plain GET pages so a check works
    // without JavaScript and can be shared as a link; nothing typed is stored.
    if (path === "/ingredients") {
      const { products } = catalog;
      const shopIndex = shopIngredientIndex(products);
      const params = url.searchParams;
      const tab = params.get("tab") === "product" ? "product" : "";
      const list = (params.get("list") || "").slice(0, 6000);
      const query = (params.get("q") || "").slice(0, 120).trim();
      const requestedType = PRODUCT_TYPES.some((item) => item.id === params.get("type")) ? params.get("type") : "";
      let checked = null;
      let matches = null;

      const picked = findShopProduct(shopIndex.checked.map((entry) => entry.product), params.get("product") || query);
      if (picked) {
        const names = (productInsightFor(picked.name)?.ingredients || []).map((item) => item.name);
        const result = checkIngredients(names);
        const type = productTypeFor(picked.name, picked.category);
        checked = {
          result, type, checkedName: picked.name, checkedProduct: picked, typeNeeded: false,
          alternatives: betterAlternatives(result, products, { type, exclude: picked.slug }),
        };
      } else if (tab === "product" && query) {
        matches = searchShopProducts(products, query);
      } else if (list.trim()) {
        const result = checkIngredients(parseIngredientList(list));
        const hasProblem = result.cloggers.length > 0 || result.notes.some((item) => /fragrance|sensory/i.test(item.role));
        checked = {
          result, type: requestedType, checkedName: "",
          typeNeeded: hasProblem && !requestedType && result.helpers.length > 0,
          alternatives: betterAlternatives(result, products, { type: requestedType }),
        };
      }

      return htmlResponse(page({ promo,
        title: "Ingredient checker",
        body: checkerPage({
          tab, list, type: requestedType, query, checked, matches, shopIndex,
          suggestions: shopIndex.checked
            .map(({ product, result }) => ({
              name: product.name,
              url: `/ingredients?tab=product&product=${encodeURIComponent(product.slug)}#result`,
              image: product.image || "",
              kind: productTypeLabel(productTypeFor(product.name, product.category)),
              price: formatMoney(product.priceCents),
              acneSafe: result.cloggers.length === 0,
            }))
            .sort((a, b) => a.name.localeCompare(b.name)),
        }),
        cfg, current: "/ingredients", canonical,
        description: "Paste any skincare ingredient list to find pore-clogging ingredients, learn what each ingredient does, and see acne-safe alternatives from Laura Lo's shop.",
      }), { cacheSeconds: checked || matches ? 0 : 60 });
    }

    if (path.startsWith("/ingredients/")) {
      const slug = decodeURIComponent(path.slice("/ingredients/".length));
      const { products } = catalog;
      const shopIndex = shopIngredientIndex(products);
      if (!hasIngredientPage(slug, shopIndex)) {
        return htmlResponse(page({ promo, title: "Not found", body: notFoundPage(), cfg }), { status: 404 });
      }
      const clogger = PORE_CLOGGERS.find((item) => describeIngredient(item.name).slug === slug);
      const entry = shopIndex.ingredients.get(slug) || { ...describeIngredient(clogger.name), products: [] };
      return htmlResponse(page({ promo,
        title: `${entry.name}: what it does for skin`,
        body: ingredientPage({ entry }),
        cfg, current: "/ingredients", canonical,
        description: `${entry.name} (${entry.role}): ${entry.description} ${entry.clogger ? "On the pore-clogging list." : "Not on the pore-clogging list."}`.slice(0, 160),
      }), { cacheSeconds: 300 });
    }

    if (path === "/shop") {
      const { products, connected } = catalog;
      // Old /shop?category=Masks links (sale banner, emails) move to the
      // category's own link, so the address can be shared as-is.
      const wanted = url.searchParams.get("category");
      if (wanted) {
        const match = findShopCategory(products, wanted);
        const rest = new URLSearchParams(url.search);
        rest.delete("category");
        const query = rest.toString();
        return redirect(`${match ? match.path : "/shop"}${query ? `?${query}` : ""}`, 302);
      }
      return htmlResponse(page({ promo,
        title: "Shop", body: shopPage({ products, connected }), cfg, current: "/shop", canonical,
        description: "Barrier-first skincare hand-picked by Laura Lo, shipped nationwide or collected in Tampa.",
      }), { cacheSeconds: 60 });
    }

    // A category's own link: the shop with that category already picked,
    // and the category's name and best seller's photo as the link preview.
    if (path.startsWith("/shop/")) {
      const { products, connected } = catalog;
      const slug = decodeURIComponent(path.slice("/shop/".length)).toLowerCase();
      if (slug === ROUTINES_SLUG) {
        return htmlResponse(page({ promo,
          title: "Routines · Shop", body: shopPage({ products, connected, view: ROUTINES_SLUG }), cfg, current: "/shop", canonical,
          description: "Not sure what to buy? Each routine from Laura Lo has every step your skin needs.",
          image: ROUTINES.map((routine) => routineShareImage(resolveRoutine(routine, products))).find(Boolean) || "",
        }), { cacheSeconds: 60 });
      }
      const category = shopCategories(products).find((entry) => entry.slug === slug);
      if (!category) return redirect("/shop", 302);
      return htmlResponse(page({ promo,
        title: `${category.name} · Shop`,
        body: shopPage({ products, connected, view: category.slug }), cfg, current: "/shop",
        canonical: `${cfg.siteUrl}${category.path}`,
        description: `${category.name} hand-picked by Laura Lo: ${category.count} product${category.count === 1 ? "" : "s"}, shipped nationwide or collected in Tampa.`,
        image: category.image,
      }), { cacheSeconds: 60 });
    }

    if (path.startsWith("/product/")) {
      const slug = decodeURIComponent(path.slice("/product/".length));
      const { products } = catalog;
      const product = products.find((entry) => entry.slug === slug);

      if (!product) {
        return htmlResponse(page({ promo,
          title: "Not found", body: notFoundPage(), cfg,
        }), { status: 404 });
      }

      const related = relatedProductsFor(product, products);

      const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        category: product.category,
        ...(product.image ? { image: product.image } : {}),
        ...(product.description ? { description: product.description } : {}),
        offers: {
          "@type": "Offer",
          price: (product.priceCents / 100).toFixed(2),
          priceCurrency: "USD",
          availability: product.available
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
          url: canonical,
        },
      };

      return htmlResponse(page({ promo,
        title: product.name,
        description: product.description ? product.description.slice(0, 155) : `${product.name} — ${product.category} from Skin by Laura Lo.`,
        body: productPage({ product, related, cfg }),
        cfg, current: "/shop", canonical,
        head: `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>`,
      }), { cacheSeconds: 60 });
    }

    // The deals live on the homepage while the campaign runs. Old links and
    // emails to /black-friday land there; before and after, it's the shop.
    if (path === "/black-friday") {
      return redirect(cfg.campaign ? "/" : "/shop", 302);
    }

    if (path === "/cart") {
      return htmlResponse(page({ promo,
        title: "Your bag", body: cartPage({ cfg, products: catalog.products }), cfg, current: "/cart", canonical,
        description: "Review your bag and check out securely with Square.",
      }));
    }

    if (path === "/thank-you") {
      return htmlResponse(page({ promo,
        title: "Thank you", body: thankYouPage(), cfg, canonical,
        description: "Your order is confirmed.",
      }));
    }

    if (path === "/forms") {
      return htmlResponse(page({ promo,
        title: "Client forms", body: formsIndexPage(), cfg, current: "/forms", canonical,
        description: "Intake forms to fill out before your appointment with Laura Lo.",
      }));
    }

    if (formMatch) {
      const form = formBySlug(formMatch[1]);
      if (!form) return htmlResponse(page({ promo, title: "Not found", body: notFoundPage(), cfg }), { status: 404 });
      if (formMatch[2]) {
        const firstName = (url.searchParams.get("name") || "").split(/\s+/)[0].slice(0, 40);
        return htmlResponse(page({ promo, title: "Thank you", body: formThanksPage({ form, firstName }), cfg, current: "/forms", canonical }));
      }
      return htmlResponse(page({ promo,
        title: form.title, body: formPage({ form }), cfg, current: "/forms", canonical, description: form.description,
      }));
    }

    if (path === "/about") {
      return htmlResponse(page({ promo,
        title: "About", body: aboutPage(), cfg, current: "/about", canonical,
        description: "Laura Lo is a licensed esthetician in Tampa working with Korean-infused, barrier-first treatment methods.",
      }), { cacheSeconds: 300 });
    }

    if (path === "/treatments") {
      return htmlResponse(page({ promo,
        title: "Treatments", body: treatmentsPage(), cfg, current: "/treatments", canonical,
        description: "Korean-infused facials, acne guidance, brows and lashes, and virtual consults in Tampa, Florida.",
      }), { cacheSeconds: 300 });
    }

    if (path === "/gallery") {
      return htmlResponse(page({ promo,
        title: "Gallery", body: galleryPage(), cfg, current: "/gallery", canonical,
        description: "Before and after results from treatments at Skin by Laura Lo.",
      }), { cacheSeconds: 300 });
    }

    if (path === "/terms" || path === "/privacy") {
      const kind = path.slice(1);
      return htmlResponse(page({ promo,
        title: kind === "terms" ? "Terms & Conditions" : "Privacy Policy",
        body: legalPage({ kind, cfg }), cfg, canonical,
      }), { cacheSeconds: 300 });
    }

    if (path === "/sitemap.xml") {
      const { products } = catalog;
      const paths = ["/", "/about", "/treatments", "/shop", "/ingredients", "/gallery", "/terms", "/privacy"]
        .concat(shopCategories(products).map((category) => category.path))
        .concat(ROUTINES.map((routine) => routinePath(routine.slug)))
        .concat([...shopIngredientIndex(products).ingredients.keys()].map((slug) => `/ingredients/${slug}`))
        .concat(products.map((product) => `/product/${product.slug}`));
      const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((entry) => `  <url><loc>${cfg.siteUrl}${entry === "/" ? "" : entry}</loc></url>`).join("\n")}
</urlset>`;
      return asset(body, "application/xml; charset=utf-8");
    }

    return htmlResponse(page({ promo, title: "Not found", body: notFoundPage(), cfg }), { status: 404 });
}

/** Saves a "notify me" sign-up. Answers JSON to the page's script, a redirect to a plain form post. */
async function handleNotify(request, env, cfg) {
  const wantsJson = (request.headers.get("content-type") || "").includes("application/json");
  let fields = {};
  try {
    fields = wantsJson ? await request.json() : Object.fromEntries(await request.formData());
  } catch {
    fields = {};
  }
  let result;
  try {
    result = await addSignup(env, {
      email: fields.email, honeypot: fields.website, phase: cfg.campaign,
      ip: request.headers.get("cf-connecting-ip") || "", now: cfg.previewNow || new Date(),
    });
  } catch (error) {
    console.error("Notify sign-up failed:", error.message);
    result = { ok: false, reason: "error" };
  }
  const messages = {
    invalid: "That email doesn't look right. Check it and try again.",
    closed: "The skincare sale is already live.",
    busy: "Too many sign-ups from this device. Try again in an hour.",
    error: "Something went wrong. Try again in a minute.",
  };
  if (wantsJson) {
    return jsonResponse(result.ok ? { ok: true } : { ok: false, message: messages[result.reason] || messages.error }, result.ok ? 200 : 400);
  }
  return redirect(result.ok ? "/?notified=1#skincare" : "/#skincare", 303);
}

export default {
  async fetch(request, env) {
    const state = {};
    const response = await route(request, env, state);
    if (!state.preview) return response;
    // A preview is one person's pretend date. Never let a cache keep it.
    const fresh = new Response(response.body, response);
    fresh.headers.set("cache-control", "no-store");
    return fresh;
  },

  // Every 15 minutes (wrangler.toml [triggers]): sends queued campaign emails
  // within the daily limit, the Tuesday/Thursday reminders, and the 10 am
  // notification listing clients whose visit still has no note. Also clears note drafts
  // nobody saved.
  async scheduled(controller, env, ctx) {
    ctx.waitUntil(runScheduled(env, new Date(controller.scheduledTime)));
    ctx.waitUntil(runNoteReminders(env, new Date(controller.scheduledTime)).catch((error) => console.error("Missing-note reminders failed:", error.message)));
    ctx.waitUntil(deleteStaleDrafts(env).catch((error) => console.error("Clearing old drafts failed:", error.message)));
  },
};
