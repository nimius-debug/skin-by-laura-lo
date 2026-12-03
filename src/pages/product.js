import { html, jsonScript, raw } from "../html.js";
import { productCard } from "./components.js";
import { formatMoney, priceMarkup, BOOKING_URL, SUPPORT_EMAIL } from "../config.js";
import { productInsightFor } from "../product-insights.js";
import { renderProductOverview } from "../product-overview.js";
import { ingredientSlug } from "../ingredient-checker.js";

function ingredientDetails(ingredient) {
  return html`
    <details class="ingredient-row ingredient-row-${ingredient.tone}">
      <summary>
        <span class="ingredient-marker" aria-hidden="true"></span>
        <span class="ingredient-name">
          <strong>${ingredient.name}</strong>
          ${ingredient.aka ? html`<small>${ingredient.aka}</small>` : ""}
          ${ingredient.component ? html`<small>Part of ${ingredient.component}</small>` : ""}
        </span>
        <span class="ingredient-role">${ingredient.role}</span>
        <span class="ingredient-toggle" aria-hidden="true"></span>
      </summary>
      <div class="ingredient-explanation">
        <div>
          <p class="ingredient-label">What it is</p>
          <p>${ingredient.description}</p>
        </div>
        <div>
          <p class="ingredient-label">Why it&#8217;s here</p>
          <p>${ingredient.why}</p>
        </div>
        <div>
          <p class="ingredient-label">Good to know</p>
          <p>${ingredient.note}</p>
        </div>
        <p class="ingredient-evidence">Information level: <strong>${ingredient.level}</strong></p>
        ${ingredientSlug(ingredient.name)
          ? html`<a class="text-link" href="/ingredients/${ingredientSlug(ingredient.name)}">More about this ingredient</a>`
          : ""}
        ${ingredient.source
          ? html`<a class="text-link" href="${ingredient.source}" target="_blank" rel="noopener noreferrer">Learn from Epicutis <span aria-hidden="true">&#8599;</span></a>`
          : ""}
      </div>
    </details>
  `;
}

function insightIngredients(review) {
  const featured = review.ingredients.filter((ingredient) => ingredient.featured);
  return html`
    <div class="ingredient-browser">
      <div class="formula-data-status ${review.needsVerification ? "formula-data-status-caution" : ""}">
        <div>
          <p class="ingredient-label">Formula status</p>
          <strong>${review.confidence}</strong>
        </div>
        <p>${review.notApplicable
          ? "This is a skincare device, so no cosmetic INCI list applies. Review the device directions and safety guidance instead."
          : review.needsVerification
          ? "This source match still needs confirmation against the current package before the formula is treated as final."
          : review.partial
            ? "Only the published ingredients or component formulas currently available are shown."
            : "The complete published formula is available to explore below."}</p>
      </div>

      ${review.hasFormula ? html`
        <div class="skin-fit">
          <div class="ingredient-section-heading">
            <p class="eyebrow">Reading the whole formula, not just the highlights</p>
            <h3>Best for your skin</h3>
          </div>
          <div class="skin-fit-card">
            <p class="skin-fit-summary">${review.summary}</p>
            <div class="skin-fit-row">
              <div>
                <p class="ingredient-label">Best for</p>
                <p>${review.bestFor}</p>
              </div>
              <div>
                <p class="ingredient-label">Keep in mind</p>
                <p>${review.keepInMind}</p>
              </div>
            </div>
          </div>
        </div>

        ${featured.length ? html`
          <div class="featured-ingredients">
            <div class="ingredient-section-heading">
              <p class="eyebrow">The ingredients doing the most</p>
              <h3>Featured ingredients</h3>
            </div>
            <div class="featured-ingredient-grid">
              ${featured.map((ingredient) => html`
                <article class="featured-ingredient featured-ingredient-${ingredient.tone}">
                  <p class="ingredient-label">${ingredient.role}</p>
                  <h4>${ingredient.name}</h4>
                  ${ingredient.aka ? html`<p class="featured-aka">${ingredient.aka}</p>` : ""}
                  <p>${ingredient.description}</p>
                </article>
              `)}
            </div>
          </div>
        ` : ""}

        <div class="all-ingredients">
          <div class="ingredient-section-heading">
            <p class="eyebrow">Click any ingredient to learn more</p>
            <h3>Explore ${review.partial ? "the" : "all"} ${review.ingredients.length} ${review.partial ? "published ingredients" : "ingredients"}</h3>
          </div>
          <div class="ingredient-legend" aria-label="Ingredient label guide">
            <span><i class="legend-supportive"></i>Supportive</span>
            <span><i class="legend-functional"></i>Formula function</span>
            <span><i class="legend-context"></i>More context</span>
          </div>
          <div class="ingredient-list" role="region" aria-label="Full ingredient list" tabindex="0">
            ${review.ingredients.map((ingredient) => ingredientDetails(ingredient))}
          </div>
        </div>
      ` : review.notApplicable ? html`
        <div class="ingredient-empty-state">
          <p class="eyebrow">Device guidance</p>
          <h3>No cosmetic ingredient list applies.</h3>
          <p>This product should be assessed using its operating directions, contraindications, eye-protection guidance, and the manufacturer&#8217;s device documentation.</p>
        </div>
      ` : html`
        <div class="ingredient-empty-state">
          <p class="eyebrow">Verification in progress</p>
          <h3>The current package panel is still needed.</h3>
          <p>We will add the expandable ingredient review after the exact formula is confirmed. Product marketing copy alone is not enough to make an ingredient assessment.</p>
        </div>
      `}

      <div class="ingredient-source-note">
        <p>
          Ingredient list reviewed ${review.reviewed}. Formulas can change, so always compare this information with the packaging you receive.
          This review is educational and is not medical advice.
        </p>
        ${review.formulaSource
          ? html`<a class="text-link" href="${review.formulaSource}" target="_blank" rel="noopener noreferrer">View formula source <span aria-hidden="true">&#8599;</span></a>`
          : ""}
      </div>
    </div>
  `;
}

function ingredientReview(review, productOverview) {
  return html`
    <div class="product-detail-tabs" data-ingredient-review>
      <div class="insight-tab-list" role="tablist" aria-label="Product information">
        <button id="insight-tab-overview" type="button" role="tab" aria-selected="true" aria-controls="insight-panel-overview" tabindex="0">Overview</button>
        <button id="insight-tab-ingredients" type="button" role="tab" aria-selected="false" aria-controls="insight-panel-ingredients" tabindex="-1">Ingredients</button>
      </div>
      <div id="insight-panel-overview" class="insight-tab-panel" role="tabpanel" aria-labelledby="insight-tab-overview">
        ${productOverview}
      </div>
      <div id="insight-panel-ingredients" class="insight-tab-panel" role="tabpanel" aria-labelledby="insight-tab-ingredients" hidden>
        <header class="product-insight-heading">
          <p class="eyebrow">${review.eyebrow}</p>
          <h2>${review.heading}</h2>
          <p>Understand the complete formula, then explore any ingredient that catches your attention.</p>
        </header>
        ${insightIngredients(review)}
      </div>
    </div>
  `;
}

function saleNote(sale) {
  return sale ? `${sale.label} · ${sale.name}` : "";
}

export function productPage({ product, related, cfg }) {
  const soldOut = !product.available;
  const hasChoices = product.variations.length > 1;
  const freeAt = cfg.freeShippingThresholdCents;
  const insight = productInsightFor(product.name);
  const descriptionOverview = renderProductOverview(product);

  const variationData = Object.fromEntries(
    product.variations.map((variation) => [variation.id, {
      price: priceMarkup(variation.priceCents, variation.regularPriceCents),
      sale: saleNote(variation.sale),
      inStock: variation.inStock,
      image: (variation.images && variation.images[0]) || null,
    }]),
  );

  const productOverview = html`
    <p class="eyebrow">${product.category}</p>
    <h1>${product.name}</h1>
    <p class="product-detail-price" data-price-display>${raw(priceMarkup(product.priceCents, product.regularPriceCents))}</p>
    <p class="product-sale-note" data-sale-display ${product.sale ? "" : html`hidden`}>${saleNote(product.sale)}</p>

    ${hasChoices ? html`
      <fieldset class="variation-picker">
        <legend>Option</legend>
        <div>
          ${product.variations.map((variation, index) => html`
            <button type="button"
                    class="${variation.id === product.defaultVariation.id ? "active" : ""}"
                    data-variation="${variation.id}"
                    aria-pressed="${variation.id === product.defaultVariation.id ? "true" : "false"}"
                    ${variation.inStock ? "" : html`disabled`}>
              ${variation.name || formatMoney(variation.priceCents)}
            </button>
          `)}
        </div>
      </fieldset>
    ` : ""}

    <div class="product-buy">
      <div class="quantity-control">
        <button type="button" data-qty-step="-1" aria-label="Decrease quantity">&#8722;</button>
        <span data-qty-value aria-live="polite">1</span>
        <button type="button" data-qty-step="1" aria-label="Increase quantity">+</button>
      </div>
      <button class="button button-dark product-add"
              type="button"
              data-add-to-cart="${product.defaultVariation.id}"
              data-name="${product.name}"
              data-use-qty
              ${soldOut ? html`disabled` : ""}>
        ${soldOut ? "Sold out" : "Add to bag"}
      </button>
    </div>

    <div class="buy-sticky" data-buy-sticky>
      <span class="buy-sticky-price" data-buy-sticky-price>${raw(priceMarkup(product.priceCents, product.regularPriceCents))}</span>
      <button class="button button-dark" type="button" data-buy-sticky-add ${soldOut ? html`disabled` : ""}>${soldOut ? "Sold out" : "Add to bag"}</button>
    </div>

    <div class="buy-reassurance">
      ${cfg.freeShippingPromo
        ? html`<span>Free U.S. shipping through Nov 30</span>`
        : cfg.shippingEnabled && freeAt > 0
          ? html`<span>Free U.S. shipping over ${formatMoney(freeAt)}</span>`
          : ""}
      ${cfg.pickupEnabled ? html`<span>Local pickup in Tampa</span>` : ""}
      <span>Secure checkout by Square</span>
    </div>

    ${descriptionOverview.markup}

    ${descriptionOverview.hasUsage ? "" : html`
      <details>
        <summary>How to use</summary>
        <p>
          Laura will tailor this to your routine at your appointment. If you&#8217;re
          unsure how it fits with what you already use, email
          <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a> before you buy.
        </p>
      </details>
    `}
    <details>
      <summary>Shipping &amp; pickup</summary>
      <p>
        ${cfg.shippingEnabled
          ? html`Flat ${formatMoney(cfg.shippingFeeCents)} U.S. shipping${freeAt > 0 ? html`, free on orders over ${formatMoney(freeAt)}` : ""}.`
          : "Shipping is currently unavailable."}
        ${cfg.pickupEnabled ? html` Local pickup at the Tampa studio is always free.` : ""}
      </p>
    </details>
    ${descriptionOverview.hasQuestions ? "" : html`
      <details>
        <summary>Questions</summary>
        <p>
          Book a consult and Laura will tell you whether this product is right for
          your skin &#8212; or whether something else is a better fit.
          <a href="${BOOKING_URL}">Book an appointment</a>.
        </p>
      </details>
    `}
  `;

  const images = product.images && product.images.length ? product.images : (product.image ? [product.image] : []);
  const hasGallery = images.length > 0;

  return html`
    <div class="product-page section-shell">
      <div class="product-gallery" ${hasGallery ? html`data-product-gallery` : ""}>
        <div class="product-gallery-panel">
          ${hasGallery ? html`
            <img src="${images[0]}" alt="${product.name}" width="620" height="632" data-gallery-main />
            <button type="button" class="gallery-zoom" data-gallery-zoom aria-label="Zoom this photo">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="7" cy="7" r="5.25" stroke="currentColor" stroke-width="1.3"/>
                <path d="M11 11L14.5 14.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
              </svg>
            </button>
          ` : html`<div class="product-image-fallback">${product.name}</div>`}
        </div>
        ${images.length > 1 ? html`
          <div class="product-gallery-thumbs" role="list" aria-label="Product photos">
            ${images.map((src, index) => html`
              <button type="button"
                      class="gallery-thumb${index === 0 ? " active" : ""}"
                      data-gallery-thumb="${src}"
                      aria-label="View photo ${index + 1} of ${images.length}">
                <img src="${src}" alt="" width="64" height="64" loading="lazy" />
              </button>
            `)}
          </div>
        ` : ""}
      </div>

      <div class="product-details">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="/shop">Shop</a>
          <span aria-hidden="true">/</span>
          <span>${product.category}</span>
        </nav>
        ${insight ? ingredientReview(insight, productOverview) : productOverview}
      </div>
    </div>

    ${hasGallery ? html`
      <dialog class="gallery-lightbox" data-gallery-lightbox aria-label="${product.name} photos">
        <button type="button" class="gallery-lightbox-close" data-gallery-close aria-label="Close">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M3 3L15 15M15 3L3 15" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
          </svg>
        </button>
        ${images.length > 1 ? html`
          <button type="button" class="gallery-lightbox-nav gallery-lightbox-prev" data-gallery-prev aria-label="Previous photo">&#8249;</button>
        ` : ""}
        <img data-gallery-lightbox-img alt="${product.name}" />
        ${images.length > 1 ? html`
          <button type="button" class="gallery-lightbox-nav gallery-lightbox-next" data-gallery-next aria-label="Next photo">&#8250;</button>
        ` : ""}
      </dialog>
    ` : ""}

    ${related.length ? html`
      <section class="related-products section-shell">
        <h2>You might also <em>like</em></h2>
        <div class="product-grid">
          ${related.map((item) => productCard(item))}
        </div>
      </section>
    ` : ""}

    <script>window.__PRODUCT_VARIATIONS__ = ${jsonScript(variationData)};</script>
  `;
}
