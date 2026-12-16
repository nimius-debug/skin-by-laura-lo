// "Editorial Boutique" design system — ported from the reference build's
// globals.css, with the Tailwind import dropped (nothing here needed it).
// Served as a standalone, long-cached stylesheet.

export const STYLES = `
:root {
  /* "Editorial Botanical" — from the client's material board.
     The ground stays light; moss appears as product tiles, bands and footers.
     Every pair below is measured: see README for the contrast table. */
  --paper: #f1eada;         /* vanilla — page ground */
  --cream: #e9e1ce;         /* deeper vanilla — section tint */
  --white: #faf7ef;         /* alabaster — raised surface */
  --ink: #2c3424;           /* moss — text on light, and every dark surface */
  --muted: #4c583e;         /* cypress — body copy on light (6.3:1) */
  --clay: #7a5f2a;          /* bronze — text accent (5.0:1) */
  --clay-deep: #5e4820;     /* deep bronze — eyebrows (7.2:1) */
  --sage: #768064;          /* olive — sparing use */
  --line: rgba(44, 52, 36, 0.18);

  /* Metal is a FILL, never body type: brass on vanilla is only 2:1. */
  --brass: #c6a45c;
  --brass-hi: #e3cb92;
  --brass-deep: #8c6b33;

  /* Text on moss */
  --on-dark: #f1eada;       /* vanilla (10.8:1) */
  --on-dark-muted: #aaa396; /* mountain (5.2:1) */

  --mahogany: #584738;      /* walnut band */
  --shadow: #1b2118;

  --panel-taupe: #daded1;   /* aloe */
  --panel-stone: #e4eade;   /* pale sage */
  --panel-product: #dfe3d7; /* product image panel — stays light so multiply works */
  --panel-sage: #daded1;
  /* Roles. Components use these where a colour plays a different part than
     its name (a dark band, a filled chip, a button), so a theme (src/themes.js)
     can recolour them without touching component CSS. */
  --band: var(--ink);             /* announcement bar, footer, marquee */
  --on-band: var(--on-dark);
  --inverse-bg: var(--ink);       /* filled chips, active pills, bag count */
  --inverse-fg: var(--on-dark);
  /* Main buttons are solid moss (Dec 2026 plan): one calm, high-contrast
     "do this" colour. Brass stays for stars, badges and accents. */
  --btn-bg: var(--ink);
  --btn-fg: var(--on-dark);
  --btn-bg-hover: #3d4833;
  --on-brass: var(--ink);         /* text on a brass fill */
  --header-bg: rgba(241,234,218,.93);
  --logo-filter: none;
  --font-serif: Georgia, "Times New Roman", serif;
  --font-sans: "Avenir Next", Avenir, "Helvetica Neue", Arial, sans-serif;
}

* { box-sizing: border-box; }
[hidden] { display: none !important; }
html { scroll-behavior: smooth; }
body { margin: 0; background: var(--paper); color: var(--ink); font-family: var(--font-sans); }
a { color: inherit; text-decoration: none; }
button, input, select, textarea { font: inherit; }
img { display: block; max-width: 100%; }
h1, h2, h3, p { margin-top: 0; }
h1, h2 { font-family: var(--font-serif); font-weight: 400; letter-spacing: -.045em; }
h1 em, h2 em { font-weight: 400; font-style: italic; color: var(--clay); }
::selection { background: var(--brass); color: var(--on-brass); }
:focus-visible { outline: 2px solid var(--clay-deep); outline-offset: 3px; }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
.skip-link { position: absolute; left: -9999px; top: 0; z-index: 100; padding: 12px 18px; background: var(--inverse-bg); color: var(--inverse-fg); font-size: 11px; letter-spacing: .1em; text-transform: uppercase; }
.skip-link:focus { left: 8px; top: 8px; }
.skip-link { color: var(--inverse-fg); }

.section-shell { width: min(1240px, calc(100% - 48px)); margin-inline: auto; }
.eyebrow { margin: 0 0 22px; font-size: 10px; letter-spacing: .25em; font-weight: 650; text-transform: uppercase; color: var(--clay-deep); }
.button { min-height: 52px; padding: 0 22px; display: inline-flex; align-items: center; justify-content: center; gap: 18px; border: 1px solid transparent; font-size: 11px; font-weight: 650; letter-spacing: .1em; text-transform: uppercase; transition: transform .2s ease, background .2s ease; cursor: pointer; }
.button:hover { transform: translateY(-2px); }
.button-dark { background: var(--btn-bg); color: var(--btn-fg); }
.button-dark:hover { background: var(--btn-bg-hover, var(--btn-bg)); }
.button-light { background: var(--white); color: var(--ink); border-color: var(--line); }
.button-row { display: flex; align-items: center; gap: 30px; flex-wrap: wrap; }
.text-link { display: inline-flex; align-items: center; gap: 12px; padding-bottom: 4px; border-bottom: 1px solid currentColor; font-size: 11px; font-weight: 650; letter-spacing: .1em; text-transform: uppercase; }
.stars { color: var(--clay); letter-spacing: .16em; font-size: 11px; }
.on-dark .stars, .site-footer .stars, .results-callout .stars { color: var(--brass); }

.announcement { min-height: 44px; padding: 10px 24px; display: flex; align-items: center; justify-content: center; gap: 8px; background: var(--band); color: var(--on-band); font-size: 14px; letter-spacing: .02em; text-align: center; }
.announcement-main { font-weight: 700; }
.announcement-icon { flex: 0 0 auto; fill: none; stroke: var(--brass); stroke-width: 1.6; stroke-linejoin: round; }
/* Sale banner (src/promo.js). Everyday sales are brass; Halloween ones are a
   night-sky band with pumpkin accents. Vanilla on night is 15:1, pumpkin 7.4:1. */
.promo { --promo-bg: var(--brass); --promo-fg: var(--on-brass); --promo-accent: var(--on-brass); position: relative; display: flex; height: 38px; background: var(--promo-bg); color: var(--promo-fg); overflow: hidden; }
.promo-spooky { --promo-bg: #1d1726; --promo-fg: var(--on-dark); --promo-accent: #f08a3c; background: radial-gradient(circle at 12% 30%, rgba(240,138,60,.16), transparent 32%), radial-gradient(circle at 78% 70%, rgba(150,110,200,.18), transparent 36%), var(--promo-bg); border-bottom: 1px solid rgba(240,138,60,.35); }
.promo-link { flex: 1 1 auto; min-width: 0; display: flex; align-items: center; font-size: 11px; letter-spacing: .14em; text-transform: uppercase; white-space: nowrap; }
.promo-marquee { display: block; width: 100%; overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent, #000 4%, #000 96%, transparent); mask-image: linear-gradient(90deg, transparent, #000 4%, #000 96%, transparent); }
.promo-track { display: inline-flex; width: max-content; animation: promo-scroll 70s linear infinite; will-change: transform; }
.promo-run { display: inline-flex; align-items: center; }
.promo-run > * { flex: 0 0 auto; }
.promo-run strong { font-weight: 700; color: var(--promo-accent); }
.promo-run em { font-family: var(--font-serif); font-style: italic; font-size: 14px; letter-spacing: .02em; text-transform: none; }
.promo-icon { display: inline-flex; align-items: center; margin-inline: 22px; color: var(--promo-accent); }
.promo-icon svg { display: block; }
.promo-sprite { position: absolute; width: 0; height: 0; overflow: hidden; }
.promo-spooky .promo-icon-bat svg { animation: promo-flap 1.6s ease-in-out infinite; }
.promo-cta { display: inline-flex; align-items: center; gap: 6px; padding: 3px 10px; border: 1px solid currentColor; border-radius: 999px; font-weight: 650; color: var(--promo-accent); }
.promo-link:hover .promo-cta, .promo-link:focus-visible .promo-cta { background: var(--promo-accent); color: var(--promo-bg); }
.promo-link:focus-visible { outline: 2px solid var(--promo-accent); outline-offset: -4px; }
.promo:focus-within .promo-track, .promo.is-paused .promo-track { animation-play-state: paused; }
@media (hover: hover) { .promo:hover .promo-track { animation-play-state: paused; } }
.promo-static { display: none; width: 100%; padding-inline: 16px; align-items: center; justify-content: safe center; gap: 8px; overflow: hidden; }
.promo-static .promo-icon { margin: 0; }
.promo-static .promo-cta { padding: 2px 8px; }
.promo-pause { flex: 0 0 auto; width: 38px; display: grid; place-items: center; border: 0; border-left: 1px solid color-mix(in srgb, var(--promo-fg) 22%, transparent); background: var(--promo-bg); color: var(--promo-fg); cursor: pointer; }
.promo-pause:focus-visible { outline: 2px solid var(--promo-accent); outline-offset: -4px; }
.promo-pause-icon { width: 9px; height: 10px; border-inline: 3px solid currentColor; }
.promo.is-paused .promo-pause-icon { width: 0; height: 0; border-inline: 0; border-block: 5px solid transparent; border-left: 8px solid currentColor; margin-left: 2px; }
@keyframes promo-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@keyframes promo-flap { 0%, 100% { transform: scaleY(1) translateY(0); } 50% { transform: scaleY(.55) translateY(-2px); } }
@media (prefers-reduced-motion: reduce) {
  .promo-marquee, .promo-pause { display: none !important; }
  .promo-static { display: flex; }
}
.site-header { height: 88px; padding: 0 44px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; border-bottom: 1px solid var(--line); background: var(--header-bg); backdrop-filter: blur(18px); position: sticky; top: 0; z-index: 40; }
.brand { display: block; width: 150px; line-height: 0; }
.brand-logo { display: block; width: 100%; height: auto; filter: var(--logo-filter); }
.site-header nav { grid-column: 2 / 4; display: flex; justify-content: flex-end; align-items: center; gap: 31px; font-size: 12px; letter-spacing: .05em; text-transform: uppercase; }
.site-header nav a { transition: color .2s ease; }
.site-header nav a:hover, .site-header nav a[aria-current="page"] { color: var(--clay); }
.nav-book { border-bottom: 1px solid currentColor; padding-bottom: 4px; }
.cart-link { display: flex; align-items: center; gap: 8px; }
.cart-link span { width: 25px; height: 25px; border-radius: 50%; display: grid; place-items: center; background: var(--inverse-bg); color: var(--inverse-fg); font-size: 10px; }
.menu-button { display: none; }

main { overflow-x: clip; }
.hero { min-height: 750px; display: grid; grid-template-columns: .92fr 1.08fr; gap: 8%; align-items: center; padding-top: 70px; padding-bottom: 40px; }
h1 { margin-bottom: 28px; font-size: clamp(64px, 7vw, 104px); line-height: .89; }
.hero-lede { max-width: 590px; margin-bottom: 34px; font-size: 18px; line-height: 1.7; color: var(--muted); }
.hero-proof { margin-top: 38px; display: flex; align-items: center; gap: 15px; color: var(--muted); font-size: 11px; letter-spacing: .04em; }
.hero-visual { min-height: 610px; position: relative; }

/* ---------------------------------------------------------------------
   HERO POP-OUT — a framed window the subject physically escapes.
   The illusion needs four things at once: a visible frame, the subject
   crossing its edge, a shadow cast back onto it, and parallax between
   the layers as the pointer moves.
   Requires a cutout image with alpha; see HERO_IMAGE in config.js.
   --------------------------------------------------------------------- */
.hero-stage { --result-radius-x: 240px; position: absolute; inset: 0; perspective: 1150px; perspective-origin: 52% 46%; }
.hero-layers, .hero-foreground { position: absolute; inset: 0; transform-style: preserve-3d; transition: transform .5s cubic-bezier(.2,.7,.3,1); }
.hero-layers { z-index: 1; }
.hero-foreground { z-index: 5; pointer-events: none; }
.hero-layers.is-tracking, .hero-foreground.is-tracking { transition: transform .1s linear; }
.hero-layers > *, .hero-foreground > * { position: absolute; }

/* The result-card orbit sits behind Laura. Keeping it as an open brass ellipse
   gives the cards a visible path without putting a coloured disc behind her. */
.hero-ring {
  left: 50%; top: 76%;
  width: calc(var(--result-radius-x) * 2); max-width: 90%; aspect-ratio: 9 / 1;
  translate: calc(-50% + var(--px, 0px)) calc(-50% + var(--py, 0px));
  border-radius: 50%;
  background: transparent;
  border: 1px solid rgba(122,95,42,.58);
  box-shadow: none;
  pointer-events: none;
}
.hero-ring-back { clip-path: inset(49% 0 0); transform: translateZ(-140px); }
.hero-ring-front {
  clip-path: inset(0 0 49%);
  transform: translateZ(-140px);
}

/* Two complete 4:5 transformations travel half a lap apart. Depth controls
   their scale and opacity so each card appears to approach the viewer. */
.hero-result {
  --orbit-x: 0px;
  --orbit-y: 0px;
  --orbit-z: -140px;
  --orbit-scale: .72;
  --orbit-tilt: 0deg;
  margin: 0; width: 116px;
  left: 50%; top: 76%;
  padding: 7px;
  background: var(--ink);
  box-shadow: 0 18px 34px rgba(27,33,24,.34);
  translate: -50% -50%;
  transform: translate3d(
    calc(var(--orbit-x) + var(--px, 0px)),
    calc(var(--orbit-y) + var(--py, 0px)),
    var(--orbit-z)
  ) rotate(var(--orbit-tilt)) scale(var(--orbit-scale));
  transform-origin: center;
  will-change: transform, opacity;
  pointer-events: auto;
}
.hero-result-shot {
  position: relative; aspect-ratio: 4 / 5; display: grid; place-items: center;
  width: 100%; padding: 0; border: 0; cursor: zoom-in; touch-action: manipulation;
  background: var(--panel-product); overflow: hidden;
}
.hero-result-shot:focus-visible { outline: 2px solid var(--brass-hi); outline-offset: 3px; }
.hero-result-shot img { width: 100%; height: 100%; object-fit: cover; }
/* Empty panels stay quiet — the caption already names each side. */
.hero-result-shot:empty::after {
  content: ""; width: 26px; height: 1px; background: var(--line);
}
.hero-result-label {
  position: absolute; z-index: 2; left: 7px; padding: 4px 6px;
  background: rgba(44,52,36,.88); color: var(--on-dark);
  font-size: 7px; font-weight: 700; letter-spacing: .13em; line-height: 1;
  text-transform: uppercase; box-shadow: 0 2px 8px rgba(27,33,24,.2);
  pointer-events: none;
}
.hero-result-label-after { top: -10px; }
.hero-result-label-before { bottom: -10px; }

/* The full comparison stays uncropped, with labels outside the photograph. */
.result-viewer { padding: 0; border: 0; background: transparent; color: var(--on-dark); }
.result-viewer::backdrop { background: rgba(20,22,17,.92); }
.result-viewer[open] {
  position: fixed; inset: 0; margin: 0; width: 100%; max-width: none;
  height: 100%; max-height: none; display: grid; place-items: center;
  padding: 16px; padding: max(16px, env(safe-area-inset-top)) 16px max(16px, env(safe-area-inset-bottom));
  overflow: auto; overscroll-behavior: contain;
}
.result-viewer-content { display: grid; gap: 10px; max-width: 100%; }
.result-viewer-close {
  justify-self: end; min-height: 44px; padding: 8px 14px; display: flex; align-items: center; gap: 12px;
  border: 1px solid rgba(241,234,218,.45); background: var(--ink); color: var(--on-dark);
  cursor: pointer; font-size: 13px;
}
.result-viewer-close span { font-size: 24px; line-height: 1; }
.result-viewer-close:focus-visible { outline-color: var(--brass-hi); }
.result-viewer-photo { margin: 0; display: grid; gap: 8px; }
.result-viewer-photo img {
  width: auto; height: auto; max-width: min(90vw, 760px);
  max-height: calc(100vh - 160px); max-height: calc(100dvh - 160px); object-fit: contain;
}
.result-viewer-label { font-size: 12px; line-height: 16px; font-weight: 650; letter-spacing: .15em; text-transform: uppercase; }
html.result-viewer-open { overflow: hidden; }

/* The subject, furthest forward, overlapping the ring's top edge. */
.hero-subject {
  left: 50%; bottom: 4%;
  width: auto; height: 600px; max-width: none;
  translate: calc(-50% + var(--px, 0px)) var(--py, 0px);
  object-fit: contain;
  transform: translateZ(110px);
  filter: drop-shadow(0 30px 26px rgba(27,33,24,.40)) drop-shadow(0 6px 10px rgba(27,33,24,.28));
  transition: transform .5s cubic-bezier(.2,.7,.3,1);
}
.hero-subject-empty {
  display: grid; place-items: center; text-align: center; padding: 20px;
  width: 300px; height: 560px;
  border: 1px dashed var(--line); background: rgba(250,247,239,.62);
  font-family: var(--font-serif); font-style: italic; font-size: 15px; color: var(--muted);
}

.hero-plinth {
  left: 50%; bottom: 0;
  width: min(320px, 60%); height: 34px;
  translate: calc(-50% + var(--px, 0px)) var(--py, 0px);
  background: radial-gradient(50% 50% at 50% 50%, rgba(27,33,24,.30), transparent 72%);
  transform: translateZ(-30px); filter: blur(7px);
}

.hero-handwritten {
  z-index: 3; left: 0; right: auto; bottom: 9%;
  width: 118px; text-align: left; transform: none;
  font-family: var(--font-serif); font-style: italic; font-size: 15px; line-height: 1.35;
  color: var(--muted);
}
.hero-handwritten::before {
  content: ""; display: block; width: 26px; height: 1px;
  background: var(--brass); margin-bottom: 10px;
}
.hero-orbit { position: absolute; border: 1px solid rgba(122,95,42,.30); border-radius: 50%; }
.hero-orbit-one { width: 520px; height: 520px; right: 0; top: 25px; }
.hero-orbit-two { width: 340px; height: 340px; right: 90px; top: 115px; }
.hero-card { position: absolute; overflow: hidden; background: var(--panel-product); box-shadow: 0 30px 70px rgba(27,33,24,.22); }
.hero-card img { width: 100%; height: 100%; object-fit: contain; mix-blend-mode: multiply; }
.hero-card-label { position: absolute; top: 18px; left: 18px; z-index: 2; padding: 7px 9px; background: rgba(250,247,239,.88); font-size: 8px; letter-spacing: .16em; text-transform: uppercase; }
.hero-card-tall { width: min(390px, 66%); height: 520px; right: 70px; top: 20px; transform: rotate(2.5deg); }
.hero-card-small { width: 210px; height: 275px; left: 0; bottom: 20px; transform: rotate(-5deg); background: var(--panel-stone); }
.hero-handwritten { position: absolute; right: 0; bottom: 0; width: 185px; font-family: var(--font-serif); font-size: 20px; line-height: 1.15; font-style: italic; color: var(--clay); transform: rotate(-5deg); }

.marquee { position: relative; z-index: 2; overflow: hidden; background: var(--band); color: var(--brass); }
.marquee div { min-height: 58px; width: max-content; padding: 0 24px; display: flex; align-items: center; gap: 30px; font-family: var(--font-serif); font-size: 17px; animation: marquee-scroll 38s linear infinite; }
.marquee i { font-style: normal; opacity: .6; font-size: 10px; }
@keyframes marquee-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) {
  .marquee div { animation: none; }
  * { scroll-behavior: auto !important; }
}

.approach { display: grid; grid-template-columns: 1.15fr .85fr; gap: 13%; padding-top: 135px; padding-bottom: 140px; }
.approach h2, .section-heading h2, .visit h2 { max-width: 720px; margin-bottom: 0; font-size: clamp(44px, 5.2vw, 72px); line-height: 1.03; }
.approach-copy { padding-top: 34px; }
.approach-copy p { font-size: 16px; line-height: 1.75; color: var(--muted); }
.approach-copy .text-link { margin-top: 16px; }

.services-block { padding: 125px 0; background: var(--panel-taupe); }
.section-heading { margin-bottom: 64px; }
.split-heading { display: grid; grid-template-columns: 1.25fr .75fr; gap: 13%; align-items: end; }
.split-heading > p, .split-heading > div:last-child > p { max-width: 420px; margin: 0 0 18px; color: var(--muted); line-height: 1.65; font-size: 14px; }
.service-list { border-top: 1px solid var(--line); }
.service-row { min-height: 145px; display: grid; grid-template-columns: 70px 1.1fr 1.3fr .65fr 35px; gap: 30px; align-items: center; border-bottom: 1px solid var(--line); transition: padding .25s ease, color .25s ease; }
.service-row:hover { padding-inline: 12px; color: var(--clay-deep); }
.service-number { font-family: var(--font-serif); font-size: 13px; color: var(--clay); }
.service-row h3 { margin: 0; font-family: var(--font-serif); font-size: 30px; font-weight: 400; }
.service-row p { margin: 0; max-width: 410px; color: var(--muted); font-size: 13px; line-height: 1.65; }
.service-note { font-size: 9px; letter-spacing: .14em; text-transform: uppercase; }
.service-arrow { font-size: 19px; }

.shop-preview { padding-top: 135px; padding-bottom: 145px; }
.product-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 22px; }
/* Light tile. Moss framed every product and turned each one into three
   nested rectangles — card, inner panel, then the photo's own baked-in
   background. The card is now alabaster with a hairline, the inner panel is
   gone, and moss is kept for type. It still carries the bands, footer and
   buttons; it just no longer boxes the merchandise. */
.product-card { min-width: 0; height: 100%; position: relative; display: flex; flex-direction: column;
  overflow: hidden; background: var(--white); color: var(--ink); border: 1px solid var(--line); }
.product-card > a { display: block; position: relative; z-index: 1; }
/* Square ships square photography. A 1:1 well means a square photo lands
   exactly, and the letterbox behind anything else is the card's own colour,
   so no second rectangle appears. */
.product-image-wrap { aspect-ratio: 1; position: relative; overflow: hidden; background: var(--white); }
.product-image-wrap img { width: 100%; height: 100%; object-fit: cover; transition: transform .45s ease; }
.product-card:hover img { transform: scale(1.045); }
.product-image-fallback { width: 100%; height: 100%; display: grid; place-items: center; padding: 12%; text-align: center; background: var(--panel-product); font-family: var(--font-serif); font-size: 13px; font-style: italic; color: var(--muted); }
.product-badge { position: absolute; z-index: 2; top: 14px; left: 14px; padding: 7px 9px; background: var(--brass); color: var(--on-brass); font-size: 8px; letter-spacing: .12em; text-transform: uppercase; }
.product-badge-soldout { background: var(--inverse-bg); color: var(--inverse-fg); border: 0; }
/* Sale: a round sticker that reads at a glance on any photo, in every theme
   (fixed colours, so the Black Friday theme can't wash it out). */
.product-badge-sale { top: 10px; left: 10px; width: 48px; height: 48px; padding: 0; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; background: #14130f; color: #f3eee5; border: 1.5px solid #c6a45c; box-shadow: 0 0 0 2px rgba(20,19,15,.16), 0 4px 10px rgba(20,19,15,.26); transform: rotate(-8deg); letter-spacing: 0; line-height: 1; }
.product-badge-sale b { font-family: var(--font-serif); font-size: 15px; font-weight: 700; letter-spacing: -.02em; }
.product-badge-sale small { font-size: 7px; letter-spacing: .18em; color: #e3cb92; padding-left: .18em; }
@media (min-width: 760px) { .product-badge-sale { width: 54px; height: 54px; } .product-badge-sale b { font-size: 17px; } }
.price-regular { color: var(--muted); font-weight: 400; text-decoration-thickness: 1px; }
.price-sale { color: var(--clay-deep); }
.product-price .price-regular { display: block; text-align: right; font-size: .9em; }
.product-badge-bestseller { top: 6px; left: auto; right: 6px; background: linear-gradient(135deg, var(--brass-deep), var(--brass) 45%, var(--brass-hi) 60%, var(--brass) 82%); color: var(--on-brass); }
.product-quick { border: 1px solid var(--line); }
.product-quick { position: absolute; left: 12px; right: 12px; bottom: 12px; padding: 14px; text-align: center; background: rgba(241,234,218,.94); color: var(--ink); font-size: 9px; letter-spacing: .13em; text-transform: uppercase; transform: translateY(70px); transition: transform .3s ease; }
.product-card:hover .product-quick { transform: translateY(0); }
.product-info { padding: 15px 14px 10px; display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.product-category { margin-bottom: 6px; font-size: 8px; letter-spacing: .16em; text-transform: uppercase; color: var(--clay-deep); }
.product-info h3 { margin: 0; font-family: var(--font-serif); font-size: 18px; font-weight: 400; line-height: 1.25; }
.product-price { margin: 1px 0 0; font-size: 12px; white-space: nowrap; }

.routines-section { padding-top: 135px; padding-bottom: 145px; scroll-margin-top: 110px; }
.routines-hint { margin: -6px 0 28px; font-family: var(--font-serif); font-style: italic; font-size: 15px; color: var(--clay-deep); }
.routines-hint strong { font-style: normal; font-weight: 600; }



/* The popout — a native <dialog>, so ESC, focus trapping and the backdrop
   are the browser's problem, not ours. */
.routine-dialog { padding: 0; border: 0; width: min(900px, calc(100% - 48px)); max-height: 85vh; background: var(--paper); color: var(--ink); }
.routine-dialog::backdrop { background: rgba(27, 33, 24, .55); }
/* Body is a flex column so the footer (total + Add to Bag) stays pinned in
   view while only the content above it scrolls. */
.routine-dialog-body { position: relative; max-height: 85vh; display: flex; flex-direction: column; padding: 52px 44px 32px; }
.routine-dialog-scroll { overflow-y: auto; min-height: 0; }
.routine-dialog-close { position: absolute; top: 18px; right: 18px; width: 36px; height: 36px; display: grid; place-items: center; border: 1px solid var(--line); background: var(--white); font-size: 20px; line-height: 1; color: var(--ink); cursor: pointer; }
.routine-dialog-close:hover { color: var(--clay-deep); }

.routine-name { font-family: var(--font-serif); font-size: 32px; line-height: 1.05; margin: 6px 0 18px; }
.routine-concern { font-size: 12px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--clay-deep); }
.routine-hook { font-family: var(--font-serif); font-style: italic; font-size: 18px; color: var(--clay-deep); margin-bottom: 14px; }
.routine-share { display: inline-flex; align-items: center; gap: 8px; min-height: 40px; margin: 0 0 18px; padding: 0 16px; border: 1px solid var(--line); background: var(--white); color: var(--ink); font: inherit; font-size: 13px; font-weight: 600; letter-spacing: .02em; cursor: pointer; }
.routine-share:hover { border-color: var(--ink); }
.routine-share.is-copied { border-color: var(--clay-deep); color: var(--clay-deep); }
.routine-description { color: var(--muted); line-height: 1.7; font-size: 13.5px; margin-bottom: 20px; }
.routine-bestfor { display: flex; flex-wrap: wrap; gap: 8px; padding: 0; margin: 0 0 32px; list-style: none; }
.routine-bestfor li { padding: 7px 12px; border: 1px solid var(--line); font-size: 9.5px; letter-spacing: .06em; text-transform: uppercase; color: var(--muted); }
.routine-whats-inside { margin: 0 0 14px; font-size: 9.5px; letter-spacing: .16em; text-transform: uppercase; color: var(--clay-deep); }

/* Products inside the popout, as their own shop-style cards — the "+"
   belongs here, between the pieces that actually make up the routine.
   Every card is a fixed width (not flex-grow) with clamped text, so all
   of them read as the same size regardless of how long a name or role
   description happens to be. */
/* A grid (not flex-wrap) so wrapping is predictable: every card sits in a
   known column, which is what lets the "+" below know when to hide itself
   instead of orphaning at the start of a wrapped row. */
.routine-dialog-products { --gap-x: 34px; display: grid; grid-template-columns: repeat(4, 156px); column-gap: var(--gap-x); row-gap: 14px; justify-content: start; margin: 0 0 24px; }
/* overflow: visible overrides .product-card's overflow: hidden — the "+"
   pseudo-element below is deliberately positioned outside the card's own
   box, in the grid gap, and would otherwise get clipped. */
.routine-product-card { width: auto; min-width: 0; overflow: visible; cursor: pointer; transition: opacity .2s ease, border-color .2s ease; }
/* The "+" is a pseudo-element on the card itself, not a separate grid item —
   so it always travels with its card and never ends up alone on a new row.
   Hidden on the last column of each row (nothing to connect to) and on
   whichever card is actually last. */
.routine-product-card:not(:last-child)::after {
  content: "+"; position: absolute; top: 50%; left: 100%;
  transform: translate(calc(var(--gap-x) / 2 - 50%), -50%);
  font-family: var(--font-serif); font-size: 22px; color: var(--brass-deep); pointer-events: none;
}
.routine-product-card:nth-child(4n)::after { display: none; }
.routine-product-card input[type="checkbox"] { position: absolute; top: 10px; right: 10px; width: 26px; height: 26px; margin: 0; opacity: 0; cursor: pointer; z-index: 2; }
.routine-check-badge { position: absolute; top: 10px; right: 10px; z-index: 1; width: 22px; height: 22px; display: grid; place-items: center; background: var(--white); border: 1px solid var(--line); font-size: 11px; color: transparent; }
.routine-product-card input:checked + .routine-check-badge { background: var(--clay-deep); border-color: var(--clay-deep); color: var(--on-dark); }
.routine-product-card:has(input:not(:checked)) { opacity: .5; }
.routine-product-card .product-info { flex-direction: column; align-items: stretch; gap: 4px; padding: 12px; }
/* min-height reserves room for a full 2 lines even when the actual text is
   shorter, so a short name/description never leaves its card shorter than
   its neighbors — line-clamp alone only caps the long case, not the short
   one. */
.routine-product-card .product-info h3 {
  font-size: 13px; line-height: 1.3; margin: 0; min-height: 2.6em;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.routine-product-card .product-short {
  max-width: none; margin: 0; font-size: 11px; line-height: 1.45; min-height: 2.9em;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.routine-product-card .product-price { margin: 2px 0 0; font-size: 11.5px; }
.routine-more-trigger {
  align-self: flex-start; margin: 2px 0 0; padding: 0; border: 0; background: none;
  font-size: 10px; letter-spacing: .03em; text-decoration: underline; text-underline-offset: 2px;
  color: var(--clay-deep); cursor: pointer;
}
.routine-more-popover {
  position: absolute; inset: 0; z-index: 5; padding: 16px 14px; overflow-y: auto;
  background: var(--paper); border: 1px solid var(--line); box-shadow: 0 10px 26px rgba(27, 33, 24, .2);
  font-size: 11.5px; line-height: 1.55; color: var(--ink); cursor: auto;
}
.routine-more-popover[hidden] { display: none; }
.routine-more-name { margin: 0 0 8px; font-family: var(--font-serif); font-size: 14px; }
.routine-more-popover p:not(.routine-more-name) { margin: 0; }
.routine-product-soldout { cursor: not-allowed; }
.routine-product-soldout .routine-check-badge { display: none; }

.routine-note { margin: 0 0 20px; font-size: 11.5px; letter-spacing: .04em; color: var(--muted); font-style: italic; }
.routine-consultation { margin: 0 0 28px; padding: 20px 22px; border-left: 2px solid var(--brass); background: var(--white); }
.routine-consultation-heading { margin: 0 0 8px; font-family: var(--font-serif); font-size: 16px; }
.routine-consultation p:not(.routine-consultation-heading) { margin: 0 0 12px; color: var(--muted); font-size: 12.5px; line-height: 1.6; }

.routine-card-footer { flex: 0 0 auto; display: flex; flex-direction: column; gap: 14px; margin-top: 20px; padding-top: 20px; border-top: 1px solid var(--line); }
.routine-card-footer-row { display: flex; align-items: center; justify-content: space-between; gap: 20px; }
.routine-total { font-size: 9.5px; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); display: flex; align-items: center; gap: 10px; }
.routine-total strong { font-family: var(--font-serif); font-size: 20px; text-transform: none; letter-spacing: 0; color: var(--ink); }

/* Opt-in, checked by default. Only stays interactive while the whole
   routine is checked — break the bundle and it goes gray and locks
   unchecked, so it reads as a perk of buying the full thing, not a
   generic freebie. */
.routine-audit-opt { display: flex; align-items: flex-start; gap: 10px; padding: 12px 14px; background: var(--cream); border-left: 2px solid var(--brass); font-size: 12px; line-height: 1.6; color: var(--muted); cursor: pointer; }
.routine-audit-opt input { flex: 0 0 auto; width: 15px; height: 15px; margin-top: 3px; accent-color: var(--clay-deep); cursor: pointer; }
.routine-audit-opt strong { color: var(--ink); }
.routine-audit-opt:has(input:disabled) { cursor: not-allowed; opacity: .5; border-left-color: var(--line); }
.routine-audit-opt input:disabled { cursor: not-allowed; }

@media (max-width: 700px) {
  /* [open] outranks the browser's own dialog:modal UA-stylesheet rule (which
     sizes the dialog to its content and centers it with auto margins) —
     without it that default wins, leaving a gap that shows the page behind
     and lets it scroll. Viewport units, not %, so it fills the real screen
     regardless of the dialog's own box model. */
  .routine-dialog[open] { position: fixed; inset: 0; margin: 0; width: 100vw; height: 100vh; max-width: 100vw; max-height: 100vh; }
  .routine-dialog-body { max-height: 100vh; padding: 60px 22px 24px; }
  .routine-name { font-size: 24px; }
  .routine-dialog-products { --gap-x: 24px; grid-template-columns: repeat(2, 1fr); }
  /* At 2 columns, "last column" is every 2nd card, not every 4th — undo the
     desktop hiding and hide the mobile one instead. */
  .routine-product-card:nth-child(4n)::after { display: block; }
  .routine-product-card:nth-child(2n)::after { display: none; }
  .routine-card-footer-row { flex-direction: column; align-items: stretch; gap: 14px; }
  .routine-card-footer .button { width: 100%; }
}

.skin-audit-section { padding-bottom: 40px; }
.skin-audit-card { padding: 56px 64px; display: grid; grid-template-columns: 1.35fr .65fr; gap: 8%; align-items: center; background: var(--cream); border-left: 3px solid var(--brass); }
.skin-audit-card .eyebrow { margin-bottom: 14px; }
.skin-audit-card h2 { margin: 0 0 14px; font-size: clamp(28px, 3vw, 38px); line-height: 1.15; }
.skin-audit-card p:not(.eyebrow) { margin: 0; max-width: 460px; color: var(--muted); line-height: 1.7; font-size: 14px; }
.skin-audit-card .button { justify-self: start; white-space: nowrap; }

@media (max-width: 900px) {
  .skin-audit-card { grid-template-columns: 1fr; gap: 28px; padding: 42px 30px; }
  .skin-audit-card .button { justify-self: stretch; text-align: center; }
}

.results-callout { position: relative; padding: 135px 0; text-align: center; background: var(--mahogany); color: var(--on-dark); }
.results-callout::after { content: ""; position: absolute; inset: 0; pointer-events: none;
  background-image: radial-gradient(rgba(241,234,218,.05) .5px, transparent .5px); background-size: 3px 3px; }
.results-callout > * { position: relative; z-index: 1; }
.results-inner { display: flex; flex-direction: column; align-items: center; }
.results-callout .eyebrow { color: var(--brass-hi); }
.results-callout h2 { margin: 0 0 26px; font-size: clamp(58px, 7vw, 98px); line-height: .9; }
.results-callout h2 em { color: var(--brass-hi); }
.results-callout p:not(.eyebrow) { max-width: 500px; margin-bottom: 34px; line-height: 1.7; color: #ded2c0; }

.reviews { padding-top: 135px; padding-bottom: 140px; }
.rating-large { display: flex; align-items: center; gap: 20px; }
.rating-large > span { font-family: var(--font-serif); font-size: 58px; line-height: 1; }
.rating-large small { color: var(--clay); font-size: 10px; line-height: 1.8; letter-spacing: .07em; }
.review-grid { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--line); }
.review-grid blockquote { margin: 0; min-height: 320px; padding: 38px 38px 30px 0; border-right: 1px solid var(--line); }
.review-grid blockquote + blockquote { padding-left: 38px; }
.review-grid blockquote:last-child { border-right: 0; }
.quote-mark { font-family: var(--font-serif); font-size: 56px; line-height: .7; color: var(--clay); }
.review-grid blockquote p { margin-top: 24px; font-family: var(--font-serif); font-size: 22px; line-height: 1.45; }
.review-grid footer { margin-top: 28px; font-size: 9px; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); }

.visit { padding-bottom: 130px; }
.visit-card { padding: 70px; display: grid; grid-template-columns: 1.25fr .75fr; gap: 10%; align-items: end; background: var(--panel-sage); }
.visit-card > div > p:not(.eyebrow) { margin: 28px 0 0; line-height: 1.7; color: var(--muted); }
.visit-actions { display: flex; flex-direction: column; align-items: flex-start; gap: 28px; }
.hours-list { margin: 26px 0 0; padding: 0; list-style: none; border-top: 1px solid var(--line); }
.hours-list li { padding: 11px 0; display: flex; justify-content: space-between; gap: 20px; border-bottom: 1px solid var(--line); font-size: 12px; color: var(--muted); }
.hours-list li strong { font-weight: 500; color: var(--ink); }

.site-footer { position: relative; background: var(--band); color: var(--on-band); }
.site-footer::after { content: ""; position: absolute; inset: 0; pointer-events: none;
  background-image: radial-gradient(rgba(241,234,218,.05) .5px, transparent .5px); background-size: 3px 3px; }
.site-footer > * { position: relative; z-index: 1; }
.footer-main { padding-top: 105px; padding-bottom: 90px; display: grid; grid-template-columns: 1fr 1fr; gap: 10%; }
.footer-brand .eyebrow { color: var(--brass); }
.footer-brand h2 { max-width: 570px; margin-bottom: 35px; font-size: clamp(44px, 5vw, 70px); line-height: .96; }
.footer-links { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; padding-top: 20px; }
.footer-links div { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; }
.footer-links p { margin-bottom: 10px; color: var(--brass); font-size: 9px; letter-spacing: .18em; text-transform: uppercase; }
.footer-links a { color: var(--on-dark-muted); font-size: 12px; line-height: 1.65; }
.footer-links a:hover { color: var(--on-dark); }
.footer-bottom { min-height: 74px; display: flex; align-items: center; justify-content: space-between; gap: 20px; border-top: 1px solid rgba(241,234,218,.16); color: var(--on-dark-muted); font-size: 9px; letter-spacing: .1em; text-transform: uppercase; }
.footer-bottom div { display: flex; gap: 25px; }

.shop-page { padding-bottom: 120px; }
.shop-hero { padding-top: 90px; padding-bottom: 75px; border-bottom: 1px solid var(--line); }
.shop-hero > div { display: grid; grid-template-columns: 1fr .72fr; gap: 10%; align-items: end; }
.shop-hero h1 { margin: 0; font-size: clamp(68px, 9vw, 126px); }
.shop-hero > div > p { max-width: 500px; margin: 0 0 13px; color: var(--muted); font-size: 16px; line-height: 1.75; }
.shop-catalog { padding-top: 45px; }
.shop-controls { display: flex; align-items: center; justify-content: space-between; gap: 30px; margin-bottom: 22px; }
.filter-pills { display: flex; gap: 8px; flex-wrap: wrap; }
.filter-pills a { padding: 9px 14px; border: 1px solid var(--line); border-radius: 30px; background: transparent; color: var(--muted); font-size: 9px; letter-spacing: .12em; text-transform: uppercase; cursor: pointer; }
.filter-pills a:hover, .filter-pills a.active { background: var(--inverse-bg); border-color: var(--inverse-bg); color: var(--inverse-fg); }
/* Routines aren't a real category — a curated bundle spans several — so
   the pill that switches to them gets a distinct accent rather than
   reading as just another category among the rest. */
.filter-pill-routines { border-color: var(--brass); color: var(--clay-deep); }
.filter-pill-routines:hover, .filter-pill-routines.active { background: var(--clay-deep); border-color: var(--clay-deep); color: var(--on-dark); }
.shop-search { min-width: 250px; display: flex; align-items: center; border-bottom: 1px solid var(--ink); }
.shop-search input { width: 100%; padding: 11px 5px; border: 0; outline: none; background: transparent; font-size: 12px; }
.shop-count { margin-bottom: 32px; color: var(--muted); font-size: 9px; letter-spacing: .13em; text-transform: uppercase; }
.shop-product-grid { row-gap: 65px; }
/* The count sits beside a Share button that sends the picked category's link. */
.shop-count-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 32px; }
.shop-count-row .shop-count { margin: 0; }
.shop-share { display: inline-flex; align-items: center; gap: 7px; min-height: 40px; margin-left: auto; padding: 0 14px; border: 1px solid var(--line); border-radius: 30px; background: transparent; color: var(--ink); font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; }
.shop-share:hover { border-color: var(--ink); }
.shop-share.is-copied { border-color: var(--clay-deep); color: var(--clay-deep); }
.product-short { max-width: 250px; margin: 8px 0 0; color: var(--muted); font-size: 11px; line-height: 1.5; }
.add-button { width: 100%; margin-top: auto; padding: 12px 14px; position: relative; z-index: 1; display: flex; justify-content: space-between; border: 0; border-top: 1px solid var(--line); background: transparent; color: var(--ink); font-size: 9px; letter-spacing: .13em; text-transform: uppercase; cursor: pointer; }
.add-button:hover { color: var(--clay-deep); }
.add-button:disabled { color: var(--muted); cursor: not-allowed; }
.shop-empty { min-height: 360px; display: grid; place-items: center; align-content: center; text-align: center; border: 1px solid var(--line); padding: 40px; }
.shop-empty h2 { margin-bottom: 8px; font-size: 44px; }
.shop-empty p { color: var(--muted); max-width: 460px; }
.shop-empty button { margin-top: 10px; background: transparent; border: 0; cursor: pointer; }

.shop-routines { padding-bottom: 20px; }
.shop-routines .routines-hint { margin-top: 0; }
.product-help { margin-top: 140px; padding: 70px; display: grid; grid-template-columns: 1fr .8fr; gap: 10%; align-items: center; background: var(--panel-sage); }
.product-help h2, .related-products h2 { margin: 0; font-size: clamp(42px, 5vw, 68px); line-height: .98; }
.product-help > div:last-child > p { margin-bottom: 28px; color: var(--muted); line-height: 1.7; }

.cart-toast { position: fixed; z-index: 80; right: 24px; top: 142px; max-width: 390px; padding: 17px 20px; display: flex; gap: 24px; align-items: center; background: var(--inverse-bg); color: var(--inverse-fg); box-shadow: 0 16px 38px rgba(0,0,0,.18); font-size: 12px; }
.cart-toast a { border-bottom: 1px solid currentColor; white-space: nowrap; }

.product-page { padding-top: 75px; padding-bottom: 130px; display: grid; grid-template-columns: minmax(0, 1.08fr) minmax(0, .92fr); gap: 9%; align-items: start; }
/* Matches the light shop tile — the detail page had the same moss frame,
   inner panel and photo background stacked three deep. */
.product-gallery { position: sticky; top: 150px; display: flex; flex-direction: column; gap: 12px; }
/* A plain fr track grows to fit its widest child, so a long thumbnail strip
   (ten shade photos) stretched the whole page past the phone screen. Both
   columns may shrink; the strip scrolls instead. */
.product-gallery, .product-details { min-width: 0; }
.product-details h1 { overflow-wrap: break-word; }
.product-gallery-panel { aspect-ratio: 1; display: grid; place-items: center; overflow: hidden;
  background: var(--white); border: 1px solid var(--line); }
/* contain here, cover in the grid: a square catalogue photo fills either way,
   but where they differ the grid wants an unbroken band and the detail page
   wants the whole product visible. Any letterbox is the panel's own colour. */
.product-gallery-panel img { width: 100%; height: 100%; object-fit: contain; cursor: zoom-in; }

.gallery-zoom { position: absolute; top: 16px; right: 16px; width: 38px; height: 38px; display: grid; place-items: center;
  border: 1px solid var(--line); border-radius: 50%; background: var(--white); color: var(--ink); cursor: pointer;
  transition: background .2s ease, color .2s ease; }
.gallery-zoom:hover { background: var(--clay-deep); color: var(--on-dark); border-color: var(--clay-deep); }

.product-gallery-thumbs { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; }
.product-gallery-thumbs::-webkit-scrollbar { display: none; }
.gallery-thumb { flex: 0 0 auto; width: 64px; height: 64px; padding: 0; overflow: hidden;
  border: 1px solid var(--line); background: var(--white); cursor: pointer; opacity: .6;
  transition: opacity .2s ease, border-color .2s ease; }
.gallery-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.gallery-thumb:hover { opacity: .9; }
.gallery-thumb.active { opacity: 1; border-color: var(--clay-deep); }

.gallery-lightbox { padding: 0; border: 0; background: transparent; }
.gallery-lightbox::backdrop { background: rgba(20,22,17,.92); }
/* The [open] attribute selector outranks the browser's own dialog:modal
   UA-stylesheet rule (which sets margin: auto to center a dialog at its
   natural size) — without it, that default fights a full-bleed layout. */
.gallery-lightbox[open] { position: fixed; inset: 0; margin: 0; width: 100vw; height: 100vh;
  max-width: 100vw; max-height: 100vh; display: grid; place-items: center; }
.gallery-lightbox img { max-width: min(88vw, 900px); max-height: 82vh; object-fit: contain; }
.gallery-lightbox-close { position: absolute; top: 22px; right: 24px; width: 42px; height: 42px; display: grid; place-items: center;
  border: 0; border-radius: 50%; background: rgba(255,255,255,.1); color: var(--on-dark); cursor: pointer; }
.gallery-lightbox-close:hover { background: rgba(255,255,255,.2); }
.gallery-lightbox-nav { position: absolute; top: 50%; transform: translateY(-50%); width: 48px; height: 48px;
  display: grid; place-items: center; border: 0; border-radius: 50%; background: rgba(255,255,255,.1);
  color: var(--on-dark); font-size: 26px; line-height: 1; cursor: pointer; }
.gallery-lightbox-nav:hover { background: rgba(255,255,255,.2); }
.gallery-lightbox-prev { left: 20px; }
.gallery-lightbox-next { right: 20px; }
.product-details { padding-top: 12px; }
.breadcrumbs { margin-bottom: 68px; display: flex; gap: 9px; color: var(--muted); font-size: 9px; letter-spacing: .12em; text-transform: uppercase; flex-wrap: wrap; }
.product-details .eyebrow { margin-bottom: 14px; }
.product-details h1 { margin-bottom: 17px; font-size: clamp(52px, 6vw, 78px); line-height: .96; }
.product-detail-price { margin-bottom: 28px; font-family: var(--font-serif); font-size: 28px; letter-spacing: 0; }
.product-detail-price .price-regular { margin-right: 8px; }
.product-sale-note { margin: -20px 0 28px; font-size: 9px; letter-spacing: .14em; text-transform: uppercase; color: var(--clay-deep); }
.product-sale-note[hidden] { display: none; }
.product-detail-short { margin-bottom: 18px; font-family: var(--font-serif); font-size: 25px; line-height: 1.3; color: var(--clay-deep); }
.product-description { margin: 34px 0 0; display: block; color: var(--muted); font-size: 14px; line-height: 1.75; }
.product-overview-intro { margin-bottom: 24px; display: grid; gap: 17px; }
.product-description p { margin: 0; }
.product-description strong { color: var(--ink); font-weight: 650; }
.product-details .product-overview-section { padding: 0; border-top: 1px solid var(--line); }
.product-details .product-overview-section:last-child { border-bottom: 0; }
.product-details .product-overview-section summary { padding: 19px 0; display: flex; align-items: center; justify-content: space-between; gap: 18px; color: var(--ink); font-size: 10px; font-weight: 400; letter-spacing: .13em; line-height: normal; text-transform: uppercase; }
.product-overview-section-body { padding: 0 0 28px; display: grid; gap: 14px; }
.product-overview-section ul { margin: 0; padding-left: 19px; display: grid; gap: 11px; }
.product-overview-section li { padding-left: 3px; }
.product-overview-section li::marker { color: var(--brass-deep); }
.product-overview-toggle { position: relative; width: 12px; height: 12px; flex: 0 0 12px; }
.product-overview-toggle::before, .product-overview-toggle::after { content: ""; position: absolute; left: 0; right: 0; top: 5px; height: 1px; background: var(--ink); }
.product-overview-toggle::after { transform: rotate(90deg); transition: transform .2s ease; }
.product-overview-section[open] .product-overview-toggle::after { transform: rotate(0); }
.product-overview-callout .product-overview-section-body { margin-bottom: 24px; padding: 22px 24px; border: 1px solid var(--line); background: var(--panel-stone); }
.product-overview-tip p { color: var(--clay-deep); font-family: var(--font-serif); font-size: 17px; font-style: italic; line-height: 1.55; }
.product-overview-caution .product-overview-section-body { border-left: 3px solid var(--brass-deep); }
.product-overview-points { padding: 0 0 26px; }
.variation-picker { margin: 26px 0 0; padding: 0; border: 0; }
.variation-picker legend { margin-bottom: 12px; font-size: 9px; letter-spacing: .13em; text-transform: uppercase; }
.variation-picker div { display: flex; flex-wrap: wrap; gap: 8px; }
.variation-picker button { padding: 11px 16px; border: 1px solid var(--line); background: transparent; font-size: 11px; cursor: pointer; }
.variation-picker button.active { border-color: var(--inverse-bg); background: var(--inverse-bg); color: var(--inverse-fg); }
.variation-picker button:disabled { color: var(--muted); text-decoration: line-through; cursor: not-allowed; }
.product-buy { margin: 28px 0 22px; display: grid; grid-template-columns: 120px 1fr; gap: 12px; }
.quantity-control { min-height: 50px; display: grid; grid-template-columns: repeat(3, 1fr); align-items: center; border: 1px solid var(--line); text-align: center; }
.quantity-control button { height: 100%; border: 0; background: transparent; cursor: pointer; }
.quantity-control span { font-size: 12px; }
.product-add { width: 100%; }
.added-message { grid-column: 1 / -1; margin: 4px 0 0; padding: 12px 14px; background: var(--panel-sage); font-size: 11px; }
.added-message a { border-bottom: 1px solid currentColor; }
.buy-reassurance { display: flex; justify-content: space-between; gap: 10px; margin-bottom: 24px; color: var(--muted); font-size: 13px; letter-spacing: .02em; flex-wrap: wrap; }
.buy-reassurance > :first-child { color: var(--ink); font-weight: 650; }
.product-details details { border-top: 1px solid var(--line); }
.product-details details:last-child { border-bottom: 1px solid var(--line); }
.product-details summary { padding: 19px 0; list-style: none; cursor: pointer; font-size: 10px; letter-spacing: .13em; text-transform: uppercase; }
.product-details summary::-webkit-details-marker { display: none; }
.product-details details p { padding-right: 20px; color: var(--muted); font-size: 12px; line-height: 1.7; }
.related-products { padding-bottom: 135px; }
.related-products h2 { margin-bottom: 45px; }
.related-products .product-grid { grid-template-columns: repeat(3, 1fr); }

/* ---------------------------------------------------------------------
   PRODUCT INGREDIENT REVIEW — the three controls live at the very top of
   the product information column and remain one horizontal row at all sizes.
   --------------------------------------------------------------------- */
.product-detail-tabs { margin-top: -38px; }
.insight-tab-list { display: flex; width: 100%; overflow-x: auto; border-bottom: 1px solid var(--line); scrollbar-width: none; }
.insight-tab-list::-webkit-scrollbar { display: none; }
.insight-tab-list button { min-height: 48px; padding: 0 16px; flex: 1 0 auto; border: 0; border-bottom: 2px solid transparent; background: transparent; color: var(--muted); cursor: pointer; white-space: nowrap; font-size: 8px; font-weight: 650; letter-spacing: .1em; text-transform: uppercase; transition: color .2s ease, border-color .2s ease; }
.insight-tab-list button:hover { color: var(--ink); }
.insight-tab-list button[aria-selected="true"] { color: var(--ink); border-bottom-color: var(--clay-deep); }
.insight-tab-panel { padding-top: 34px; }
.product-insight-heading { margin-bottom: 38px; }
.product-insight-heading .eyebrow { margin-bottom: 12px; }
.product-insight-heading h2 { margin-bottom: 14px; font-size: clamp(42px, 4.3vw, 58px); line-height: .98; }
.product-insight-heading > p:last-child { margin: 0; color: var(--muted); font-size: 13px; line-height: 1.65; }
.ingredient-label { margin-bottom: 11px; color: var(--clay-deep); font-size: 9px; font-weight: 700; letter-spacing: .15em; text-transform: uppercase; }

.formula-data-status { margin-bottom: 38px; padding: 18px 20px; display: grid; grid-template-columns: minmax(150px, .45fr) 1fr; gap: 24px; align-items: center; border: 1px solid var(--line); background: var(--panel-stone); }
.formula-data-status-caution { border-color: rgba(140,90,34,.35); background: rgba(198,164,92,.14); }
.formula-data-status .ingredient-label { margin-bottom: 5px; }
.formula-data-status strong { font-family: var(--font-serif); font-size: 18px; font-weight: 400; }
.formula-data-status > p { margin: 0; color: var(--muted); font-size: 11px; line-height: 1.55; }
.skin-fit { margin-bottom: 46px; }
.skin-fit-card { padding: 26px 28px; border: 1px solid var(--line); border-left: 3px solid var(--sage); background: var(--white); }
.skin-fit-summary { margin: 0 0 22px; color: var(--ink); font-size: 15px; line-height: 1.7; }
.skin-fit-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px; padding-top: 20px; border-top: 1px solid var(--line); }
.skin-fit-row p:last-child { margin: 0; color: var(--muted); font-size: 13px; line-height: 1.65; }
.ingredient-empty-state { padding: 35px; border: 1px solid var(--line); background: var(--panel-stone); }
.ingredient-empty-state h3 { max-width: 540px; margin: 0 0 14px; font-family: var(--font-serif); font-size: 34px; font-weight: 400; line-height: 1.05; }
.ingredient-empty-state > p:last-child { max-width: 610px; margin: 0; color: var(--muted); font-size: 13px; line-height: 1.7; }
.ingredient-section-heading { margin-bottom: 24px; }
.ingredient-section-heading .eyebrow { margin: 0 0 7px; }
.ingredient-section-heading h3 { margin: 0; font-family: var(--font-serif); font-size: 37px; font-weight: 400; letter-spacing: -.035em; }
.featured-ingredient-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.featured-ingredient { position: relative; min-height: 245px; padding: 24px 21px; border: 1px solid var(--line); background: var(--white); }
.featured-ingredient::before { content: ""; position: absolute; top: -1px; left: -1px; width: 36px; height: 3px; background: var(--sage); }
.featured-ingredient-context::before { background: var(--brass-deep); }
.featured-ingredient-functional::before { background: var(--on-dark-muted); }
.featured-ingredient h4 { margin: 0 0 8px; font-family: var(--font-serif); font-size: 24px; font-weight: 400; line-height: 1.05; overflow-wrap: anywhere; }
.featured-aka { margin-bottom: 18px; color: var(--clay); font-size: 10px; letter-spacing: .03em; }
.featured-ingredient > p:last-child { margin: 0; color: var(--muted); font-size: 12px; line-height: 1.65; }
.all-ingredients { margin-top: 58px; }
.ingredient-legend { display: flex; gap: 22px; margin: -8px 0 22px; color: var(--muted); font-size: 9px; letter-spacing: .07em; text-transform: uppercase; flex-wrap: wrap; }
.ingredient-legend span { display: inline-flex; align-items: center; gap: 7px; }
.ingredient-legend i, .ingredient-marker { width: 8px; height: 8px; display: inline-block; border-radius: 50%; background: var(--sage); }
.ingredient-legend .legend-functional, .ingredient-row-functional .ingredient-marker { background: var(--on-dark-muted); }
.ingredient-legend .legend-context, .ingredient-row-context .ingredient-marker { background: var(--brass-deep); }
.ingredient-list { max-height: min(620px, 65vh); overflow-y: auto; overscroll-behavior: contain; scrollbar-gutter: stable; border-block: 1px solid var(--line); }
.product-details .ingredient-row { border-top: 0; border-bottom: 1px solid var(--line); }
.product-details .ingredient-row summary { min-height: 72px; padding: 14px 6px; display: grid; grid-template-columns: 12px minmax(150px, 1fr) auto 18px; gap: 11px; align-items: center; list-style: none; cursor: pointer; font-size: inherit; letter-spacing: normal; text-transform: none; transition: background .2s ease; }
.ingredient-row summary:hover { background: rgba(228,234,222,.45); }
.ingredient-row summary::-webkit-details-marker { display: none; }
.ingredient-name { display: grid; gap: 4px; }
.ingredient-name strong { font-family: var(--font-serif); font-size: 17px; font-weight: 400; overflow-wrap: anywhere; }
.ingredient-name small { color: var(--clay); font-size: 9px; letter-spacing: .04em; }
.ingredient-role { color: var(--muted); font-size: 8px; letter-spacing: .06em; text-align: right; text-transform: uppercase; }
.ingredient-toggle { position: relative; width: 18px; height: 18px; }
.ingredient-toggle::before, .ingredient-toggle::after { content: ""; position: absolute; left: 3px; right: 3px; top: 8px; height: 1px; background: var(--ink); }
.ingredient-toggle::after { transform: rotate(90deg); transition: transform .2s ease; }
.ingredient-row[open] .ingredient-toggle::after { transform: rotate(0); }
.ingredient-row[open] > summary { background: var(--panel-stone); }
.ingredient-explanation { margin: 0 0 16px; padding: 24px 22px; display: grid; grid-template-columns: 1fr; gap: 22px; background: var(--white); border: 1px solid rgba(44,52,36,.1); }
.product-details .ingredient-explanation p { padding-right: 0; }
.ingredient-explanation > div p:last-child { margin: 0; color: var(--muted); font-family: var(--font-serif); font-size: 15px; line-height: 1.55; }
.ingredient-evidence { margin: 0; padding-top: 20px; border-top: 1px solid var(--line); color: var(--muted); font-size: 10px; letter-spacing: .03em; }
.ingredient-evidence strong { color: var(--ink); font-weight: 600; }
.ingredient-explanation .text-link { width: max-content; font-size: 9px; }
.ingredient-source-note { margin-top: 35px; padding-top: 24px; border-top: 1px solid var(--line); }
.ingredient-source-note p { max-width: 700px; margin: 0; color: var(--muted); font-size: 10px; line-height: 1.65; }
.ingredient-source-note .text-link { margin-top: 18px; font-size: 9px; }

.cart-page { padding-top: 80px; padding-bottom: 135px; }
.cart-heading { margin-bottom: 60px; }
.cart-heading h1 { margin: 0; font-size: clamp(58px, 7vw, 90px); }
.cart-layout { display: grid; grid-template-columns: 1.28fr .72fr; gap: 8%; align-items: start; }
.cart-row { padding: 24px 0; display: grid; grid-template-columns: 145px 1fr auto; gap: 25px; border-top: 1px solid var(--line); }
.cart-row:last-of-type { border-bottom: 1px solid var(--line); }
.cart-image { height: 160px; display: grid; place-items: center; background: var(--panel-product); }
.cart-image img { width: 100%; height: 100%; padding: 9%; object-fit: contain; mix-blend-mode: multiply; }
.cart-item-info h2 { margin: 0 0 8px; font-size: 23px; font-weight: 400; }
.cart-item-info > p:not(.product-category) { color: var(--muted); font-size: 11px; }
.cart-item-info .quantity-control { width: 105px; min-height: 36px; margin-top: 17px; }
.cart-item-end { display: flex; flex-direction: column; align-items: flex-end; justify-content: space-between; gap: 12px; }
.cart-item-end strong { font-size: 13px; font-weight: 500; }
.cart-item-end button { padding: 0 0 3px; border: 0; border-bottom: 1px solid currentColor; background: transparent; color: var(--muted); font-size: 9px; text-transform: uppercase; cursor: pointer; }
.continue-shopping { margin-top: 28px; }
.cart-summary { padding: 34px; position: sticky; top: 145px; background: var(--panel-stone); }
.cart-summary > h2 { margin-bottom: 30px; font-size: 32px; }
.fulfillment-options { margin: 0; padding: 0 0 24px; border: 0; border-bottom: 1px solid var(--line); }
.fulfillment-options legend { margin-bottom: 13px; font-size: 9px; letter-spacing: .13em; text-transform: uppercase; }
.fulfillment-options label { padding: 15px 13px; display: grid; grid-template-columns: auto 1fr auto; gap: 12px; align-items: center; border: 1px solid transparent; cursor: pointer; }
.fulfillment-options label.selected { border-color: var(--ink); background: rgba(250,247,239,.62); }
.fulfillment-options input { accent-color: var(--ink); }
.fulfillment-options label > span { font-size: 11px; }
.fulfillment-options strong, .fulfillment-options small { display: block; }
.fulfillment-options small { margin-top: 3px; color: var(--muted); font-size: 9px; }
.shipping-progress { padding: 20px 0 8px; }
.shipping-progress > div { height: 6px; border-radius: 3px; overflow: hidden; background: rgba(44,52,36,.15); }
.shipping-progress > div span { height: 100%; display: block; background: linear-gradient(90deg, var(--brass-deep), var(--brass), var(--brass-hi)); transition: width .3s ease; }
.shipping-progress p { margin: 10px 0 0; color: var(--ink); font-size: 14px; font-weight: 600; line-height: 1.4; }
.summary-lines { padding: 22px 0; }
.summary-lines p { display: flex; justify-content: space-between; gap: 16px; font-size: 11px; }
.summary-lines .summary-total { margin-top: 18px; padding-top: 19px; border-top: 1px solid var(--line); font-family: var(--font-serif); font-size: 20px; }
.summary-lines small { color: var(--muted); font-size: 9px; }
.checkout-button { width: 100%; }
.checkout-button:disabled { cursor: wait; opacity: .65; }
.checkout-error { margin-top: 14px; padding: 14px; border: 1px solid #8a3a22; background: #f4e3da; color: #6b2c17; font-size: 10px; line-height: 1.5; }
.checkout-error p { margin: 5px 0 0; }
.secure-note { margin-top: 18px; display: flex; gap: 12px; align-items: flex-start; color: var(--muted); }
.secure-note p { margin: 0; font-size: 9px; line-height: 1.5; }
.cart-page .empty-cart { min-height: 0; padding-top: 0; padding-bottom: 20px; }
.empty-cart h2 { margin-bottom: 14px; font-size: clamp(34px, 4vw, 52px); }
.empty-cart, .success-page { min-height: 660px; padding-top: 100px; padding-bottom: 120px; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; }
.empty-cart h1, .success-page h1 { margin-bottom: 22px; }
.empty-cart > p:not(.eyebrow), .success-page > p:not(.eyebrow) { max-width: 580px; margin-bottom: 30px; color: var(--muted); font-size: 16px; line-height: 1.7; }
.success-mark { width: 70px; height: 70px; margin-bottom: 30px; display: grid; place-items: center; border-radius: 50%; background: var(--panel-sage); font-size: 25px; }

.content-page { padding-top: 90px; padding-bottom: 130px; }
.content-hero { max-width: 900px; margin-bottom: 80px; }
.content-hero h1 { margin-bottom: 26px; }
.content-hero > p { max-width: 620px; font-size: 18px; line-height: 1.75; color: var(--muted); }
.content-split { display: grid; grid-template-columns: 1.15fr .85fr; gap: 10%; align-items: start; padding-block: 70px; border-top: 1px solid var(--line); }
.content-split h2 { font-size: clamp(38px, 4.4vw, 58px); line-height: 1.04; margin: 0; }
.content-split p { font-size: 15px; line-height: 1.8; color: var(--muted); }
.numbered-list { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--line); }
.numbered-list li { padding: 34px 0; display: grid; grid-template-columns: 70px 1fr; gap: 24px; border-bottom: 1px solid var(--line); }
.numbered-list li > span { font-family: var(--font-serif); font-size: 13px; color: var(--clay); }
.numbered-list h3 { margin: 0 0 10px; font-family: var(--font-serif); font-size: 26px; font-weight: 400; }
.numbered-list p { margin: 0; max-width: 620px; color: var(--muted); font-size: 14px; line-height: 1.7; }
.gallery-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.gallery-grid figure { margin: 0; }
.gallery-grid img { width: 100%; aspect-ratio: .8; object-fit: cover; background: var(--panel-product); }
.gallery-grid figcaption { margin-top: 10px; font-size: 10px; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
.gallery-empty { padding: 90px 40px; text-align: center; border: 1px solid var(--line); background: var(--cream); }
.gallery-empty h2 { margin-bottom: 14px; font-size: 40px; }
.gallery-empty p { max-width: 500px; margin: 0 auto 26px; color: var(--muted); line-height: 1.7; }

.legal-page { max-width: 850px; padding-top: 100px; padding-bottom: 130px; }
.legal-page h1 { margin-bottom: 12px; font-size: clamp(56px, 7vw, 85px); }
.legal-updated { margin-bottom: 60px; color: var(--muted); font-size: 11px; }
.legal-page section { padding: 30px 0; border-top: 1px solid var(--line); }
.legal-page section h2 { font-size: 30px; }
.legal-page section p { color: var(--muted); font-size: 14px; line-height: 1.8; }
.legal-page section a { color: var(--clay-deep); border-bottom: 1px solid currentColor; }

.notice-banner { padding: 18px 22px; margin-bottom: 40px; border: 1px solid var(--line); background: var(--cream); color: var(--muted); font-size: 12px; line-height: 1.6; }
.notice-banner strong { color: var(--ink); }

/* ---------------------------------------------------------------------
   MOTION — depth vocabulary. All CSS, no library, no added weight.
   Every effect rests in its finished state and only enhances on
   interaction or scroll, so nothing is hidden if it never runs.
   --------------------------------------------------------------------- */

/* Polish pass (Dec 2026): the brass sweep on buttons, the 3D card tilt
   and the light shaft were removed. Next to real skincare brands they
   read as effects for their own sake. */
.product-card { box-shadow: none; transition: box-shadow .3s ease; }

/* The gallery stays sticky (see .product-gallery above). A plain
   position: relative here kept its top: 150px and pushed the photo
   150px down on laptops. */
.product-gallery-panel { position: relative; z-index: 1; }

/* 4. The image well sits flush in a light tile — the inset highlight and
      drop shadow only existed to lift it off moss. */

/* 6. Scroll-driven reveal. Native timeline, so no observer and no JS.
      Guarded by @supports and reduced-motion; the resting state is the
      finished state, so unsupported browsers simply see the layout. */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .approach, .services-block, .shop-preview, .reviews, .visit,
    .content-split, .related-products, .product-help, .numbered-list li {
      animation: rise-in linear both;
      animation-timeline: view();
      animation-range: entry 4% cover 20%;
    }
    @keyframes rise-in {
      from { opacity: .5; transform: translateY(20px); }
      to { opacity: 1; transform: none; }
    }
  }
}

/* Motion is a courtesy, not the content. */
@media (prefers-reduced-motion: reduce) {
  .marquee div { animation: none; }
  .product-card, .product-gallery::before,
  .image-panel img, .product-image-wrap img,
  .hero-layers {
    transition: none !important; transform: none !important;
  }
}

@media (max-width: 980px) {
  .site-header { padding-inline: 24px; grid-template-columns: 1fr auto; backdrop-filter: none; }
  .menu-button { grid-column: 2; display: flex; width: 38px; height: 38px; flex-direction: column; gap: 7px; align-items: center; justify-content: center; border: 0; background: transparent; cursor: pointer; }
  .menu-button span { width: 22px; height: 1px; background: var(--ink); }
  .site-header nav {
    /* Hangs off the bottom of the sticky header, so it moves with the header
       when the page scrolls behind an open menu. As position: fixed it was
       pinned to wherever the header was when tapped: scroll up and the header
       slid over the first link; scroll down and a gap opened above the menu.
       cart.js keeps max-height in step with the header's position. */
    position: absolute; inset: 100% 0 auto; z-index: 41;
    grid-column: auto; width: 100%; max-height: calc(100dvh - 74px); overscroll-behavior: contain;
    padding: 20px 24px 34px; display: none; overflow-y: auto;
    /* flex-start, not the desktop row's flex-end: in a column that is taller
       than the space below the header, flex-end pushes the first links out
       of the top of the box, where scrolling can't reach them. That hid
       About on phones whenever the sale banner took up the space. */
    flex-direction: column; justify-content: flex-start; align-items: stretch; gap: 0;
    background: var(--paper); border-block: 1px solid var(--line);
    box-shadow: 0 24px 50px rgba(27,33,24,.14);
  }
  .site-header nav.nav-open { display: flex; }
  .site-header nav a { width: 100%; padding: 15px 0; border-bottom: 1px solid var(--line); }
  .site-header nav .cart-link { justify-content: space-between; }
  .hero { min-height: auto; grid-template-columns: 1fr; padding-top: 85px; }
  .hero-visual { min-height: 560px; margin-top: 20px; }
  .hero-subject { height: 520px; }
  .hero-result { width: 116px; }
  .approach, .split-heading, .visit-card, .footer-main, .content-split { grid-template-columns: 1fr; gap: 55px; }
  .service-row { grid-template-columns: 45px 1fr 35px; padding-block: 32px; }
  .service-row p, .service-note { grid-column: 2 / 3; }
  .service-arrow { grid-column: 3; grid-row: 1; }
  .product-grid { grid-template-columns: repeat(2, 1fr); row-gap: 50px; }
  .footer-links { padding-top: 0; }
  .shop-hero > div, .product-help, .product-page, .cart-layout { grid-template-columns: 1fr; }
  .product-page { grid-template-columns: minmax(0, 1fr); }
  .product-gallery, .cart-summary { position: relative; top: auto; }
  .product-gallery-panel { aspect-ratio: 1; }
  .cart-summary { margin-top: 20px; }
  .gallery-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 640px) {
  .section-shell { width: min(100% - 30px, 1240px); }
  .announcement { min-height: 42px; padding: 9px 12px; font-size: 13.5px; }
  .announcement-detail { display: none; }
  .site-header { height: 74px; }
  .brand { width: 112px; }
  .promo { height: 34px; }
  .promo-link { font-size: 10px; letter-spacing: .12em; }
  .promo-run em { font-size: 13px; }
  .promo-icon { margin-inline: 16px; }
  .promo-track { animation-duration: 60s; }
  .promo-pause { width: 34px; }
  .promo-static-until { display: none; }
  .hero { padding-top: 58px; padding-bottom: 60px; }
  h1 { font-size: 58px; }
  .hero-lede { font-size: 16px; }
  .hero-visual { min-height: 430px; }
  .hero-stage { perspective: 700px; }
  .hero-subject { height: 380px; }
  .hero-result { width: 80px; padding: 5px 5px 4px; }
  .hero-result-label { left: 5px; padding: 3px 5px; font-size: 6px; }
  .hero-result-label-after { top: -8px; }
  .hero-result-label-before { bottom: -8px; }
  .hero-handwritten { display: none; }
  .hero-plinth { display: none; }
  .hero-card-tall { width: 74%; height: 380px; right: 5px; }
  .hero-card-small { width: 145px; height: 190px; }
  .hero-orbit-one { width: 370px; height: 370px; }
  .hero-orbit-two { display: none; }
  .hero-handwritten { width: 145px; font-size: 15px; }
  .marquee div { font-size: 14px; }
  .approach, .services-block, .shop-preview, .reviews { padding-top: 90px; padding-bottom: 90px; }
  .section-heading { margin-bottom: 42px; }
  .approach h2, .section-heading h2, .visit h2 { font-size: 43px; }
  .service-row { grid-template-columns: 34px 1fr 25px; gap: 14px; }
  .service-row h3 { font-size: 25px; }
  .product-grid { gap: 12px; row-gap: 35px; }
  .product-info { display: block; }
  .product-info h3 { font-size: 16px; }
  .product-price { margin-top: 7px; }
  .product-price .price-regular { display: inline; margin-right: 6px; }
  .product-quick { display: none; }
  .results-callout { padding: 95px 0; }
  .review-grid { grid-template-columns: 1fr; }
  .review-grid blockquote, .review-grid blockquote + blockquote { min-height: auto; padding: 35px 0; border-right: 0; border-bottom: 1px solid var(--line); }
  .visit { padding-bottom: 80px; }
  .visit-card { padding: 42px 28px; }
  .footer-main { padding-top: 75px; padding-bottom: 70px; }
  .footer-bottom { flex-direction: column; align-items: flex-start; gap: 12px; padding-block: 18px; }
  .footer-links { grid-template-columns: 1fr 1fr; row-gap: 45px; }
  .shop-page { padding-bottom: 80px; }
  .shop-hero { padding-top: 65px; padding-bottom: 50px; }
  .shop-hero h1 { font-size: 67px; }
  .shop-controls { align-items: stretch; flex-direction: column; }
  .shop-search { min-width: 0; }
  .shop-product-grid { row-gap: 42px; }
  .product-help { margin-top: 85px; padding: 45px 28px; }
  .product-page { padding-top: 35px; padding-bottom: 85px; gap: 45px; }
  .product-gallery-panel { aspect-ratio: 1; }
  .breadcrumbs { margin-bottom: 38px; }
  .product-details h1 { font-size: 52px; }
  .product-buy { grid-template-columns: 100px 1fr; }
  .related-products { padding-bottom: 90px; }
  .related-products .product-grid { grid-template-columns: repeat(2, 1fr); }
  .cart-page { padding-top: 55px; padding-bottom: 90px; }
  .cart-row { grid-template-columns: 95px 1fr; gap: 15px; }
  .cart-image { height: 115px; }
  .cart-item-end { grid-column: 2; flex-direction: row; align-items: center; }
  .cart-summary { padding: 25px 20px; }
  .cart-toast { top: auto; right: 15px; bottom: 15px; left: 15px; }
  .content-page { padding-top: 60px; padding-bottom: 90px; }
  .content-hero { margin-bottom: 50px; }
  .numbered-list li { grid-template-columns: 40px 1fr; gap: 12px; }
  .gallery-grid { grid-template-columns: 1fr; }
}

@media (max-width: 760px) {
  .product-details .breadcrumbs { margin-bottom: 24px; }
  .product-detail-tabs { margin-top: 0; }
  .insight-tab-list { width: calc(100% + 30px); margin-left: -15px; padding-inline: 6px; }
  .insight-tab-list button { min-height: 46px; padding-inline: 12px; font-size: 7px; letter-spacing: .075em; }
  .insight-tab-panel { padding-top: 30px; }
  .product-insight-heading { margin-bottom: 32px; }
  .product-insight-heading h2 { font-size: 44px; }
  .formula-data-status { grid-template-columns: 1fr; gap: 10px; }
  .ingredient-empty-state { padding: 28px 22px; }
  .featured-ingredient-grid { grid-template-columns: 1fr; }
  .skin-fit-card { padding: 20px; }
  .skin-fit-row { grid-template-columns: 1fr; gap: 16px; }
  .featured-ingredient { min-height: 0; }
  .ingredient-list { max-height: min(520px, 60vh); }
  .product-details .ingredient-row summary { grid-template-columns: 12px 1fr 18px; gap: 10px; }
  .ingredient-role { grid-column: 2; text-align: left; }
  .ingredient-toggle { grid-column: 3; grid-row: 1 / span 2; }
  .ingredient-explanation { padding-inline: 18px; }
}

/* ---------------------------------------------------------- ingredient checker */
.checker-page { --clog: #a2482a; --helper: #5d6b4a; padding-bottom: 90px; }
.checker-hero { padding-top: 90px; padding-bottom: 60px; display: grid; grid-template-columns: 1fr .72fr; gap: 10%; align-items: end; border-bottom: 1px solid var(--line); }
.checker-hero h1 { margin: 0; font-size: clamp(52px, 7vw, 100px); line-height: 1.02; overflow-wrap: anywhere; }
.checker-hero > p { max-width: 500px; margin: 0 0 13px; color: var(--muted); font-size: 16px; line-height: 1.75; }
.checker-input { padding-top: 46px; }
.checker-tabs { display: flex; flex-wrap: wrap; border-bottom: 1px solid var(--line); }
.checker-tabs a { min-height: 48px; padding: 0 22px; display: inline-flex; align-items: center; border-bottom: 2px solid transparent; color: var(--muted); font-size: 11px; font-weight: 650; letter-spacing: .1em; text-transform: uppercase; }
.checker-tabs a.active { border-bottom-color: var(--ink); color: var(--ink); }
.checker-form { max-width: 880px; padding-top: 30px; display: grid; gap: 14px; }
.checker-label { display: block; margin-bottom: 8px; color: var(--clay-deep); font-size: 10px; font-weight: 650; letter-spacing: .2em; text-transform: uppercase; }
.checker-form textarea, .checker-form input[type="search"], .checker-page select { width: 100%; box-sizing: border-box; border: 1px solid rgba(44, 52, 36, .35); background: var(--white); color: var(--ink); font: inherit; font-size: 15px; }
.checker-form textarea { padding: 18px 20px; line-height: 1.6; resize: vertical; }
.checker-form input[type="search"], .checker-page select { min-height: 52px; padding: 0 14px; }
.checker-row { display: flex; flex-wrap: wrap; gap: 14px; align-items: end; }
.checker-row > :first-child { flex: 1 1 260px; }
.checker-type { min-width: 0; }
.checker-actions { display: flex; flex-wrap: wrap; gap: 10px; }
.checker-actions .button { min-width: 120px; }
.checker-hint { margin: 0; color: var(--muted); font-size: 13px; line-height: 1.6; }
.checker-hint a { text-decoration: underline; }
.checker-results { padding-top: 56px; }
.checker-section { padding-top: 56px; }
.checker-results > .checker-section:first-child { padding-top: 0; }
.checker-section h2 { margin: 0 0 22px; font-size: clamp(30px, 3.4vw, 40px); }
.checker-section .eyebrow { margin-bottom: 10px; }
.checker-checking { margin: 0 0 14px; color: var(--muted); font-size: 14px; }
.checker-verdict { padding: 36px 40px; display: grid; grid-template-columns: 1.2fr 1fr; gap: 28px 48px; align-items: center; background: var(--white); border: 1px solid var(--line); }
.checker-verdict h2 { margin: 0 0 12px; font-size: clamp(30px, 3.6vw, 42px); line-height: 1.1; }
.checker-verdict p:not(.checker-verdict-eyebrow) { margin: 0; color: var(--muted); font-size: 15px; line-height: 1.7; }
.checker-verdict-eyebrow { margin: 0 0 12px; color: var(--clay-deep); font-size: 10px; font-weight: 650; letter-spacing: .2em; text-transform: uppercase; }
.checker-verdict-clog { border-top: 3px solid var(--clog); }
.checker-verdict-clog .checker-verdict-eyebrow { color: var(--clog); }
.checker-verdict-safe { border-top: 3px solid var(--helper); }
.checker-counts { margin: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.checker-counts > div { padding: 16px; display: flex; flex-direction: column-reverse; gap: 4px; background: var(--paper); }
.checker-counts dt { color: var(--muted); font-size: 12px; }
.checker-counts dd { margin: 0; font-family: var(--font-serif); font-size: 30px; line-height: 1; }
.checker-count-clog dd { color: var(--clog); }
.checker-count-note dd { color: var(--brass-deep); }
.checker-explainers { padding-top: 30px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 28px; }
.checker-explainers p:not(.ingredient-label) { margin: 0; color: var(--muted); font-size: 14px; line-height: 1.7; }
.checker-groups { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
.checker-group { padding: 22px; background: var(--white); border-top: 3px solid var(--on-dark-muted); }
.checker-group p:last-child { margin: 0; font-family: var(--font-serif); font-size: 17px; line-height: 1.6; }
.checker-group-label { margin: 0 0 12px; color: var(--muted); font-size: 11px; font-weight: 650; letter-spacing: .1em; text-transform: uppercase; }
.checker-group-clog { border-top-color: var(--clog); }
.checker-group-clog .checker-group-label { color: var(--clog); }
.checker-group-note { border-top-color: var(--brass-deep); }
.checker-group-note .checker-group-label { color: var(--clay); }
.checker-group-help { border-top-color: var(--helper); }
.checker-list { border-top: 1px solid var(--line); }
.checker-ingredient { border-bottom: 1px solid var(--line); }
.checker-ingredient summary { min-height: 64px; padding: 12px 6px; display: grid; grid-template-columns: 10px minmax(0, 1fr) auto auto; gap: 8px 16px; align-items: center; list-style: none; cursor: pointer; }
.checker-ingredient summary::-webkit-details-marker { display: none; }
.checker-ingredient summary:hover, .checker-ingredient[open] > summary { background: var(--panel-stone); }
.checker-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--on-dark-muted); }
.checker-ingredient-name { font-family: var(--font-serif); font-size: 18px; overflow-wrap: anywhere; }
.checker-ingredient-role { color: var(--muted); font-size: 10px; letter-spacing: .08em; text-align: right; text-transform: uppercase; }
.checker-tag { padding: 5px 10px; display: inline-block; border: 1px solid var(--on-dark-muted); color: var(--muted); font-size: 10px; font-weight: 650; letter-spacing: .08em; text-transform: uppercase; white-space: nowrap; }
.checker-ingredient-clog .checker-dot { background: var(--clog); }
.checker-ingredient-clog .checker-tag, .checker-tag-clog { border-color: var(--clog); color: var(--clog); }
.checker-ingredient-note .checker-dot { background: var(--brass-deep); }
.checker-ingredient-note .checker-tag, .checker-tag-note { border-color: var(--brass-deep); color: var(--clay); }
.checker-ingredient-help .checker-dot { background: var(--helper); }
.checker-ingredient-help .checker-tag, .checker-tag-help { border-color: var(--helper); }
.checker-explanation { padding: 8px 6px 28px 32px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px 32px; background: var(--panel-stone); }
.checker-explanation .ingredient-label { margin-top: 16px; }
.checker-explanation p:not(.ingredient-label):not(.ingredient-evidence) { margin: 0; color: var(--muted); font-size: 14px; line-height: 1.7; }
.checker-explanation .ingredient-evidence { margin-top: 14px; padding-top: 12px; }
.checker-explanation .text-link { margin-top: 14px; font-size: 10px; }
.checker-section-head p:not(.eyebrow) { max-width: 640px; margin: -8px 0 24px; color: var(--muted); font-size: 14px; line-height: 1.7; }
.checker-alt-grid { margin-bottom: 18px; }
.checker-alt { display: flex; flex-direction: column; gap: 12px; }
.checker-alt-why { padding: 12px 14px; background: var(--white); font-size: 12px; line-height: 1.5; color: var(--muted); }
.checker-alt-why p { margin: 0; }
.checker-alt-why strong { color: var(--ink); }
.checker-alt-better { margin-top: 4px !important; font-weight: 650; }
.checker-type-prompt { max-width: 640px; }
.checker-matches { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--line); }
.checker-matches li { border-bottom: 1px solid var(--line); }
.checker-matches a { min-height: 56px; display: flex; align-items: center; font-family: var(--font-serif); font-size: 18px; }
.checker-disclaimer { margin-top: 64px; padding-top: 24px; border-top: 1px solid var(--line); color: var(--muted); font-size: 12px; line-height: 1.7; }
.checker-disclaimer a { text-decoration: underline; }
.ingredient-page .breadcrumbs { margin: 28px auto 0; }
.ingredient-hero { padding-top: 48px; grid-template-columns: 1fr; }
.ingredient-badges { margin-top: 22px; display: flex; flex-wrap: wrap; gap: 10px; }
.ingredient-facts { padding-top: 48px; }
.ingredient-checks { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.ingredient-checks > div { background: var(--white); }
.ingredient-checks dd { font-size: 22px; }
.checker-section .checker-hint + .text-link { margin-top: 16px; }
.checker-back { padding-top: 56px; }
@media (max-width: 900px) {
  .checker-hero, .checker-verdict { grid-template-columns: 1fr; }
  .checker-explainers, .checker-explanation { grid-template-columns: 1fr; }
  .checker-verdict { padding: 26px 22px; }
}
@media (max-width: 640px) {
  .checker-hero { padding-top: 56px; padding-bottom: 40px; }
  .checker-hero h1 { font-size: 46px; }
  .checker-tabs a { flex: 1 1 0; justify-content: center; padding: 0 8px; font-size: 10px; text-align: center; }
  .checker-actions { width: 100%; }
  .checker-actions .button { flex: 1 1 0; }
  .checker-ingredient summary { grid-template-columns: 10px minmax(0, 1fr) auto; }
  .checker-ingredient-role { display: none; }
  .checker-explanation { padding-left: 22px; }
  .checker-counts > div { padding: 12px; }
  .checker-counts dd { font-size: 24px; }
  .ingredient-checks { grid-template-columns: 1fr; }
}

.checker-combo { position: relative; flex: 1 1 260px; min-width: 0; }
.checker-suggest { position: absolute; z-index: 30; top: 100%; left: 0; right: 0; max-height: min(520px, 70vh); overflow-y: auto; border: 1px solid var(--ink); border-top: 0; background: var(--white); box-shadow: 0 18px 40px rgba(27, 33, 24, .14); }
.checker-suggest-count { margin: 0; padding: 12px 16px 8px; color: var(--muted); font-size: 10px; font-weight: 650; letter-spacing: .15em; text-transform: uppercase; }
.checker-suggest-row { min-height: 72px; padding: 10px 16px; display: flex; align-items: center; gap: 16px; border-top: 1px solid rgba(44, 52, 36, .12); }
.checker-suggest-row:hover, .checker-suggest-row[aria-selected="true"] { background: var(--panel-stone); }
.checker-suggest-row img, .checker-suggest-noimg { flex: 0 0 52px; width: 52px; height: 60px; object-fit: cover; background: var(--panel-product); mix-blend-mode: multiply; }
.checker-suggest-text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.checker-suggest-name { font-family: var(--font-serif); font-size: 17px; overflow-wrap: anywhere; }
.checker-suggest-meta { color: var(--muted); font-size: 12px; }
.checker-suggest-foot { margin: 0; padding: 12px 16px; border-top: 1px solid rgba(44, 52, 36, .12); color: var(--muted); font-size: 12px; }
.checker-suggest-foot a { text-decoration: underline; }
.checker-picked-bar { margin-bottom: 28px; padding-bottom: 16px; display: flex; flex-wrap: wrap; gap: 12px 24px; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--line); }
.checker-picked-bar p { margin: 0; color: var(--clay-deep); font-size: 10px; font-weight: 650; letter-spacing: .2em; text-transform: uppercase; }
.checker-picked { display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: 48px; align-items: stretch; }
.checker-picked-product { display: flex; flex-direction: column; gap: 6px; }
.checker-picked-product img, .checker-picked-product .product-image-fallback { width: 100%; height: 350px; margin-bottom: 10px; object-fit: contain; background: var(--panel-product); mix-blend-mode: multiply; }
.checker-picked-kind { color: var(--muted); font-size: 10px; letter-spacing: .12em; text-transform: uppercase; }
.checker-picked-name { font-family: var(--font-serif); font-size: 22px; line-height: 1.25; }
.checker-picked-price { margin-bottom: 10px; font-size: 14px; }
.checker-picked-product .text-link { width: max-content; }
.checker-picked-result { min-width: 0; }
.checker-picked-result .checker-verdict { grid-template-columns: 1fr; }
@media (max-width: 900px) {
  .checker-picked { grid-template-columns: 1fr; gap: 28px; }
  .checker-picked-product { display: grid; grid-template-columns: 110px minmax(0, 1fr); column-gap: 18px; row-gap: 4px; align-items: start; }
  .checker-picked-product img, .checker-picked-product .product-image-fallback { grid-row: 1 / span 4; height: 130px; margin: 0; }
}

/* ------------------------------------------------ Black Friday 2026
   The homepage takeover (src/pages/black-friday.js), shown by date with the
   "black-edition" theme (src/themes.js). Phone first. Offer cards are ivory
   with black type on purpose: the loudest thing on a black page. */
.bf-bar { background: var(--band); border-bottom: 1px solid var(--line); text-align: center; font-size: 11px; letter-spacing: .14em; text-transform: uppercase; }
.bf-bar a { display: block; padding: 11px 16px; color: var(--brass); }
.bf-bar strong { font-weight: 700; color: var(--on-band); }
@media (max-width: 560px) { .bf-bar-more { display: none; } }

.bf-home { padding-bottom: 30px; }
.bf-hero { padding: 34px 0 10px; text-align: center; background: radial-gradient(80% 60% at 50% 0%, rgba(216,195,155,.13), transparent 72%); }
.bf-hero .eyebrow { margin-bottom: 14px; }
.bf-hero h1 { margin: 0 0 12px; font-size: clamp(56px, 10vw, 112px); line-height: .95; }
.bf-sub { max-width: 540px; margin: 0 auto; color: var(--muted); font-size: 16px; line-height: 1.5; }
.bf-sub strong { color: var(--ink); font-weight: 650; }

/* Before and after on the package: drag the line. */
.bf-compare { margin: 22px 0 26px; }
.bf-compare-frame { --pos: 50%; position: relative; overflow: hidden; background: var(--cream); cursor: ew-resize; touch-action: pan-y; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; }
.bf-compare-frame:has(.bf-compare-range:focus-visible) { outline: 2px solid var(--brass); outline-offset: 3px; }
.bf-compare-frame img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; pointer-events: none; }
.bf-compare-frame img.bf-compare-stacked { inset: auto 0; height: 200%; object-fit: fill; }
img.bf-compare-stacked.bf-compare-after { top: 0; }
img.bf-compare-stacked.bf-compare-before { bottom: 0; }
.bf-compare-top { position: absolute; inset: 0; clip-path: inset(0 0 0 var(--pos)); }
.bf-compare-line { position: absolute; top: 0; bottom: 0; left: var(--pos); width: 1px; margin-left: -.5px; background: #f3eee5; box-shadow: 0 0 12px rgba(0,0,0,.35); pointer-events: none; }
.bf-compare-knob { position: absolute; top: 50%; left: 50%; display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; background: #f3eee5; color: #0c0c0b; box-shadow: 0 8px 24px rgba(0,0,0,.4); transform: translate(-50%, -50%); transition: transform .2s ease; }
.bf-compare-frame.is-dragging .bf-compare-knob { transform: translate(-50%, -50%) scale(1.08); }
.bf-compare-tag { position: absolute; bottom: 12px; padding: 6px 10px; background: rgba(12, 12, 11, .62); color: #f3eee5; font-size: 10px; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); pointer-events: none; }
.bf-compare-tag-before { left: 12px; }
.bf-compare-tag-after { right: 12px; }
.bf-compare-range { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; pointer-events: none; }
.bf-compare figcaption { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin-top: 10px; color: var(--muted); font-size: 12.5px; line-height: 1.45; }
.bf-compare figcaption span { flex: 0 0 auto; color: var(--brass); font-size: 10.5px; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; }

/* Two cards fanned out with a round seal: the gift cards in the hero. */
.bf-stack { position: relative; width: min(290px, 78vw); aspect-ratio: 1.75; margin: 28px auto 34px; }
.bf-card-art { position: absolute; inset: 0; padding: 16px 18px; border-radius: 14px; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 24px 50px rgba(0,0,0,.55); }
.bf-card-back { background: linear-gradient(135deg, #2a2823, #151411); border: 1px solid rgba(216,195,155,.35); color: #d8c39b; transform: rotate(-7deg) translate(-18px, 6px); }
.bf-card-back .bf-card-logo { filter: invert(84%) sepia(18%) saturate(520%) hue-rotate(2deg) brightness(95%); }
.bf-card-front { background: linear-gradient(135deg, #fbf7ef, #e9e1d1); color: #0c0c0b; transform: rotate(4deg) translate(14px, -2px); }
.bf-card-logo { width: 88px; height: auto; }
.bf-card-row { display: flex; justify-content: space-between; align-items: flex-end; gap: 10px; }
.bf-card-art small { font-size: 9px; letter-spacing: .22em; text-transform: uppercase; }
.bf-card-row b { font-family: var(--font-serif); font-weight: 400; font-size: 30px; letter-spacing: -.02em; line-height: 1; }
.bf-card-top { align-items: center; }
.bf-seal { position: absolute; z-index: 2; top: -14px; right: -8px; width: 70px; height: 70px; border-radius: 50%; display: grid; place-items: center; text-align: center; background: #0c0c0b; color: #f3eee5; border: 1px solid #d8c39b; transform: rotate(8deg); font-size: 10px; letter-spacing: .12em; text-transform: uppercase; line-height: 1.1; }
.bf-seal b { display: block; font-family: var(--font-serif); font-weight: 400; font-size: 18px; letter-spacing: 0; text-transform: none; }

.bf-clock-label { margin: 0 0 10px; font-size: 10px; letter-spacing: .2em; text-transform: uppercase; color: var(--muted); }
.bf-clock { display: flex; justify-content: center; gap: 8px; margin-bottom: 18px; }
.bf-clock-cell { min-width: 60px; padding: 9px 0 7px; display: flex; flex-direction: column; align-items: center; gap: 3px; border: 1px solid var(--line); background: var(--white); }
.bf-clock-cell strong { font-family: var(--font-serif); font-size: 25px; font-weight: 400; line-height: 1; font-variant-numeric: tabular-nums; }
.bf-clock-cell small { font-size: 9px; letter-spacing: .18em; text-transform: uppercase; color: var(--muted); }
.bf-jump { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; max-width: 620px; margin: 0 auto; }
.bf-jump a { padding: 11px 6px; border: 1px solid var(--line); background: var(--cream); color: var(--muted); font-size: 11px; line-height: 1.3; transition: border-color .2s ease; }
.bf-jump a:hover, .bf-jump a:focus-visible { border-color: var(--brass); }
.bf-jump b { display: block; font-family: var(--font-serif); font-weight: 400; font-size: 21px; color: var(--brass-hi); letter-spacing: -.02em; }

.bf-block { padding-top: 54px; scroll-margin-top: 140px; }
.bf-block-title { margin: 0 0 6px; font-size: clamp(34px, 5vw, 56px); line-height: 1; }
.bf-block-head { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; }
.bf-block-sub { margin: 4px 0 18px; color: var(--muted); font-size: 14.5px; line-height: 1.5; }

/* Routines: a swipeable row of quiet dark cards with champagne hairlines. */
.bf-block-eyebrow { margin: 0 0 10px; color: var(--brass); font-size: 11px; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; }
.bf-routine-row { display: grid; grid-auto-flow: column; grid-auto-columns: 80%; gap: 14px; margin: 6px -24px 0; padding: 0 24px 6px; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding-inline: 24px; scrollbar-width: none; }
.bf-routine-row::-webkit-scrollbar { display: none; }
.bf-routine { position: relative; scroll-snap-align: start; min-width: 0; }
.bf-routine-open { display: flex; flex-direction: column; width: 100%; height: 100%; padding: 0; border: 1px solid color-mix(in srgb, var(--brass) 32%, transparent); background: var(--white); color: var(--ink); font: inherit; text-align: left; cursor: pointer; transition: border-color .25s ease; }
.bf-routine-open:hover, .bf-routine-open:focus-visible { border-color: var(--brass); }
.bf-routine-shots { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 1px; aspect-ratio: 3 / 2; background: var(--line); overflow: hidden; }
.bf-routine-shots img { width: 100%; height: 100%; object-fit: cover; background: var(--panel-product); transition: transform .6s ease; }
.bf-routine-open:hover .bf-routine-shots img { transform: scale(1.03); }
.bf-routine-body { display: flex; flex: 1; flex-direction: column; padding: 20px 20px 18px; }
.bf-routine-meta { display: flex; gap: 10px; align-items: baseline; color: var(--muted); font-size: 10.5px; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; }
.bf-routine-meta span { color: var(--brass); font-family: var(--font-serif); font-size: 15px; font-style: italic; font-weight: 400; letter-spacing: 0; text-transform: none; }
.bf-routine-name { margin: 12px 0 8px; font-family: var(--font-serif); font-size: 30px; line-height: 1.02; letter-spacing: -.035em; }
.bf-routine-line { color: var(--muted); font-size: 14px; line-height: 1.5; }
.bf-routine-foot { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 4px 12px; margin-top: auto; padding-top: 18px; border-top: 1px solid var(--line); margin-block-start: 18px; }
.bf-routine-foot .bf-price { margin: 0; gap: 8px; }
.bf-routine-foot .bf-was { font-size: 14px; }
.bf-routine-foot .bf-now { font-family: var(--font-serif); font-size: 24px; letter-spacing: -.02em; }
.bf-routine-count { color: var(--muted); font-size: 12px; }
.bf-routine-cta { margin-top: 14px; color: var(--brass-hi); font-size: 11px; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; }

/* The offer card: ivory, black type, one big button. */
.bf-offer { --ink: #14130f; --muted: #5f5a50; --clay-deep: #7a5f2a; --line: rgba(20,19,15,.16); --white: #ebe5d9; --btn-bg: #0c0c0b; --btn-fg: #f3eee5;
  position: relative; padding: 24px 18px 20px; background: #f6f1e7; color: var(--ink); scroll-margin-top: 140px; }
.bf-offer .eyebrow { margin-bottom: 10px; }
.bf-offer h3 { margin: 0 0 16px; padding-right: 76px; font-family: var(--font-serif); font-weight: 400; font-size: 30px; line-height: 1.05; letter-spacing: -.03em; }
.bf-flag { position: absolute; top: 0; right: 0; padding: 7px 11px; background: #0c0c0b; color: #f3eee5; font-size: 11px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; }
.bf-was { color: var(--muted); text-decoration: line-through; text-decoration-thickness: 1px; }
.bf-now { color: var(--ink); }
.bf-price { display: flex; align-items: baseline; gap: 12px; margin: 0 0 16px; }
.bf-price .bf-was { font-size: 20px; }
.bf-now-big { font-family: var(--font-serif); font-size: 46px; letter-spacing: -.03em; line-height: 1; }
.bf-includes { margin: 0 0 16px; padding: 0; list-style: none; border-top: 1px solid var(--line); }
.bf-includes li { display: flex; justify-content: space-between; gap: 12px; padding: 11px 0; border-bottom: 1px solid var(--line); font-size: 14px; color: var(--muted); }
.bf-includes s { color: var(--muted); white-space: nowrap; }
.bf-includes b { color: var(--ink); font-weight: 650; }
.bf-cta { width: 100%; min-height: 56px; font-size: 12px; }
.bf-fine { margin: 10px 0 0; text-align: center; color: var(--muted); font-size: 12.5px; line-height: 1.5; }
.bf-offers { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; padding-top: 14px; }
.bf-block .bf-offer { margin-top: 0; }

.bf-amounts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-bottom: 12px; }
.bf-amounts a { padding: 11px 12px; border: 1px solid var(--line); background: var(--white); transition: border-color .2s ease; }
.bf-amounts a:hover, .bf-amounts a:focus-visible { border-color: var(--ink); }
.bf-amounts small { display: block; margin-bottom: 4px; font-size: 10px; letter-spacing: .16em; text-transform: uppercase; color: var(--muted); }
.bf-amounts .bf-was { margin-right: 4px; font-size: 13px; }
.bf-amounts .bf-now { font-family: var(--font-serif); font-size: 22px; }
.bf-code { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 12px; padding: 10px 12px; border: 1px dashed var(--ink); }
.bf-code span { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
.bf-code strong { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 15px; letter-spacing: .14em; user-select: all; }
.bf-code button { min-height: 32px; padding: 0 4px; border: 0; background: none; color: var(--ink); font: inherit; font-size: 11px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }

.bf-examples { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-bottom: 16px; }
.bf-examples a { min-width: 0; padding: 10px; border: 1px solid var(--line); background: var(--white); font-size: 12px; color: var(--muted); line-height: 1.35; }
.bf-examples a > span:first-child { display: block; margin-bottom: 3px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.bf-examples .bf-now { font-size: 15px; font-weight: 600; }
.bf-notify input[type="email"] { width: 100%; height: 54px; margin-bottom: 8px; padding: 0 14px; border: 1px solid var(--line); background: #fffdf8; color: var(--ink); font: inherit; font-size: 16px; }
.bf-notify input[type="email"]:focus { outline: 2px solid var(--ink); outline-offset: 0; }
.bf-hp { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; }
.bf-done { margin: 0; padding: 16px; border: 1px solid var(--line); background: var(--white); font-size: 14.5px; line-height: 1.5; }
.bf-done strong { display: block; margin-bottom: 2px; }

.bf-products { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.bf-product { display: flex; flex-direction: column; }
.bf-product > a { display: block; flex: 1 1 auto; }
.bf-product-image { position: relative; aspect-ratio: 4 / 5; overflow: hidden; background: var(--panel-product); }
.bf-product-image img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s ease; }
.bf-product:hover .bf-product-image img { transform: scale(1.04); }
.bf-product-empty { display: grid; place-items: center; height: 100%; padding: 14px; text-align: center; font-family: var(--font-serif); font-style: italic; color: #2c3424; }
.bf-product-tag { position: absolute; z-index: 1; top: 8px; left: 8px; padding: 4px 7px; background: var(--brass-hi); color: var(--on-brass); font-size: 10px; font-weight: 750; letter-spacing: .1em; }
.bf-product h3 { min-height: 36px; margin: 10px 0 5px; font-family: var(--font-sans); font-size: 13.5px; font-weight: 500; line-height: 1.3; letter-spacing: 0; }
.bf-product-price { margin: 0 0 9px; font-size: 14px; }
.bf-product-price .bf-was { margin-right: 6px; font-size: 12.5px; }
.bf-product-price small { display: block; margin-top: 2px; color: var(--brass); font-size: 11.5px; }
.bf-product-add { width: 100%; min-height: 42px; border: 1px solid var(--line); background: transparent; color: var(--ink); font: inherit; font-size: 10.5px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; cursor: pointer; transition: background .2s ease, color .2s ease; }
.bf-product-add:hover:not(:disabled), .bf-product-add:focus-visible { background: var(--inverse-bg); color: var(--inverse-fg); border-color: var(--inverse-bg); }
.bf-product-add:disabled { color: var(--muted); cursor: default; }
.bf-terms-link { margin: 34px 0 0; text-align: center; font-size: 11px; letter-spacing: .14em; text-transform: uppercase; }
.bf-terms-link a { color: var(--muted); text-decoration: underline; text-underline-offset: 4px; }

/* Phone bar: the deals one tap away from anywhere on the homepage. */
.bf-sticky { display: none; }
@media (max-width: 760px) {
  .bf-sticky { position: fixed; z-index: 60; left: 0; right: 0; bottom: 0; display: flex; align-items: center; gap: 12px; padding: 10px 12px calc(10px + env(safe-area-inset-bottom)); background: rgba(12,12,11,.95); border-top: 1px solid var(--line); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); transition: transform .3s ease; }
  .bf-sticky.is-waiting { transform: translateY(110%); }
  .bf-sticky p { flex: 1 1 auto; min-width: 0; margin: 0; color: var(--muted); font-size: 11px; line-height: 1.35; }
  .bf-sticky b { display: block; color: var(--ink); font-size: 13px; font-weight: 650; }
  .bf-sticky .button { flex: 0 0 auto; min-height: 44px; padding: 0 18px; font-size: 11px; }
  body:has(.bf-sticky) .site-footer { padding-bottom: 72px; }
}
@media (min-width: 900px) {
  .bf-hero { padding: 64px 0 20px; }
  .bf-stack { width: 330px; }
  #packages { display: grid; grid-template-columns: 1fr 1.1fr; column-gap: 64px; align-items: center; }
  #packages .bf-block-title { grid-column: 1 / -1; margin-bottom: 20px; }
  #packages .bf-compare { margin: 0; }
  .bf-offer { padding: 34px 32px 28px; }
  .bf-offers { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; padding-top: 64px; }
  .bf-block { padding-top: 84px; }
  .bf-products { grid-template-columns: repeat(4, 1fr); gap: 20px; }
  .bf-routine-row { grid-auto-flow: row; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin: 10px 0 0; padding: 0; overflow: visible; }
}
@media (prefers-reduced-motion: reduce) {
  .bf-sticky, .bf-product-image img, .bf-routine-shots img { transition: none; }
}
.preview-note { position: fixed; z-index: 1000; left: 12px; top: 12px; max-width: calc(100% - 24px); padding: 7px 12px; border-radius: 4px; background: #7a1f1f; color: #fff; font-size: 12px; line-height: 1.4; opacity: .92; }
.summary-saving { color: var(--clay-deep); font-weight: 650; }
.cart-no-delivery { margin: 0 0 24px; color: var(--muted); font-size: 14px; line-height: 1.6; }

/* ===================================================================
   Phone-first selling layout (Dec 2026). The homepage is built for a
   first-time visitor on a phone: products and one clear next step on
   screen one, the story further down. Swipe rows instead of stacks.
   =================================================================== */
.header-quick { display: none; }
.header-icon { position: relative; width: 40px; height: 40px; display: grid; place-items: center; color: var(--ink); }
.header-icon svg { fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.header-bag span { position: absolute; top: 3px; right: 0; min-width: 17px; height: 17px; padding: 0 4px; border-radius: 9px; display: grid; place-items: center; background: var(--inverse-bg); color: var(--inverse-fg); font-size: 9px; }
.header-bag span[data-count="0"] { display: none; }
@media (max-width: 980px) {
  .site-header { grid-template-columns: 1fr auto auto; }
  .header-quick { grid-column: 2; display: flex; align-items: center; gap: 2px; }
  .menu-button { grid-column: 3; }
}

/* Hero */
.home-hero { border-bottom: 1px solid var(--line); }
.home-hero-inner { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 400px); grid-template-areas: "copy photo" "actions photo"; column-gap: 6%; padding-top: 64px; }
.home-hero-copy { grid-area: copy; align-self: end; }
.home-hero h1 { margin-bottom: 22px; font-size: clamp(60px, 6.6vw, 96px); line-height: .94; }
.home-hero-lede { max-width: 520px; margin: 0 0 30px; font-size: 18px; line-height: 1.6; color: var(--muted); }
.home-hero-photo { grid-area: photo; align-self: end; justify-self: end; width: 100%; max-width: 400px; height: auto; }
.home-hero-actions { grid-area: actions; align-self: start; display: grid; gap: 16px; max-width: 470px; padding-bottom: 64px; }
.home-hero-main { width: 100%; }
.home-hero-sub { margin: 0; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px 16px; font-size: 12px; color: var(--muted); }
.home-hero-sub a { color: var(--ink); font-weight: 650; text-decoration: underline; text-underline-offset: 3px; }

/* Shop by skin need */
.home-needs { padding: 20px 0 14px; background: var(--white); border-bottom: 1px solid var(--line); }
.home-label { margin: 0 0 12px; font-family: var(--font-sans); font-size: 10px; font-weight: 650; letter-spacing: .2em; text-transform: uppercase; color: var(--clay-deep); }
.need-row { display: flex; gap: 14px; overflow-x: auto; scroll-snap-type: x proximity; scrollbar-width: none; padding-bottom: 4px; }
.need-row::-webkit-scrollbar { display: none; }
.need-button { flex: 0 0 auto; width: 92px; display: grid; justify-items: center; gap: 7px; padding: 0; border: 0; background: none; color: var(--ink); font: inherit; font-size: 12.5px; line-height: 1.2; text-align: center; cursor: pointer; scroll-snap-align: start; }
.need-photo { width: 80px; height: 80px; overflow: hidden; border-radius: 50%; border: 1px solid var(--line); background: var(--panel-product); }
.need-photo img { width: 100%; height: 100%; object-fit: cover; }
.need-button:hover .need-photo, .need-button:focus-visible .need-photo { border-color: var(--ink); }

/* Shared section scaffolding */
.home-section { padding-block: 90px; }
.home-heading { display: flex; justify-content: space-between; align-items: flex-end; gap: 20px; margin-bottom: 26px; }
.home-heading h2 { margin: 0; font-size: clamp(34px, 4vw, 54px); line-height: 1.05; }
.home-heading p:not(.eyebrow) { margin: 8px 0 0; max-width: 520px; color: var(--muted); font-size: 15px; line-height: 1.6; }
.home-heading .eyebrow { margin-bottom: 10px; }
.home-heading .text-link { flex: 0 0 auto; }
.home-rail { display: grid; grid-auto-flow: column; grid-auto-columns: calc((100% - 3 * 18px) / 4); gap: 18px; overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x mandatory; padding-bottom: 12px; scrollbar-width: thin; }
.home-rail > * { min-width: 0; scroll-snap-align: start; }
.home-rail:focus-visible { outline-offset: 6px; }

/* Small product card for swipe rows */
.rail-card { display: flex; flex-direction: column; background: var(--white); border: 1px solid var(--line); }
.rail-card > a { display: flex; flex: 1; flex-direction: column; }
.rail-card-photo { position: relative; display: block; aspect-ratio: 4 / 5; overflow: hidden; background: var(--panel-product); }
.rail-card-photo img { width: 100%; height: 100%; object-fit: cover; }
.rail-card-name { min-height: calc(2 * 1.25em + 10px); padding: 10px 12px 0; font-family: var(--font-serif); font-size: 15px; line-height: 1.25; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.rail-card-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 12px 12px; }
.rail-card .product-price { margin: 0; font-size: 13px; font-weight: 650; }
.rail-card .product-price .price-regular { display: inline; margin-right: 4px; font-weight: 400; }
.rail-card .product-badge-sale { top: 8px; left: 8px; width: 44px; height: 44px; }
.rail-add { flex: 0 0 auto; width: 36px; height: 36px; display: grid; place-items: center; border: 0; border-radius: 50%; background: var(--inverse-bg); color: var(--inverse-fg); font-size: 21px; line-height: 1; cursor: pointer; }
.rail-add:hover { transform: scale(1.06); }
.rail-add:disabled { opacity: .35; cursor: not-allowed; transform: none; }

/* Routine cards: photos side by side, name before the button */
.routines-section { padding-block: 90px; scroll-margin-top: 90px; }
.routines-rail { grid-auto-columns: calc((100% - 2 * 18px) / 3); }
.routines-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px; }
.routine-tile { min-width: 0; }
.routine-tile > button { width: 100%; height: 100%; padding: 0; display: flex; flex-direction: column; border: 1px solid var(--line); background: var(--white); color: var(--ink); font: inherit; text-align: left; cursor: pointer; }
.routine-photos { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2px; background: var(--line); }
.routine-photos img { width: 100%; height: auto; aspect-ratio: 4 / 5; object-fit: cover; background: var(--panel-product); }
.routine-photos-empty { aspect-ratio: 12 / 5; background: var(--panel-product); }
.routine-tile-body { flex: 1; display: flex; flex-direction: column; gap: 6px; padding: 14px; }
.routine-tile-need { font-size: 10.5px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--clay-deep); }
.routine-tile-name { font-family: var(--font-serif); font-size: 21px; line-height: 1.15; }
.routine-tile-line { color: var(--muted); font-size: 13.5px; line-height: 1.5; }
.routine-tile-bonus { align-self: flex-start; padding: 4px 8px; background: var(--cream); font-size: 12px; font-weight: 600; }
.routine-tile-meta { margin-top: auto; padding-top: 8px; display: flex; justify-content: space-between; align-items: baseline; font-size: 13px; color: var(--muted); }
.routine-tile-meta strong { font-family: var(--font-serif); font-size: 20px; font-weight: 400; color: var(--ink); }
.routine-tile-cta { margin-top: 6px; min-height: 46px; display: grid; place-items: center; background: var(--btn-bg); color: var(--btn-fg); font-size: 11px; font-weight: 650; letter-spacing: .1em; text-transform: uppercase; }
.routine-tile > button:hover .routine-tile-cta { background: var(--btn-bg-hover, var(--btn-bg)); }

/* Proof: results and reviews */
.home-proof { padding-block: 90px; background: var(--ink); color: var(--on-dark); }
.home-proof h2, .home-proof h3 { color: var(--on-dark); }
.home-proof h2 em { color: var(--brass-hi); }
.home-proof .eyebrow { color: var(--brass-hi); }
.home-proof .home-heading p:not(.eyebrow) { color: var(--on-dark-muted); }
.home-proof .text-link { color: var(--on-dark); }
.home-proof .stars { color: var(--brass); }
.proof-card { margin: 0; display: grid; gap: 8px; }
.proof-card img { width: 100%; height: auto; aspect-ratio: 4 / 5; object-fit: cover; border: 3px solid var(--on-dark); background: var(--shadow); }
.proof-card figcaption { font-size: 12.5px; color: var(--on-dark-muted); }
.proof-reviews-heading { margin: 40px 0 16px; }
.proof-reviews-heading h3 { margin: 0; font-family: var(--font-serif); font-size: 22px; font-weight: 400; }
.review-rail { grid-auto-columns: calc((100% - 2 * 18px) / 3); }
.review-card { margin: 0; padding: 22px; display: flex; flex-direction: column; justify-content: space-between; gap: 16px; background: rgba(241,234,218,.06); border: 1px solid rgba(241,234,218,.18); }
.review-card p { margin: 0; font-family: var(--font-serif); font-size: 18px; line-height: 1.45; }
.review-card footer { font-size: 10px; letter-spacing: .14em; text-transform: uppercase; color: var(--on-dark-muted); }

/* About me */
.home-about-inner { display: grid; grid-template-columns: minmax(0, 380px) minmax(0, 1fr); grid-template-areas: "photo copy"; column-gap: 7%; align-items: center; }
.home-about-photo { grid-area: photo; width: 100%; height: auto; aspect-ratio: 4 / 5; object-fit: cover; }
.home-about-copy { grid-area: copy; }
.home-about-head .eyebrow { margin-bottom: 12px; }
.home-about-head h2 { margin: 0 0 18px; font-size: clamp(38px, 4.4vw, 58px); line-height: 1.05; }
.home-about-text { max-width: 520px; margin: 0 0 20px; color: var(--muted); font-size: 17px; line-height: 1.7; }

/* Treatment package (src/pages/package.js): before/after slider + one card */
.home-package-inner { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 6%; align-items: center; }
.home-package .bf-compare { margin: 0; }
.package-card { padding: 40px 40px 32px; background: var(--cream); }
.package-card .eyebrow { margin-bottom: 12px; }
.package-card h2 { margin: 0 0 14px; font-size: clamp(34px, 3.6vw, 48px); line-height: 1.05; }
.package-lede { margin: 0 0 20px; color: var(--muted); font-size: 16px; line-height: 1.6; }
.package-includes { margin: 0 0 20px; padding: 0; list-style: none; border-top: 1px solid var(--line); }
.package-includes li { display: flex; justify-content: space-between; gap: 12px; padding: 12px 0; border-bottom: 1px solid var(--line); color: var(--muted); font-size: 14.5px; }
.package-includes b { flex: 0 0 auto; color: var(--ink); font-weight: 600; }
.package-price { display: flex; align-items: baseline; gap: 10px; margin: 0 0 16px; font-family: var(--font-serif); font-size: 46px; line-height: 1; letter-spacing: -.03em; }
.package-price small { font-family: var(--font-sans, inherit); font-size: 14px; letter-spacing: 0; color: var(--muted); }
.package-cta { width: 100%; min-height: 56px; }
.package-fine { margin: 12px 0 0; color: var(--muted); font-size: 13px; line-height: 1.55; text-align: center; }
.package-fine a { color: var(--ink); text-decoration: underline; text-underline-offset: 3px; }
.content-page + .home-package { padding-top: 0; }
.content-page-tail { padding-top: 0; }
@media (max-width: 760px) {
  .home-package-inner { grid-template-columns: minmax(0, 1fr); gap: 18px; }
  .package-card { padding: 26px 20px 22px; }
  .package-price { font-size: 40px; }
}

/* Free Skin Check sits right under About me */
.skin-audit-section.home-section { padding-top: 0; }

/* Facials + visit */
.home-care { background: var(--panel-taupe); }
.home-care-inner { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, .8fr); gap: 7%; align-items: start; }
.care-list { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--line); }
.care-list li { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 20px 0; border-bottom: 1px solid var(--line); }
.care-list h3 { margin: 0 0 4px; font-family: var(--font-serif); font-size: 24px; font-weight: 400; }
.care-list p { margin: 0; color: var(--muted); font-size: 14px; line-height: 1.5; }
.care-book { flex: 0 0 auto; min-height: 42px; padding: 0 18px; display: grid; place-items: center; border: 1px solid var(--ink); font-size: 11px; font-weight: 650; letter-spacing: .1em; text-transform: uppercase; }
.care-book:hover { background: var(--inverse-bg); color: var(--inverse-fg); }
.care-online { margin: 16px 0 0; color: var(--muted); font-size: 14px; }
.care-online a { color: var(--ink); text-decoration: underline; text-underline-offset: 3px; }
.home-care .visit-card { display: block; padding: 36px; background: var(--white); }
.home-care .visit-card h2 { margin: 0 0 14px; font-size: 34px; line-height: 1.1; }
.home-care .visit-card p { margin: 0 0 10px; color: var(--muted); line-height: 1.6; }
.hours-details summary { margin: 4px 0 6px; font-size: 11px; font-weight: 650; letter-spacing: .1em; text-transform: uppercase; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
.hours-details .hours-list { margin-top: 10px; }
.home-care .visit-actions { margin-top: 22px; flex-direction: row; flex-wrap: wrap; align-items: center; gap: 20px; }

/* Bag: "Add one more?" */
.bag-extras { padding-bottom: 90px; }
.bag-extras h2 { margin: 0 0 20px; font-size: clamp(30px, 3.4vw, 44px); }

/* Sticky bars (phones only) */
.home-sticky, .buy-sticky { display: none; }

@media (max-width: 760px) {
  .home-sticky, .buy-sticky {
    position: fixed; z-index: 60; left: 0; right: 0; bottom: 0;
    display: flex; align-items: center; gap: 8px;
    padding: 10px 15px calc(10px + env(safe-area-inset-bottom, 0px));
    background: var(--paper); border-top: 1px solid var(--line); box-shadow: 0 -8px 24px rgba(27,33,24,.08);
    transform: translateY(110%); visibility: hidden; transition: transform .25s ease, visibility 0s linear .25s;
  }
  .home-sticky.is-visible, .buy-sticky.is-visible { transform: none; visibility: visible; transition: transform .25s ease; }
  .home-sticky .button, .buy-sticky .button { flex: 1; min-height: 46px; padding: 0 12px; gap: 8px; }
  .buy-sticky-price { flex: 0 0 auto; font-family: var(--font-serif); font-size: 20px; }
  .buy-sticky-price .price-regular { font-size: 14px; color: var(--muted); }
  body.has-sticky-bar .cart-toast { bottom: 82px; }
  body.has-sticky-bar .site-footer { padding-bottom: 72px; }
}

@media (max-width: 760px) {
  .home-hero-inner { grid-template-columns: minmax(0, 1fr) 34%; grid-template-areas: "copy photo" "actions actions"; column-gap: 10px; padding-top: 22px; }
  .home-hero-copy { align-self: center; padding-bottom: 16px; }
  .home-hero h1 { margin-bottom: 12px; font-size: 40px; line-height: 1.02; }
  .home-hero-lede { margin: 0; font-size: 15px; line-height: 1.5; }
  .home-hero-photo { max-width: 100%; }
  .home-hero-actions { max-width: none; gap: 10px; padding: 14px 0 16px; border-top: 1px solid var(--line); }
  .home-hero-main { min-height: 50px; }
  .home-needs { padding: 14px 0 10px; }
  .home-label { margin-bottom: 10px; }
  .need-row { gap: 10px; margin-inline: -15px; padding-inline: 15px; scroll-padding-inline: 15px; }
  .need-button { width: 74px; font-size: 12px; }
  .need-photo { width: 64px; height: 64px; }
  .home-section, .home-proof, .routines-section { padding-block: 48px; }
  .home-best { padding-top: 26px; }
  .home-heading { margin-bottom: 18px; align-items: flex-end; }
  .home-heading h2 { font-size: 30px; }
  .home-heading p:not(.eyebrow) { font-size: 14px; }
  .home-rail { grid-auto-columns: 44%; gap: 12px; margin-inline: -15px; padding-inline: 15px; scroll-padding-inline: 15px; }
  .routines-rail { grid-auto-columns: 80%; }
  .proof-rail { grid-auto-columns: 62%; }
  .review-rail { grid-auto-columns: 82%; }
  .review-card p { font-size: 16px; }
  .rail-card-name { font-size: 14px; padding: 8px 10px 0; }
  .rail-card-row { padding: 6px 10px 10px; }
  .home-about-inner { grid-template-columns: 40% minmax(0, 1fr); grid-template-areas: "photo head" "text text" "link link"; column-gap: 16px; align-items: center; }
  .home-about-copy { display: contents; }
  .home-about-head { grid-area: head; }
  .home-about-head h2 { margin: 0; font-size: 32px; }
  .home-about-text { grid-area: text; margin: 18px 0 14px; font-size: 15.5px; line-height: 1.6; }
  .home-about-link { grid-area: link; justify-self: start; }
  .home-care-inner { grid-template-columns: 1fr; gap: 36px; }
  .care-list h3 { font-size: 21px; }
  .home-care .visit-card { padding: 26px 20px; }
  .home-care .visit-card h2 { font-size: 30px; }
  .bag-extras { padding-bottom: 60px; }
  .cart-page { padding-top: 32px; }
  .cart-heading { margin-bottom: 28px; }
  .bag-extras h2 { font-size: 28px; }
}

@media (max-width: 640px) {
  .shop-hero { padding-top: 24px; padding-bottom: 16px; }
  .shop-hero h1 { font-size: 46px; }
  .shop-hero > div { gap: 6px; }
  .shop-hero > div > p { margin: 0; font-size: 15px; }
  .shop-catalog { padding-top: 0; }
  .shop-controls { position: sticky; top: 74px; z-index: 30; gap: 8px; margin: 0 -15px 12px; padding: 10px 15px; background: var(--paper); border-bottom: 1px solid var(--line); }
  .filter-pills { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; margin-inline: -15px; padding-inline: 15px; }
  .filter-pills::-webkit-scrollbar { display: none; }
  .filter-pills a { flex: 0 0 auto; }
  .shop-search input { padding-block: 8px; }
  .shop-count { margin-bottom: 14px; }
  .shop-count-row { margin-bottom: 14px; }
  .shop-product-grid { row-gap: 24px; }
  .shop-product-grid .product-short { display: none; }
  .shop-product-grid .product-info { padding: 10px 10px 8px; }
  .shop-product-grid .add-button { width: auto; margin: 0 10px 10px; padding: 11px 10px; justify-content: center; gap: 8px; border: 0; background: var(--inverse-bg); color: var(--inverse-fg); }
  .shop-product-grid .add-button:disabled { background: transparent; color: var(--muted); border: 1px solid var(--line); }
}


/* ===================================================================
   Laptop + desktop (Dec 2026). Mouse users can't swipe, so the swipe
   rows become plain grids that show everything at once (Hims-style
   product rows), and the hero is shorter so skin needs and best
   sellers start on the first screen.
   =================================================================== */
@media (min-width: 761px) {
  .home-rail { grid-auto-flow: row; grid-auto-columns: auto; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px 18px; overflow: visible; scroll-snap-type: none; padding-bottom: 0; }
  .routines-rail { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .proof-rail { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .review-rail { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .bag-extras .home-rail { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .home-best { padding-top: 44px; }
  .need-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(84px, 1fr)); overflow: visible; }
  .need-button { width: auto; }
  .rail-card { transition: box-shadow .2s ease, transform .2s ease; }
  .rail-card:hover { box-shadow: 0 12px 28px rgba(27,33,24,.12); transform: translateY(-2px); }
  .rail-card-name { font-size: 17px; }
  .rail-card .product-price { font-size: 15px; }
  .rail-add { width: 42px; height: 42px; }
}
@media (min-width: 761px) and (max-width: 980px) {
  .need-row { grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 8px; }
  .need-photo { width: 66px; height: 66px; }
  .home-hero-inner { grid-template-columns: minmax(0, 1fr) minmax(0, 300px); }
}
@media (min-width: 981px) {
  .home-hero-inner { grid-template-columns: minmax(0, 1fr) auto; column-gap: 48px; padding-top: 28px; }
  .home-hero h1 { margin-bottom: 16px; font-size: clamp(56px, 5.4vw, 80px); }
  .home-hero-lede { margin-bottom: 22px; font-size: 19px; }
  .home-hero-photo { width: auto; max-width: none; height: clamp(330px, 42vh, 420px); }
  .home-hero-actions { padding-bottom: 32px; }
  .home-needs { padding: 16px 0 14px; }
  .need-photo { width: 76px; height: 76px; }
  .need-button { font-size: 14px; gap: 7px; }
  .home-best .home-heading { margin-bottom: 18px; }
  .home-best .home-heading h2 { font-size: 40px; }
  .routines-rail { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .proof-rail { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  .bag-extras .home-rail { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  .home-about-inner { grid-template-columns: minmax(0, 440px) minmax(0, 1fr); }
  .home-about-text { font-size: 19px; }

  /* Shop: products higher on screen one */
  .shop-hero { padding-top: 44px; padding-bottom: 30px; }
  .shop-hero h1 { font-size: clamp(64px, 6.4vw, 92px); }
  .shop-catalog { padding-top: 28px; }
  .shop-controls { position: sticky; top: 74px; z-index: 30; margin-inline: -16px; padding: 12px 16px; background: var(--paper); }

  /* Product page: photo starts at the top, next to the name */
  .product-page { padding-top: 40px; gap: 6%; }
  .product-gallery { top: 96px; }
  .product-details { padding-top: 0; }
  .product-details .breadcrumbs { margin-bottom: 22px; }
  .product-detail-tabs { margin-top: 0; }

  /* Bag */
  .cart-page { padding-top: 48px; padding-bottom: 80px; }
  .cart-heading { margin-bottom: 32px; }
}


/* ===================================================================
   Polish pass (Dec 2026). Benchmarked against Rhode, Glossier, Tatcha,
   Nécessaire and Augustinus Bader: one real type pair, body text at
   15-16px, sentence-case buttons and labels (small caps only for the
   few eyebrows), calm pill buttons, products without borders, and
   headings sized for reading rather than shouting.
   =================================================================== */
@font-face { font-family: "Newsreader"; src: url("/fonts/newsreader.woff2") format("woff2"); font-weight: 200 800; font-style: normal; font-display: swap; }
@font-face { font-family: "Newsreader"; src: url("/fonts/newsreader-italic.woff2") format("woff2"); font-weight: 200 800; font-style: italic; font-display: swap; }
@font-face { font-family: "Instrument Sans"; src: url("/fonts/instrument-sans.woff2") format("woff2"); font-weight: 400 700; font-style: normal; font-display: swap; }
:root {
  --font-serif: "Newsreader", Georgia, "Times New Roman", serif;
  --font-sans: "Instrument Sans", "Helvetica Neue", Arial, sans-serif;
}
body { font-size: 16px; line-height: 1.55; -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; }
h1, h2 { letter-spacing: -.022em; font-weight: 400; }
h1 em, h2 em { font-weight: 400; }

/* Labels: small caps are kept only for eyebrows, at a readable size */
.eyebrow, .home-label, .routine-tile-need { font-size: 12px; letter-spacing: .12em; font-weight: 600; }
.stars { font-size: 13px; letter-spacing: .08em; }

/* Buttons and links: sentence case, pill, no shine */
.button { min-height: 50px; padding: 0 28px; gap: 10px; border-radius: 999px; font-size: 15px; font-weight: 600; letter-spacing: 0; text-transform: none; transition: background .2s ease, color .2s ease, border-color .2s ease; }
.button:hover { transform: none; }
.button-light:hover { border-color: var(--ink); }
.text-link { gap: 6px; padding-bottom: 2px; font-size: 15px; font-weight: 600; letter-spacing: 0; text-transform: none; }
.text-link:hover { color: var(--clay); }
.routine-tile-cta { min-height: 46px; border-radius: 999px; font-size: 15px; letter-spacing: 0; text-transform: none; }
.care-book { min-height: 40px; border-radius: 999px; font-size: 14px; letter-spacing: 0; text-transform: none; }
.hours-details summary { font-size: 14px; letter-spacing: 0; text-transform: none; }

/* Header + nav */
.site-header nav { gap: 28px; font-size: 15px; letter-spacing: 0; text-transform: none; }
.nav-book { padding-bottom: 2px; }
.announcement { font-size: 14px; }

/* Product cards: no borders or shadows, the photo does the work */
.product-card { border: 0; background: transparent; }
.product-card:hover { box-shadow: none; }
.product-card:hover img { transform: scale(1.03); }
.product-info { padding: 12px 2px 6px; }
.product-category { margin-bottom: 4px; font-size: 13px; letter-spacing: 0; text-transform: none; color: var(--muted); }
.product-info h3 { font-size: 18px; line-height: 1.3; }
.product-price { font-size: 15px; font-weight: 600; }
.product-short { font-size: 14px; line-height: 1.5; }
.add-button { margin: 8px 2px 0; width: auto; padding: 11px 18px; justify-content: center; gap: 8px; border: 1px solid var(--ink); border-radius: 999px; font-size: 14px; font-weight: 600; letter-spacing: 0; text-transform: none; }
.add-button:hover { background: var(--inverse-bg); color: var(--inverse-fg); }
.product-badge { padding: 5px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; letter-spacing: 0; text-transform: none; }
.product-badge-bestseller { top: 10px; right: 10px; background: var(--white); color: var(--ink); }
.rail-card { border: 0; background: transparent; }
.rail-card:hover { box-shadow: none; transform: none; }
.rail-card-name { padding: 12px 2px 0; font-size: 17px; }
.rail-card-row { padding: 6px 2px 4px; }
.rail-card .product-price { font-size: 15px; }

/* Shop */
.filter-pills a { padding: 9px 16px; font-size: 14px; letter-spacing: 0; text-transform: none; color: var(--ink); }
.shop-search input { font-size: 15px; }
.shop-count { font-size: 14px; letter-spacing: 0; text-transform: none; }
.breadcrumbs { font-size: 13px; letter-spacing: 0; text-transform: none; }

/* Product page */
.product-details h1 { font-size: clamp(40px, 4.4vw, 60px); line-height: 1.02; }
.product-details summary, .product-details .product-overview-section summary { font-size: 15px; font-weight: 600; letter-spacing: 0; text-transform: none; }
.product-details details p { font-size: 15px; line-height: 1.65; }
.insight-tab-list button { font-size: 14px; letter-spacing: 0; text-transform: none; }
.variation-picker legend { font-size: 13px; letter-spacing: 0; text-transform: none; }
.quantity-control { border-radius: 999px; }
.quantity-control span { font-size: 15px; }
.product-sale-note { font-size: 13px; letter-spacing: 0; text-transform: none; }

/* Bag */
.cart-heading h1 { font-size: clamp(44px, 5vw, 64px); }
.cart-item-info h2 { font-size: 21px; }
.cart-item-info > p:not(.product-category) { font-size: 14px; }
.cart-item-end strong { font-size: 15px; font-weight: 600; }
.cart-item-end button { font-size: 13px; letter-spacing: 0; text-transform: none; }
.fulfillment-options legend { font-size: 13px; letter-spacing: 0; text-transform: none; font-weight: 600; }
.fulfillment-options label > span { font-size: 15px; }
.fulfillment-options small { font-size: 13px; }
.summary-lines p { font-size: 15px; }
.cart-toast { border-radius: 14px; font-size: 15px; }

/* Home sections: calmer heading sizes, a real label for skin needs */
.home-heading h2 { font-size: clamp(30px, 3.2vw, 44px); }
.home-hero h1 { letter-spacing: -.03em; }
.home-label { margin-bottom: 14px; font-family: var(--font-serif); font-size: 22px; font-weight: 400; letter-spacing: -.01em; text-transform: none; color: var(--ink); }
.need-photo { border: 0; }
.need-button:hover .need-photo, .need-button:focus-visible .need-photo { box-shadow: 0 0 0 2px var(--paper), 0 0 0 3px var(--ink); }
.routine-tile > button { border: 0; background: var(--white); border-radius: 4px; overflow: hidden; }
.routine-tile-bonus { border-radius: 999px; padding: 4px 10px; font-size: 13px; }
.review-card { border-radius: 4px; }
.review-card footer, .review-grid footer { font-size: 13px; letter-spacing: 0; text-transform: none; }
.proof-card img { border: 0; border-radius: 4px; }
.proof-card figcaption { font-size: 14px; }
.home-proof .stars { color: var(--brass-hi); }
.skin-audit-card { border-radius: 4px; }

/* Footer */
.footer-brand h2 { font-size: clamp(36px, 4vw, 54px); line-height: 1.02; }
.footer-links p { font-size: 12px; letter-spacing: .12em; }
.footer-links a { font-size: 15px; }
.footer-bottom { font-size: 13px; letter-spacing: 0; text-transform: none; }

@media (max-width: 760px) {
  .button { min-height: 48px; padding: 0 20px; }
  .home-label { font-size: 20px; margin-bottom: 10px; }
  .home-heading h2 { font-size: 28px; }
  .product-info h3 { font-size: 16px; }
  .rail-card-name { font-size: 15px; }
  .shop-product-grid .add-button { margin: 8px 0 0; border-radius: 999px; }
  .site-header nav { font-size: 17px; }
  .home-hero h1 { font-size: 37px; line-height: 1.04; }
}
@media (min-width: 761px) {
  .filter-pills a { padding: 8px 14px; font-size: 13.5px; }
  .shop-search { min-width: 220px; }
}


/* About me: Laura's story (Dec 2026). A reading page: one narrow column,
   a pull quote band, and a warm sign-off. */
.home-about-quote { max-width: 520px; margin: 0 0 22px; padding-left: 16px; border-left: 2px solid var(--brass); font-family: var(--font-serif); font-size: 21px; line-height: 1.35; }
.home-about-quote em { color: var(--clay); }
.about-hero { padding-block: 56px 72px; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 440px); gap: 8%; align-items: center; }
.about-hero h1 { margin: 0 0 20px; font-size: clamp(44px, 5.4vw, 76px); line-height: 1.02; }
.about-hero-lede { max-width: 540px; margin: 0 0 26px; color: var(--muted); font-size: 19px; line-height: 1.6; }
.about-hero-photo { width: 100%; height: auto; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 4px; }
.about-story { max-width: 680px; padding-block: 24px 40px; }
.about-story section { padding-block: 36px; }
.about-story section + section { border-top: 1px solid var(--line); }
.about-story-label { margin: 0 0 10px; font-size: 12px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: var(--clay-deep); }
.about-story h2 { margin: 0 0 20px; font-size: clamp(32px, 3.6vw, 46px); line-height: 1.08; }
.about-story p:not(.about-story-label) { margin: 0 0 16px; color: var(--muted); font-size: 18px; line-height: 1.75; }
.about-story strong { color: var(--ink); font-weight: 600; }
.about-quote { margin: 24px 0; padding-block: 80px; background: var(--ink); color: var(--on-dark); text-align: center; }
.about-quote blockquote { margin: 0 auto; }
.about-quote p { max-width: 900px; margin: 0 auto 18px; font-family: var(--font-serif); font-size: clamp(40px, 5.4vw, 72px); line-height: 1.05; letter-spacing: -.02em; }
.about-quote em { color: var(--brass-hi); }
.about-quote figcaption { color: var(--on-dark-muted); font-size: 16px; }
.about-path { margin: 26px 0 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; counter-reset: none; }
.about-path li { position: relative; padding: 18px 16px; background: var(--white); border-radius: 4px; font-family: var(--font-serif); font-size: 19px; line-height: 1.25; }
.about-path li span { display: block; margin-bottom: 6px; font-family: var(--font-sans); font-size: 12px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: var(--clay-deep); }
.about-path li:last-child { background: var(--ink); color: var(--on-dark); }
.about-path li:last-child span { color: var(--brass-hi); }
.about-welcome { padding-block: 40px 90px; }
.about-welcome-card { max-width: 820px; margin: 0 auto; padding: 56px; background: var(--panel-stone); border-radius: 4px; text-align: center; }
.about-welcome-card h2 { margin: 0 0 18px; font-size: clamp(36px, 4.4vw, 58px); }
.about-welcome-card > p { max-width: 600px; margin: 0 auto 18px; color: var(--muted); font-size: 18px; line-height: 1.7; }
.about-signoff { font-family: var(--font-serif); font-style: italic; font-size: 22px; color: var(--ink) !important; }
.about-signoff span { display: block; margin-top: 4px; font-size: 40px; color: var(--clay); }
.about-welcome-card .button-row { justify-content: center; margin-top: 26px; gap: 22px; }
.about-visit { padding-block: 70px 110px; display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, .8fr); gap: 7%; align-items: start; border-top: 1px solid var(--line); }
.about-visit .numbered-list p { font-size: 15px; }
.about-visit-card { padding: 36px; background: var(--white); border-radius: 4px; }
.about-visit-card h2 { margin: 0 0 14px; font-size: 34px; }
.about-visit-card p { color: var(--muted); line-height: 1.6; }
.about-visit-card .hours-list { margin-bottom: 20px; }
@media (max-width: 760px) {
  .home-about-inner { grid-template-areas: "photo head" "text text" "quote quote" "link link"; }
  .home-about-quote { grid-area: quote; font-size: 19px; }
  .about-hero { grid-template-columns: 1fr; gap: 28px; padding-block: 28px 36px; }
  .about-hero h1 { font-size: 40px; }
  .about-hero-lede { font-size: 17px; }
  .about-story section { padding-block: 28px; }
  .about-story h2 { font-size: 30px; }
  .about-story p:not(.about-story-label) { font-size: 17px; }
  .about-quote { padding-block: 56px; }
  .about-quote p { font-size: 36px; }
  .about-path { grid-template-columns: 1fr; }
  .about-welcome { padding-block: 24px 56px; }
  .about-welcome-card { padding: 36px 22px; }
  .about-welcome-card h2 { font-size: 34px; }
  .about-welcome-card > p { font-size: 17px; }
  .about-visit { grid-template-columns: 1fr; gap: 36px; padding-block: 48px 72px; }
  .about-visit-card { padding: 26px 20px; }
}

@media (prefers-reduced-motion: reduce) {
  .home-sticky, .buy-sticky { transition: none; }
}
`;
