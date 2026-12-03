import { html, raw } from "../html.js";
import { formatMoney, priceMarkup } from "../config.js";

/**
 * The round sale sticker in the corner of a product photo: "15%" large with
 * "off" underneath. Labels come from saleLabel() in square.js ("15% off",
 * "$5 off"); anything else is shown whole.
 */
function saleBadge(label) {
  const match = /^(.+?)\s+off$/i.exec(label);
  return html`<span class="product-badge product-badge-sale" aria-label="${label}">${match
    ? html`<b>${match[1]}</b><small>off</small>`
    : label}</span>`;
}

/** Shared product tile used on the homepage, shop grid and related rails. */
export function productCard(product, { showShort = false, showAdd = false } = {}) {
  const variation = product.defaultVariation;
  const soldOut = !product.available;

  return html`
    <article class="product-card">
      <a href="/product/${product.slug}" aria-label="${product.name}, ${formatMoney(product.priceCents)}">
        <div class="product-image-wrap">
          ${soldOut
            ? html`<span class="product-badge product-badge-soldout">Sold out</span>`
            : product.sale ? saleBadge(product.sale.label) : ""}
          ${product.bestSeller ? html`<span class="product-badge product-badge-bestseller">Best seller</span>` : ""}
          ${product.image
            ? html`<img src="${product.image}" alt="${product.name}" loading="lazy" width="420" height="490" />`
            : html`<div class="product-image-fallback">${product.name}</div>`}
          <div class="product-quick">View product</div>
        </div>
        <div class="product-info">
          <div>
            <p class="product-category">${product.category}</p>
            <h3>${product.name}</h3>
            ${showShort && product.description
              ? html`<p class="product-short">${product.description.slice(0, 96)}${product.description.length > 96 ? "…" : ""}</p>`
              : ""}
          </div>
          <p class="product-price">${raw(priceMarkup(product.priceCents, product.regularPriceCents))}</p>
        </div>
      </a>
      ${showAdd
        ? html`<button class="add-button" type="button"
            data-add-to-cart="${variation.id}"
            data-name="${product.name}"
            ${soldOut ? html`disabled` : ""}>
            <span>${soldOut ? "Sold out" : "Add to bag"}</span><span aria-hidden="true">${soldOut ? "" : "+"}</span>
          </button>`
        : ""}
    </article>
  `;
}

/** Small card for the swipe rows (homepage best sellers, "Add one more?" in
 *  the bag): photo, name, price and a round + that adds it to the bag
 *  without leaving the page. */
export function railCard(product) {
  const variation = product.defaultVariation;
  const soldOut = !product.available;
  return html`
    <article class="rail-card" data-rail-variation="${variation.id}">
      <a href="/product/${product.slug}">
        <span class="rail-card-photo">
          ${product.sale && !soldOut ? saleBadge(product.sale.label) : ""}
          ${product.image
            ? html`<img src="${product.image}" alt="" loading="lazy" width="420" height="525" />`
            : html`<span class="product-image-fallback">${product.name}</span>`}
        </span>
        <span class="rail-card-name">${product.name}</span>
      </a>
      <span class="rail-card-row">
        <span class="product-price">${raw(priceMarkup(product.priceCents, product.regularPriceCents))}</span>
        <button type="button" class="rail-add" data-add-to-cart="${variation.id}" data-name="${product.name}"
                aria-label="Add ${product.name} to bag" ${soldOut ? html`disabled` : ""}>+</button>
      </span>
    </article>
  `;
}

/** Banner shown when Square credentials have not been added yet. */
export function squareNotice() {
  return html`
    <div class="notice-banner">
      <strong>Square is not connected yet.</strong>
      Products load live from Square&#8217;s Catalog once
      <code>SQUARE_ACCESS_TOKEN</code> and <code>SQUARE_LOCATION_ID</code> are set as Worker secrets.
      Everything else on the site works normally in the meantime.
    </div>
  `;
}

export function marquee(words) {
  const strip = words.flatMap((word) => [
    html`<span>${word}</span>`,
    html`<i aria-hidden="true">&#10022;</i>`,
  ]);
  return html`
    <div class="marquee" aria-hidden="true">
      <div>${strip}${strip}</div>
    </div>
  `;
}
