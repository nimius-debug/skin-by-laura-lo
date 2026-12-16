import { blackFridayHome } from "./black-friday.js";
import { html } from "../html.js";
import { railCard } from "./components.js";
import { routineTile, routineDialog, routineLeadImage } from "./routineComponents.js";
import {
  BOOKING_URL, VIRTUAL_CONSULTATION_URL, SKIN_AUDIT_URL,
  STUDIO, HOURS, RATING, HERO_IMAGE, CLIENT_RESULTS,
} from "../config.js";
import { ROUTINES, resolveRoutine } from "../routines.js";
import { packageSection } from "./package.js";

// The homepage is built for a first-time visitor on a phone: what Laura
// sells and what to buy first is on screen one, the story comes later.
// Every line of copy is written at about a 5th-grade reading level.

const REVIEWS = [
  { quote: "My skin has never been calmer. Laura actually explains what she's doing and why.", name: "Destinee G." },
  { quote: "I stopped guessing at products. The routine she built me is the first one I've stuck with.", name: "Carley A." },
  { quote: "Genuinely the most relaxing facial in Tampa, and my breakouts finally cleared.", name: "Luisa T." },
];

const SERVICES = [
  { title: "Korean facials", copy: "Gentle facials that calm your skin and give it water." },
  { title: "Help for acne", copy: "A plan to clear breakouts. In person or online." },
  { title: "Brows, lashes + wax", copy: "Shaped to fit your face." },
];

/** Shop-by-need buttons that don't open a routine. */
const EXTRA_NEEDS = [
  { label: "Sunscreen", href: "/shop/sunscreen", category: "Sunscreen" },
  { label: "Shop all", href: "/shop" },
];

const BEST_SELLER_COUNT = 8;

/** "Open Monday and Friday, 10:00am – 5:00pm. Some weekends too." */
function hoursSummary() {
  const regular = HOURS.filter(([, time]) => !/closed|monthly/i.test(time));
  const weekends = HOURS.some(([, time]) => /monthly/i.test(time));
  if (!regular.length) return "";
  const days = regular.map(([day]) => day);
  const dayText = days.length > 1 ? `${days.slice(0, -1).join(", ")} and ${days[days.length - 1]}` : days[0];
  return `Open ${dayText}, ${regular[0][1]}.${weekends ? " Some weekends too." : ""}`;
}

function needButtons(routines, products) {
  const sunscreen = products.find((product) => product.available && product.category === "Sunscreen" && product.image);
  const anyProduct = products.find((product) => product.available && product.image);
  const extraImage = { Sunscreen: sunscreen?.image, "Shop all": anyProduct?.image };
  return html`
    <div class="need-row" role="list">
      ${routines.map((resolved) => html`
        <button type="button" class="need-button" role="listitem" data-routine-open="${resolved.slug}"
                aria-label="${resolved.need}: see the ${resolved.name} routine">
          <span class="need-photo">${routineLeadImage(resolved) ? html`<img src="${routineLeadImage(resolved)}" alt="" loading="lazy" width="120" height="120" />` : ""}</span>
          <span class="need-label">${resolved.need}</span>
        </button>
      `)}
      ${EXTRA_NEEDS.map((need) => html`
        <a class="need-button" role="listitem" href="${need.href}">
          <span class="need-photo">${extraImage[need.label] ? html`<img src="${extraImage[need.label]}" alt="" loading="lazy" width="120" height="120" />` : ""}</span>
          <span class="need-label">${need.label}</span>
        </a>
      `)}
    </div>
  `;
}

function hero(routines, products) {
  return html`
    <section class="home-hero" data-home-hero>
      <div class="home-hero-inner section-shell">
        <div class="home-hero-copy">
          <h1>Clear, calm skin <em>starts here.</em></h1>
          <p class="home-hero-lede">Tell us your skin problem. Laura picks the products. Plus a free Skin Check with her.</p>
        </div>
        ${HERO_IMAGE.src ? html`
          <img class="home-hero-photo" src="${HERO_IMAGE.src}" alt="${HERO_IMAGE.alt}"
               width="765" height="1318" fetchpriority="high" />` : ""}
        <div class="home-hero-actions">
          <a class="button button-dark home-hero-main" href="#routines">Find my routine</a>
          <p class="home-hero-sub">
            <span><span class="stars" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span> ${RATING.score} from ${RATING.count} Google reviews</span>
            <a href="${BOOKING_URL}">Book a facial</a>
          </p>
        </div>
      </div>
    </section>
    ${routines.length ? html`
      <section class="home-needs" aria-labelledby="needs-title">
        <div class="section-shell">
          <h2 class="home-label" id="needs-title">Shop by skin need</h2>
          ${needButtons(routines, products)}
        </div>
      </section>
    ` : ""}
  `;
}

function bestSellers(products) {
  const picks = products.filter((product) => product.available).slice(0, BEST_SELLER_COUNT);
  if (!picks.length) return "";
  return html`
    <section class="home-section home-best" aria-labelledby="best-title">
      <div class="section-shell">
        <div class="home-heading">
          <div>
            <h2 id="best-title">Best <em>sellers</em></h2>
            <p>What Laura&#8217;s clients buy the most.</p>
          </div>
          <a class="text-link" href="/shop">See all</a>
        </div>
        <div class="home-rail" tabindex="0" aria-label="Best sellers, swipe for more">
          ${picks.map((product) => railCard(product))}
        </div>
      </div>
    </section>
  `;
}

function routinesSection(routines) {
  if (!routines.length) return "";
  return html`
    <section class="home-section routines-section" id="routines" aria-labelledby="routines-title">
      <div class="section-shell">
        <div class="home-heading">
          <div>
            <h2 id="routines-title">Not sure what to buy? <em>Pick a routine.</em></h2>
            <p>Each set has every step your skin needs. Buy it all in one tap.</p>
          </div>
        </div>
        <div class="home-rail routines-rail" tabindex="0" aria-label="Routines, swipe for more">
          ${routines.map((resolved) => routineTile(resolved))}
        </div>
      </div>
      ${routines.map((resolved) => routineDialog(resolved))}
    </section>
  `;
}

function proof() {
  return html`
    <section class="home-proof" aria-labelledby="proof-title">
      <div class="section-shell">
        <div class="home-heading">
          <div>
            <p class="eyebrow">Real clients</p>
            <h2 id="proof-title">Real <em>results.</em></h2>
            <p>Top photo is after. Bottom photo is before. Swipe to see more.</p>
          </div>
          <a class="text-link" href="/gallery">See more results</a>
        </div>
        <div class="home-rail proof-rail" tabindex="0" aria-label="Client results, swipe for more">
          ${CLIENT_RESULTS.images.map((image) => html`
            <figure class="proof-card">
              <img src="${image.src}" alt="${image.alt}" loading="lazy" width="1080" height="1350" />
              ${image.label ? html`<figcaption>${image.label}</figcaption>` : ""}
            </figure>
          `)}
        </div>
        <div class="home-heading proof-reviews-heading">
          <h3><span class="stars" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span> ${RATING.score} stars from ${RATING.count} clients on Google</h3>
        </div>
        <div class="home-rail review-rail" tabindex="0" aria-label="Client reviews, swipe for more">
          ${REVIEWS.map((review) => html`
            <blockquote class="review-card">
              <p>&#8220;${review.quote}&#8221;</p>
              <footer>${review.name}</footer>
            </blockquote>
          `)}
        </div>
      </div>
    </section>
  `;
}

function aboutMe() {
  return html`
    <section class="home-section home-about" id="about" aria-labelledby="about-title">
      <div class="home-about-inner section-shell">
        <img class="home-about-photo" src="/media/laura-about.webp"
             alt="Laura Lo in her Tampa studio, holding two Mixi serums" width="672" height="840" loading="lazy" />
        <div class="home-about-copy">
          <div class="home-about-head">
            <p class="eyebrow">About me</p>
            <h2 id="about-title">Hi, I&#8217;m <em>Laura.</em></h2>
          </div>
          <p class="home-about-text">I had acne for years, first as a teen and then as an adult. What finally worked was healing my skin, not attacking it. Now I&#8217;m a licensed esthetician in Tampa, and I help you do the same.</p>
          <p class="home-about-quote">&#8220;Every skin is its own puzzle. <em>I love solving it.</em>&#8221;</p>
          <a class="text-link home-about-link" href="/about#story">Read my story <span aria-hidden="true">&#8594;</span></a>
        </div>
      </div>
    </section>
  `;
}

function skinCheck() {
  return html`
    <section class="home-section skin-audit-section">
      <div class="section-shell">
        <div class="skin-audit-card">
          <div>
            <p class="eyebrow">Free &#183; 5 minutes</p>
            <h2>Already have products? <em>Ask Laura if they work.</em></h2>
            <p>Tell Laura what you use now. She will tell you what to keep and what to stop. No visit needed.</p>
          </div>
          <a class="button button-dark" href="${SKIN_AUDIT_URL}" target="_blank" rel="noopener">
            Get my free skin check <span aria-hidden="true">&#8599;</span>
          </a>
        </div>
      </div>
    </section>
  `;
}

function careAndVisit() {
  const summary = hoursSummary();
  return html`
    <section class="home-section home-care" id="services" aria-labelledby="care-title">
      <div class="section-shell home-care-inner">
        <div>
          <div class="home-heading">
            <h2 id="care-title">Facials in <em>Tampa</em></h2>
            <a class="text-link" href="/treatments">All treatments</a>
          </div>
          <ul class="care-list">
            ${SERVICES.map((service) => html`
              <li>
                <div>
                  <h3>${service.title}</h3>
                  <p>${service.copy}</p>
                </div>
                <a class="care-book" href="${BOOKING_URL}" aria-label="Book ${service.title}">Book</a>
              </li>
            `)}
          </ul>
          <p class="care-online">Not in Tampa? <a href="${VIRTUAL_CONSULTATION_URL}">Book an online skin visit</a></p>
        </div>
        <div class="visit-card">
          <h2>Visit the <em>studio</em></h2>
          <p>${STUDIO.street}, ${STUDIO.suite}<br />${STUDIO.city}, ${STUDIO.state} ${STUDIO.zip}</p>
          ${summary ? html`<p>${summary}</p>` : ""}
          <details class="hours-details">
            <summary>See all hours</summary>
            <ul class="hours-list">
              ${HOURS.map(([day, time]) => html`<li><strong>${day}</strong><span>${time}</span></li>`)}
            </ul>
          </details>
          <div class="visit-actions">
            <a class="button button-dark" href="${BOOKING_URL}">Book a visit <span aria-hidden="true">&#8599;</span></a>
            <a class="text-link" href="${STUDIO.mapsUrl}">Directions <span aria-hidden="true">&#8594;</span></a>
          </div>
        </div>
      </div>
    </section>
  `;
}

/** Phones only: Shop and Book stay in reach once the hero scrolls away. */
function stickyBar() {
  return html`
    <div class="home-sticky" data-home-sticky>
      <a class="button button-dark" href="/shop">Shop</a>
      <a class="button button-light" href="${BOOKING_URL}">Book a facial</a>
    </div>
  `;
}

export function homePage({ products, cfg, packages = [], notified = false }) {
  const routines = ROUTINES.map((routine) => resolveRoutine(routine, products))
    .filter((resolved) => resolved.items.length);

  // While Black Friday runs, the homepage opens with the deals instead of the
  // everyday hero, and the routines sit with the deals.
  if (cfg.campaign) {
    return html`
      ${blackFridayHome({ phase: cfg.campaign, pkg: packages[0] || null, products, now: cfg.previewNow || null, notified })}
      ${bestSellers(products)}
      ${proof()}
      ${aboutMe()}
      ${skinCheck()}
      ${careAndVisit()}
    `;
  }

  return html`
    ${hero(routines, products)}
    ${bestSellers(products)}
    ${routinesSection(routines)}
    ${proof()}
    ${packageSection(packages[0] || null)}
    ${aboutMe()}
    ${skinCheck()}
    ${careAndVisit()}
    ${stickyBar()}
  `;
}

