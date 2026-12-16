// The Liquid Microneedling Series, sold all year on the homepage and the
// Treatments page. The price is always the Square item's price, so the page
// and checkout agree. No struck-out "value" and no savings line: those were
// Black Friday only (src/pages/black-friday.js).

import { html } from "../html.js";
import { BLACK_FRIDAY } from "../campaign.js";
import { BOOKING_URL, formatMoney } from "../config.js";
import { compareSlider } from "./black-friday.js";

const RESULT = BLACK_FRIDAY.package.result;
const TITLE = "Liquid Microneedling Series";

/** Whole dollars when there are no cents ($1,129), otherwise $76.50. */
const money = (cents) => (cents % 100 ? formatMoney(cents) : `$${(cents / 100).toLocaleString("en-US")}`);

/** Nothing when the Square item is missing, so the page never sells what checkout can't. */
export function packageSection(pkg, { id = "microneedling-series" } = {}) {
  const variation = pkg?.defaultVariation;
  if (!variation || !(variation.priceCents > 0)) return "";
  const soldOut = !pkg.available;
  const price = money(variation.priceCents);
  return html`
    <section class="home-section home-package" id="${id}" aria-labelledby="${id}-title" data-compare-root>
      <div class="section-shell home-package-inner">
        ${compareSlider(RESULT)}
        <article class="package-card">
          <p class="eyebrow">Treatment package</p>
          <h2 id="${id}-title">Liquid microneedling, <em>series of 4.</em></h2>
          <p class="package-lede">For acne scars, rough texture, dark spots and fine lines. No needles. Visits are 4 to 6 weeks apart.</p>
          <ul class="package-includes">
            <li><span>Four Liquid Microneedling treatments</span><b>Included</b></li>
            <li><span>Homecare for before and after</span><b>Included</b></li>
            <li><span>Your treatment plan and check-ins with Laura</span><b>Included</b></li>
          </ul>
          <p class="package-price">${price}<small>for all 4 visits</small></p>
          <button class="button button-dark package-cta" type="button" data-add-to-cart="${variation.id}" data-name="${TITLE}"
            ${soldOut ? html`disabled` : ""}>${soldOut ? "Sold out" : html`Add to bag &#183; ${price}`}</button>
          <p class="package-fine">Pay online. Laura contacts you to set up your four visits in Tampa.
            Not sure it&#8217;s right for you? <a href="${BOOKING_URL}">Book a consult first</a>.</p>
        </article>
      </div>
    </section>
  `;
}
