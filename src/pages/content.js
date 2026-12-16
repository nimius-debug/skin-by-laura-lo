import { campaignTerms } from "./black-friday.js";
import { packageSection } from "./package.js";
import { html } from "../html.js";
import {
  BOOKING_URL, STUDIO, HOURS, SUPPORT_EMAIL, INSTAGRAM_URL, GALLERY_IMAGES,
} from "../config.js";

export function aboutPage() {
  // Laura's story in her own words (Dec 2026), lightly edited for clarity.
  return html`
    <div class="about-page">
      <section class="about-hero section-shell">
        <div class="about-hero-copy">
          <p class="eyebrow">About me</p>
          <h1>I know what it&#8217;s like to <em>fight your skin.</em></h1>
          <p class="about-hero-lede">I&#8217;m Laura Lo, a licensed esthetician in Tampa. I had acne for years. Healing it changed my life, and now I help you heal yours.</p>
          <a class="text-link" href="#story">Read my story <span aria-hidden="true">&#8595;</span></a>
        </div>
        <img class="about-hero-photo" src="/media/laura-about.webp"
             alt="Laura Lo in her Tampa studio, holding two Mixi serums" width="672" height="840" />
      </section>

      <article class="about-story section-shell" id="story">
        <section>
          <p class="about-story-label">Why I started</p>
          <h2>Every skin is its own <em>puzzle.</em></h2>
          <p>I started my skin studio because I wanted to think about skin differently, with a plan made just for you.</p>
          <p>Skin is complex. So many things, inside and outside your body, change how it acts. I look at each person&#8217;s skin as their own puzzle: the right treatments and the right home care, put together for their dream skin. It sounds crazy, but I love it.</p>
        </section>

        <section>
          <p class="about-story-label">My own skin</p>
          <h2>Acne was my <em>constant battle.</em></h2>
          <p>My passion was born from years of fighting my own skin. I had acne all through my teens. Then teen acne turned into adult acne, made worse by a birth control that was wrong for me. It became painful cystic acne.</p>
          <p>The road to recovery is where I fell in love with skin and with Korean skincare. The idea that changed everything: <strong>heal your skin, don&#8217;t attack it</strong> with harsh exfoliants.</p>
        </section>
      </article>

      <figure class="about-quote">
        <blockquote class="section-shell">
          <p>&#8220;Heal your skin. <em>Don&#8217;t attack it.</em>&#8221;</p>
          <figcaption>The idea behind every facial and every routine I build.</figcaption>
        </blockquote>
      </figure>

      <article class="about-story section-shell">
        <section>
          <p class="about-story-label">A new path</p>
          <h2>From finance to <em>facials.</em></h2>
          <p>Soon after, I found out I could turn this passion into a career. So I made a full 180.</p>
          <ol class="about-path">
            <li><span>Then</span>Operations in finance</li>
            <li><span>Next</span>Licensed esthetician</li>
            <li><span>Now</span>Owner of Skin by Laura Lo</li>
          </ol>
        </section>
      </article>

      <section class="about-welcome section-shell">
        <div class="about-welcome-card">
          <h2>Come as <em>you are.</em></h2>
          <p>Whatever your skin is doing right now, you don&#8217;t have to figure it out alone. I&#8217;ve been there. Come in, tell me your story, and we&#8217;ll build a plan that fits your skin and your life.</p>
          <p class="about-signoff">I can&#8217;t wait to meet you.<span>Laura</span></p>
          <div class="button-row">
            <a class="button button-dark" href="${BOOKING_URL}">Book a facial <span aria-hidden="true">&#8599;</span></a>
            <a class="text-link" href="/#routines">Or find your routine <span aria-hidden="true">&#8594;</span></a>
          </div>
        </div>
      </section>

      <section class="about-visit section-shell">
        <div>
          <p class="about-story-label">How a visit goes</p>
          <ol class="numbered-list">
            <li><span>01</span><div><h3>We talk first</h3><p>What you use now, what has flared up, and what you can keep up with at home.</p></div></li>
            <li><span>02</span><div><h3>Your facial, adjusted as we go</h3><p>I change the plan to fit how your skin acts that day.</p></div></li>
            <li><span>03</span><div><h3>A routine you can keep</h3><p>A short home routine, and honest advice on what you don&#8217;t need to buy.</p></div></li>
          </ol>
        </div>
        <div class="about-visit-card">
          <h2>Come <em>say hi</em></h2>
          <p>${STUDIO.street}, ${STUDIO.suite}<br />${STUDIO.city}, ${STUDIO.state} ${STUDIO.zip}</p>
          <ul class="hours-list">
            ${HOURS.map(([day, time]) => html`<li><strong>${day}</strong><span>${time}</span></li>`)}
          </ul>
          <a class="text-link" href="${STUDIO.mapsUrl}">Directions <span aria-hidden="true">&#8594;</span></a>
        </div>
      </section>
    </div>
  `;
}

const TREATMENTS = [
  {
    title: "Korean-infused facials",
    note: "In-studio · Tampa",
    copy: "Layered cleansing, gentle exfoliation and deep hydration, sequenced so skin leaves calm and plump rather than tight. Adjusted each visit to what your barrier can handle that day.",
  },
  {
    title: "Acne guidance",
    note: "In-person or virtual",
    copy: "A structured plan for congestion, breakouts and post-acne marks, with product coaching between visits. Available virtually if you are not in Tampa.",
  },
  {
    title: "Brows, lashes + wax",
    note: "Brow mapping available",
    copy: "Shaping mapped to your actual features, plus lash and waxing services finished with barrier-safe aftercare.",
  },
  {
    title: "Virtual skin consult",
    note: "Anywhere in the U.S.",
    copy: "Laura looks at what you use now and makes you a new plan, all online. You can order the products she picks and get them shipped.",
  },
];

export function treatmentsPage({ pkg = null } = {}) {
  return html`
    <div class="content-page section-shell">
      <div class="content-hero">
        <p class="eyebrow">Treatments</p>
        <h1>Choose your <em>care.</em></h1>
        <p>
          Every treatment is booked through Square, where your appointment history
          and reminders already live. Pricing and availability are shown at booking.
        </p>
      </div>

      <ul class="numbered-list">
        ${TREATMENTS.map((treatment, index) => html`
          <li>
            <span>0${index + 1}</span>
            <div>
              <h3>${treatment.title}</h3>
              <p>${treatment.copy}</p>
              <p style="margin-top:12px"><span class="service-note">${treatment.note}</span></p>
            </div>
          </li>
        `)}
      </ul>
    </div>

    ${packageSection(pkg)}

    <div class="content-page content-page-tail section-shell">
      <section class="product-help">
        <h2>Ready when <em>you are</em></h2>
        <div>
          <p>Pick a time that works and Laura will take it from there.</p>
          <a class="button button-dark" href="${BOOKING_URL}">Book now <span aria-hidden="true">&#8599;</span></a>
        </div>
      </section>
    </div>
  `;
}

export function galleryPage() {
  return html`
    <div class="content-page section-shell">
      <div class="content-hero">
        <p class="eyebrow">Gallery</p>
        <h1>Real skin, real <em>progress.</em></h1>
        <p>Results from treatments and home-care plans built in the studio.</p>
      </div>

      ${GALLERY_IMAGES.length ? html`
        <div class="gallery-grid">
          ${GALLERY_IMAGES.map((image) => html`
            <figure>
              <img src="${image.src}" alt="${image.alt || ""}" loading="lazy" />
              ${image.caption ? html`<figcaption>${image.caption}</figcaption>` : ""}
            </figure>
          `)}
        </div>
      ` : html`
        <div class="gallery-empty">
          <h2>Photos are on the <em>way</em></h2>
          <p>
            Laura is putting together a proper before-and-after gallery. In the
            meantime, the most recent client results are posted on Instagram.
          </p>
          <div class="button-row" style="justify-content:center">
            <a class="button button-dark" href="${INSTAGRAM_URL}">See results on Instagram <span aria-hidden="true">&#8599;</span></a>
            <a class="text-link" href="${BOOKING_URL}">Book a treatment <span aria-hidden="true">&#8594;</span></a>
          </div>
        </div>
      `}
    </div>
  `;
}

export function notFoundPage() {
  return html`
    <div class="empty-cart section-shell">
      <p class="eyebrow">404</p>
      <h1>That page has <em>moved on.</em></h1>
      <p>The link may be from the old site. Try the shop, or head back home.</p>
      <div class="button-row">
        <a class="button button-dark" href="/shop">Shop the shelf</a>
        <a class="text-link" href="/">Back home <span aria-hidden="true">&#8594;</span></a>
      </div>
    </div>
  `;
}

export function legalPage({ kind, cfg }) {
  const isTerms = kind === "terms";
  const updated = "August 2026";

  const sections = isTerms ? [
    ["Who we are", html`Skin by Laura Lo operates a studio at ${STUDIO.street}, ${STUDIO.suite}, ${STUDIO.city}, ${STUDIO.state} ${STUDIO.zip}. Reach us at <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>.`],
    ["Orders and payment", html`Product orders are processed by Square on Square-hosted checkout pages. We never receive or store your card details. Prices, taxes and availability are taken from our Square catalog at the time you check out.`],
    ["Shipping and pickup", cfg.shippingEnabled
      ? cfg.freeShippingPromo
        ? html`Through November 30, 2026, standard shipping within the United States is free on every order, with no minimum. ${cfg.pickupEnabled ? "Local pickup at the Tampa studio is available at no charge." : ""} Orders are typically dispatched within a few business days.`
        : html`We ship within the United States at a flat rate${cfg.freeShippingThresholdCents > 0 ? html`, free on orders over $${(cfg.freeShippingThresholdCents / 100).toFixed(0)}` : ""}. ${cfg.pickupEnabled ? "Local pickup at the Tampa studio is available at no charge." : ""} Orders are typically dispatched within a few business days.`
      : html`Orders are collected at the Tampa studio. ${STUDIO.street}, ${STUDIO.suite}.`],
    ...(cfg.campaign ? [["Black Friday 2026 promotion", campaignTerms().join(" ")]] : []),
    ["Returns", html`Because these are skincare products, unopened items in original condition may be returned within 14 days of delivery. Email <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a> before sending anything back.`],
    ["Appointments", html`Appointments are booked and managed through Square Appointments. Cancellation and rescheduling terms are shown to you at the time of booking.`],
    ["Advice is not medical care", html`Guidance provided in treatments, consults and on this site is cosmetic, not medical. Speak to a physician or dermatologist about any condition that concerns you.`],
  ] : [
    ["What we collect", html`When you buy something, Square collects the details needed to take payment and fulfil your order. This website does not run its own accounts system and does not store your payment information.`],
    ["Your cart", html`Items you add to your bag are stored only in your own browser, using local storage. They are sent to our server once &#8212; at the moment you click checkout &#8212; so that a Square payment link can be created.`],
    ["Square", html`Payments, appointment bookings and gift cards are handled by Square, which processes your information under its own privacy policy. Order and appointment records live in Square, not on this site.`],
    ...(cfg.campaign ? [["Black Friday sale reminder", "If you ask to be emailed when the Black Friday skincare sale starts, we keep your email address only to send that one email, then stop. Each email has an unsubscribe link."]] : []),
    ["Analytics and cookies", html`This site sets no advertising or tracking cookies of its own.`],
    ["Contact", html`For any privacy question, or to ask what information is held about you, email <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>.`],
  ];

  return html`
    <div class="legal-page section-shell">
      <h1>${isTerms ? "Terms & Conditions" : "Privacy Policy"}</h1>
      <p class="legal-updated">Last updated ${updated}</p>
      ${sections.map(([heading, bodyCopy]) => html`
        <section${heading.startsWith("Black Friday") ? html` id="black-friday"` : ""}>
          <h2>${heading}</h2>
          <p>${bodyCopy}</p>
        </section>
      `)}
    </div>
  `;
}
