import { html, raw } from "../html.js";
import { BOOKING_URL, formatMoney, priceMarkup } from "../config.js";
import { ROUTINES, routinePath } from "../routines.js";

const SHARE_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"></path><path d="M7.5 7.5 12 3l4.5 4.5"></path><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"></path></svg>';

// How many routines each product appears in. A cleanser or sunscreen that
// sits in most routines tells you nothing about a routine, so its photos
// lead with the products that make that routine different.
const ROUTINE_COUNT = new Map();
for (const routine of ROUTINES) {
  for (const { slug } of routine.products) ROUTINE_COUNT.set(slug, (ROUTINE_COUNT.get(slug) || 0) + 1);
}

/** Up to `count` product photos, the most distinctive products first. */
function routinePhotos(resolved, count = 3) {
  return resolved.items
    .filter((item) => item.product.image)
    .map((item, index) => ({ item, index }))
    .sort((a, b) => (ROUTINE_COUNT.get(a.item.product.slug) || 0) - (ROUTINE_COUNT.get(b.item.product.slug) || 0) || a.index - b.index)
    .slice(0, count)
    .map(({ item }) => item.product.image);
}

/** The one photo that best stands for a routine (the "Shop by skin need" buttons). */
export function routineLeadImage(resolved) {
  return routinePhotos(resolved, 1)[0] || "";
}

/** Routine card: three product photos side by side (nothing overlaps), then
 *  the skin need, name, one line, the free Skin Check, count and price, and
 *  the button last, so you know what it is before you tap. */
export function routineTile(resolved) {
  const shots = routinePhotos(resolved);
  const inStock = resolved.items.filter((item) => item.inStock).length;
  return html`
    <article class="routine-tile">
      <button type="button" data-routine-open="${resolved.slug}"
              aria-label="See what's inside the ${resolved.name} routine, ${inStock} products, ${formatMoney(resolved.totalCents)}">
        <span class="routine-photos${shots.length ? "" : " routine-photos-empty"}" aria-hidden="true">
          ${shots.map((src) => html`<img src="${src}" alt="" loading="lazy" width="200" height="250" />`)}
        </span>
        <span class="routine-tile-body">
          <span class="routine-tile-need">${resolved.need || resolved.concern}</span>
          <span class="routine-tile-name">${resolved.name}</span>
          <span class="routine-tile-line">${resolved.oneLiner}</span>
          <span class="routine-tile-bonus">+ Free Skin Check with Laura</span>
          <span class="routine-tile-meta"><span>${inStock} product${inStock === 1 ? "" : "s"}</span><strong>${formatMoney(resolved.totalCents)}</strong></span>
          <span class="routine-tile-cta">See what&#8217;s inside</span>
        </span>
      </button>
    </article>
  `;
}

/** One routine product, shown the same way a shop product tile is — image,
 *  name, price — with a checkbox layered on as a selectable card rather
 *  than a list row. Checked by default; unchecking dims the card. */
function routineProductCard(item) {
  const { product, role, variationId, priceCents, inStock } = item;
  return html`
    <label class="product-card routine-product-card ${inStock ? "" : "routine-product-soldout"}">
      <input type="checkbox" data-routine-item value="${variationId}" data-price="${priceCents}"
        ${inStock ? "checked" : "disabled"} />
      <span class="routine-check-badge" aria-hidden="true">&#10003;</span>
      <div class="product-image-wrap">
        ${product.image
          ? html`<img src="${product.image}" alt="${product.name}" loading="lazy" />`
          : html`<div class="product-image-fallback">${product.name}</div>`}
        ${inStock ? "" : html`<span class="product-badge product-badge-soldout">Sold out</span>`}
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        ${role ? html`<p class="product-short">${role}</p>` : ""}
        <p class="product-price">${raw(priceMarkup(priceCents, product.defaultVariation.regularPriceCents))}</p>
        <button type="button" class="routine-more-trigger" data-routine-more>See details</button>
      </div>
      <div class="routine-more-popover" data-routine-more-popover hidden>
        <p class="routine-more-name">${product.name}</p>
        ${role ? html`<p>${role}</p>` : ""}
      </div>
    </label>
  `;
}

/** The routine's full detail lives in a native <dialog> — a real popout,
 *  with browser-native focus handling, ESC-to-close and a backdrop. */
export function routineDialog(resolved) {
  return html`
    <dialog class="routine-dialog" id="routine-${resolved.slug}" data-routine data-routine-dialog="${resolved.slug}"
            data-routine-path="${routinePath(resolved.slug)}">
      <div class="routine-dialog-body">
        <button class="routine-dialog-close" type="button" data-routine-close aria-label="Close">&times;</button>
        <div class="routine-dialog-scroll">
          <p class="routine-concern">${resolved.concern}</p>
          <h3 class="routine-name">${resolved.name}</h3>
          <p class="routine-hook">${resolved.hook}</p>
          <button type="button" class="routine-share" data-routine-share
                  data-share-title="${resolved.name}" data-share-text="${resolved.oneLiner}">
            ${raw(SHARE_ICON)}<span data-routine-share-label>Share this routine</span>
          </button>
          <p class="routine-description">${resolved.description}</p>
          <ul class="routine-bestfor">
            ${resolved.bestFor.map((tag) => html`<li>${tag}</li>`)}
          </ul>

          <p class="routine-whats-inside">What&#8217;s inside</p>
          <div class="routine-dialog-products">
            ${resolved.items.map((item) => routineProductCard(item))}
          </div>
          ${resolved.note ? html`<p class="routine-note">${resolved.note}</p>` : ""}

          ${resolved.consultation ? html`
            <div class="routine-consultation">
              <p class="routine-consultation-heading">${resolved.consultation.heading}</p>
              <p>${resolved.consultation.note}</p>
              <a class="text-link" href="${BOOKING_URL}">${resolved.consultation.ctaLabel} <span aria-hidden="true">&#8594;</span></a>
            </div>
          ` : ""}
        </div>

        <div class="routine-card-footer">
          <label class="routine-audit-opt">
            <input type="checkbox" data-routine-audit-checkbox checked />
            <span>
              Add a complimentary <strong>Skin Audit</strong> &#8212; a virtual consultation with Laura
              to make sure it&#8217;s working for your skin and what to adjust as you go.
              Included free when you buy the full routine.
            </span>
          </label>
          <div class="routine-card-footer-row">
            <span class="routine-total">Total <strong data-routine-total>${formatMoney(resolved.totalCents)}</strong></span>
            <button class="button button-dark" type="button" data-routine-add>Add to Bag</button>
          </div>
        </div>
      </div>
    </dialog>
  `;
}
