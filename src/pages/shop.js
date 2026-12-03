import { html, jsonScript } from "../html.js";
import { productCard, squareNotice } from "./components.js";
import { routineTile, routineDialog } from "./routineComponents.js";
import { BOOKING_URL } from "../config.js";
import { ROUTINES, resolveRoutine } from "../routines.js";

export function shopPage({ products, connected }) {
  const categories = [...new Set(products.map((product) => product.category))].sort();
  const resolvedRoutines = ROUTINES.map((routine) => resolveRoutine(routine, products))
    .filter((resolved) => resolved.items.length);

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
              <button type="button" class="active" data-filter="all">All</button>
              ${categories.map((category) => html`<button type="button" data-filter="${category}">${category}</button>`)}
              ${resolvedRoutines.length ? html`
                <button type="button" class="filter-pill-routines" data-view-routines>Routines</button>
              ` : ""}
            </div>
            <div class="shop-search">
              <label class="sr-only" for="shop-search-input">Search products</label>
              <input id="shop-search-input" type="search" placeholder="Search (try &#8220;acne&#8221; or &#8220;sunscreen&#8221;)" autocomplete="off" />
            </div>
          </div>

          <p class="shop-count" data-shop-count>${products.length} product${products.length === 1 ? "" : "s"}</p>

          <div class="product-grid shop-product-grid" data-product-grid>
            ${products.map((product) => html`
              <div data-product-item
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
            <div class="shop-routines" data-shop-routines hidden>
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
