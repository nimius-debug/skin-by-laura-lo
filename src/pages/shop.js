import { html, raw, jsonScript } from "../html.js";
import { productCard, squareNotice } from "./components.js";
import { routineTile, routineDialog, SHARE_ICON } from "./routineComponents.js";
import { BOOKING_URL } from "../config.js";
import { ROUTINES, resolveRoutine } from "../routines.js";
import { shopCategories, categoryPath, ROUTINES_SLUG } from "../shop-categories.js";

/**
 * `view` is what the page opens on: "" for All, a category slug, or
 * "routines". It's rendered already picked, so a shared /shop/<slug> link
 * shows the right products straight away, even before the script runs.
 */
export function shopPage({ products, connected, view = "" }) {
  const categories = shopCategories(products);
  const resolvedRoutines = ROUTINES.map((routine) => resolveRoutine(routine, products))
    .filter((resolved) => resolved.items.length);
  const showRoutines = view === ROUTINES_SLUG && resolvedRoutines.length > 0;
  const activeCategory = showRoutines ? null : categories.find((category) => category.slug === view) || null;
  const visibleCount = activeCategory ? activeCategory.count : products.length;
  const pill = (label, slug, extra = "") => {
    const active = showRoutines ? slug === ROUTINES_SLUG : (activeCategory ? activeCategory.slug : "") === slug;
    return html`<a href="${categoryPath(slug)}" class="${[extra, active ? "active" : ""].filter(Boolean).join(" ")}"
      ${slug === ROUTINES_SLUG ? html`data-view-routines` : html`data-filter="${slug ? label : "all"}"`}
      data-slug="${slug}" data-title="${slug ? `${label} · Shop` : "Shop"}"
      aria-current="${active ? "page" : "false"}">${label}</a>`;
  };

  return html`
    <div class="shop-page">
      <div class="shop-hero section-shell">
        <div>
          <h1>The <em>shelf</em></h1>
          <p>Products Laura uses and trusts. Best sellers are first.</p>
        </div>
      </div>

      <div class="shop-catalog section-shell">
        ${connected ? "" : squareNotice()}

        ${products.length ? html`
          <div class="shop-controls">
            <div class="filter-pills" role="group" aria-label="Filter by category">
              ${pill("All", "")}
              ${categories.map((category) => pill(category.name, category.slug))}
              ${resolvedRoutines.length ? pill("Routines", ROUTINES_SLUG, "filter-pill-routines") : ""}
            </div>
            <div class="shop-search"${showRoutines ? raw(" hidden") : ""}>
              <label class="sr-only" for="shop-search-input">Search products</label>
              <input id="shop-search-input" type="search" placeholder="Search, like &#8220;acne&#8221;" autocomplete="off" />
            </div>
          </div>

          <div class="shop-count-row">
            <p class="shop-count" data-shop-count${showRoutines ? raw(" hidden") : ""}>${visibleCount} product${visibleCount === 1 ? "" : "s"}</p>
            <button type="button" class="shop-share" data-shop-share>
              ${raw(SHARE_ICON)}<span data-share-label>Share</span>
            </button>
          </div>

          <div class="product-grid shop-product-grid" data-product-grid${showRoutines ? raw(" hidden") : ""}>
            ${products.map((product) => html`
              <div data-product-item${showRoutines || !activeCategory || product.category === activeCategory.name ? "" : raw(" hidden")}
                   data-category="${product.category}"
                   data-name="${product.name.toLowerCase()}"
                   data-search="${`${product.name} ${product.category || ""} ${product.description || ""}`.toLowerCase()}">
                ${productCard(product, { showShort: true, showAdd: true })}
              </div>
            `)}
          </div>

          <div class="shop-empty" data-shop-empty hidden>
            <div>
              <h2>Nothing matches</h2>
              <p>Try a different search or category.</p>
              <button class="text-link" type="button" data-shop-reset>Clear filters</button>
            </div>
          </div>

          ${resolvedRoutines.length ? html`
            <div class="shop-routines" data-shop-routines${showRoutines ? "" : raw(" hidden")}>
              <p class="routines-hint">
                Not sure what to buy? Each set has every step your skin needs.
              </p>
              <div class="home-rail routines-rail" tabindex="0" aria-label="Routines, swipe for more">
                ${resolvedRoutines.map((resolved) => routineTile(resolved))}
              </div>
              ${resolvedRoutines.map((resolved) => routineDialog(resolved))}
            </div>
          ` : ""}
        ` : html`
          <div class="shop-empty">
            <div>
              <h2>The shelf is being restocked</h2>
              <p>
                ${connected
                  ? "No products are currently available online. Check back shortly, or ask Laura at your next appointment."
                  : "Products will appear here as soon as the Square connection is activated."}
              </p>
            </div>
          </div>
        `}

        <section class="product-help">
          <h2>Not sure where to <em>start?</em></h2>
          <div>
            <p>
              Book a visit, in Tampa or online. Laura will look at your skin and pick
              what you need, so you only buy what works.
            </p>
            <a class="button button-dark" href="${BOOKING_URL}">Book a consult <span aria-hidden="true">&#8599;</span></a>
          </div>
        </section>
      </div>
    </div>
    <script>window.__SHOP_READY__ = ${jsonScript(true)};</script>
  `;
}

