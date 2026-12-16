// Storefront client script. Plain ES2020, no build step, no dependencies.
//
// The cart is browser-only state: a list of Square variation ids and
// quantities in localStorage. Prices shown here are for display; the real
// order is always priced by Square from its own catalog at checkout.

export const CLIENT_JS = String.raw`
(function () {
  "use strict";

  var CART_KEY = "laura-lo-cart";
  var MAX_QTY = 10;

  /* ---------------------------------------------------------------- store */

  function readCart() {
    try {
      var raw = window.localStorage.getItem(CART_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter(function (item) { return item && typeof item.id === "string"; })
        .map(function (item) {
          var qty = parseInt(item.qty, 10);
          return { id: item.id, qty: Math.min(Math.max(isNaN(qty) ? 1 : qty, 1), MAX_QTY) };
        });
    } catch (error) {
      return [];
    }
  }

  function writeCart(items) {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch (error) { /* private mode — cart just won't persist */ }
    paintCount(items);
    document.dispatchEvent(new CustomEvent("cart:change", { detail: items }));
  }

  function addToCart(id, qty) {
    var items = readCart();
    var existing = null;
    for (var i = 0; i < items.length; i++) if (items[i].id === id) existing = items[i];
    if (existing) existing.qty = Math.min(existing.qty + qty, MAX_QTY);
    else items.push({ id: id, qty: Math.min(qty, MAX_QTY) });
    writeCart(items);
  }

  function setQty(id, qty) {
    var items = readCart().map(function (item) {
      return item.id === id ? { id: id, qty: Math.min(Math.max(qty, 1), MAX_QTY) } : item;
    });
    if (qty <= 0) items = items.filter(function (item) { return item.id !== id; });
    writeCart(items);
  }

  function removeFromCart(id) {
    writeCart(readCart().filter(function (item) { return item.id !== id; }));
  }

  function countItems(items) {
    return items.reduce(function (total, item) { return total + item.qty; }, 0);
  }

  function paintCount(items) {
    var count = countItems(items || readCart());
    var nodes = document.querySelectorAll("[data-cart-count]");
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = String(count);
      nodes[i].setAttribute("data-count", String(count));
    }
  }

  function money(cents) {
    return "$" + (Math.round(cents) / 100).toFixed(2);
  }

  /* --------------------------------------------------------------- chrome */

  function initNav() {
    var button = document.querySelector(".menu-button");
    var nav = document.getElementById("primary-nav");
    if (!button || !nav) return;
    var header = document.querySelector(".site-header");
    // The menu hangs off the header (CSS: top: 100%), so it follows the header
    // as the page scrolls. Only its height needs the header's live position,
    // so the last link stays reachable whether the sale bar is showing or not.
    function fitMenu() {
      if (!header || !nav.classList.contains("nav-open")) return;
      var top = Math.max(0, Math.round(header.getBoundingClientRect().bottom));
      nav.style.maxHeight = "calc(100dvh - " + top + "px)";
    }
    window.addEventListener("scroll", fitMenu, { passive: true });
    window.addEventListener("resize", fitMenu);
    button.addEventListener("click", function () {
      var open = nav.classList.toggle("nav-open");
      if (open) {
        nav.scrollTop = 0;
        fitMenu();
      }
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        nav.classList.remove("nav-open");
        button.setAttribute("aria-expanded", "false");
      }
    });
    // The Forms menu closes when she clicks or tabs away from it, or presses Escape.
    var menus = nav.querySelectorAll(".nav-menu");
    function closeMenus(except) {
      Array.prototype.forEach.call(menus, function (menu) { if (menu !== except) menu.open = false; });
    }
    document.addEventListener("click", function (event) { closeMenus(event.target.closest && event.target.closest(".nav-menu")); });
    document.addEventListener("focusin", function (event) { closeMenus(event.target.closest && event.target.closest(".nav-menu")); });
    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      closeMenus(null);
      // Escape also closes the phone menu and hands focus back to its button.
      if (nav.classList.contains("nav-open")) {
        nav.classList.remove("nav-open");
        button.setAttribute("aria-expanded", "false");
        button.focus();
      }
    });
  }

  var toastTimer = null;
  function showToast(name) {
    var existing = document.querySelector(".cart-toast");
    if (existing) existing.remove();
    var toast = document.createElement("div");
    toast.className = "cart-toast";
    toast.setAttribute("role", "status");
    var label = document.createElement("span");
    label.textContent = name + " added to your bag";
    var link = document.createElement("a");
    link.href = "/cart";
    link.textContent = "View bag";
    toast.appendChild(label);
    toast.appendChild(link);
    document.body.appendChild(toast);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.remove(); }, 4000);
  }

  /* ----------------------------------------------------------- add to cart */

  function initAddButtons() {
    document.addEventListener("click", function (event) {
      var button = event.target.closest("[data-add-to-cart]");
      if (!button || button.disabled) return;
      event.preventDefault();

      var id = button.getAttribute("data-add-to-cart");
      var qty = 1;
      if (button.hasAttribute("data-use-qty")) {
        var value = document.querySelector("[data-qty-value]");
        qty = value ? parseInt(value.textContent, 10) || 1 : 1;
      }
      addToCart(id, qty);
      showToast(button.getAttribute("data-name") || "Item");
    });
  }

  /* --------------------------------------------------------- product page */

  function initProductGallery() {
    var root = document.querySelector("[data-product-gallery]");
    if (!root) return;

    var mainImg = root.querySelector("[data-gallery-main]");
    var thumbs = Array.prototype.slice.call(root.querySelectorAll("[data-gallery-thumb]"));
    var images = thumbs.length
      ? thumbs.map(function (thumb) { return thumb.getAttribute("data-gallery-thumb"); })
      : (mainImg ? [mainImg.getAttribute("src")] : []);
    if (!images.length) return;

    var lightbox = document.querySelector("[data-gallery-lightbox]");
    var lightboxImg = lightbox && lightbox.querySelector("[data-gallery-lightbox-img]");
    var current = 0;

    function setActive(index) {
      current = (index + images.length) % images.length;
      if (mainImg) mainImg.src = images[current];
      thumbs.forEach(function (thumb, i) { thumb.classList.toggle("active", i === current); });
      if (lightboxImg) lightboxImg.src = images[current];
    }

    thumbs.forEach(function (thumb, index) {
      thumb.addEventListener("click", function () { setActive(index); });
    });

    function openLightbox() {
      if (!lightbox || !lightbox.showModal) return;
      setActive(current);
      lightbox.showModal();
    }

    if (mainImg) mainImg.addEventListener("click", openLightbox);
    var zoomButton = root.querySelector("[data-gallery-zoom]");
    if (zoomButton) zoomButton.addEventListener("click", openLightbox);

    if (lightbox) {
      var closeButton = lightbox.querySelector("[data-gallery-close]");
      if (closeButton) closeButton.addEventListener("click", function () { lightbox.close(); });

      // A click that lands on the <dialog> element itself (not something
      // inside it) is a click on the backdrop — same pattern as the
      // routine dialogs.
      lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) lightbox.close();
      });

      var prevButton = lightbox.querySelector("[data-gallery-prev]");
      if (prevButton) prevButton.addEventListener("click", function () { setActive(current - 1); });
      var nextButton = lightbox.querySelector("[data-gallery-next]");
      if (nextButton) nextButton.addEventListener("click", function () { setActive(current + 1); });

      lightbox.addEventListener("keydown", function (event) {
        if (event.key === "ArrowLeft") setActive(current - 1);
        if (event.key === "ArrowRight") setActive(current + 1);
      });
    }
  }

  function initProductPage() {
    var value = document.querySelector("[data-qty-value]");
    if (value) {
      document.addEventListener("click", function (event) {
        var step = event.target.closest("[data-qty-step]");
        if (!step) return;
        var next = (parseInt(value.textContent, 10) || 1) + parseInt(step.getAttribute("data-qty-step"), 10);
        value.textContent = String(Math.min(Math.max(next, 1), MAX_QTY));
      });
    }

    var variations = window.__PRODUCT_VARIATIONS__;
    if (!variations) return;
    var addButton = document.querySelector("[data-add-to-cart][data-use-qty]");
    var priceDisplay = document.querySelector("[data-price-display]");

    document.addEventListener("click", function (event) {
      var choice = event.target.closest("[data-variation]");
      if (!choice || choice.disabled) return;
      var id = choice.getAttribute("data-variation");
      var siblings = document.querySelectorAll("[data-variation]");
      for (var i = 0; i < siblings.length; i++) {
        siblings[i].classList.remove("active");
        siblings[i].setAttribute("aria-pressed", "false");
      }
      choice.classList.add("active");
      choice.setAttribute("aria-pressed", "true");
      if (variations[id] && variations[id].image) showVariationImage(variations[id].image);
      if (addButton) addButton.setAttribute("data-add-to-cart", id);
      // price is server-built markup from catalog numbers only.
      if (priceDisplay && variations[id]) priceDisplay.innerHTML = variations[id].price;
      var saleDisplay = document.querySelector("[data-sale-display]");
      if (saleDisplay && variations[id]) {
        saleDisplay.textContent = variations[id].sale;
        saleDisplay.hidden = !variations[id].sale;
      }
    });
  }

  // Point the gallery at a shade's own photo. Going through the thumbnail
  // keeps the gallery's active state and lightbox position in step.
  function showVariationImage(src) {
    var thumbs = document.querySelectorAll("[data-gallery-thumb]");
    for (var i = 0; i < thumbs.length; i++) {
      if (thumbs[i].getAttribute("data-gallery-thumb") === src) {
        thumbs[i].click();
        var strip = thumbs[i].parentNode;
        if (strip && strip.scrollWidth > strip.clientWidth) {
          strip.scrollLeft = thumbs[i].offsetLeft - strip.offsetLeft - 8;
        }
        return;
      }
    }
    var main = document.querySelector("[data-gallery-main]");
    if (main) main.src = src;
  }

  /* -------------------------------------------------- ingredient review */

  function initProductInsights() {
    var root = document.querySelector("[data-ingredient-review]");
    if (!root) return;

    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(root.querySelectorAll('[role="tabpanel"]'));
    if (!tabs.length || !panels.length) return;

    function activate(tab, moveFocus) {
      tabs.forEach(function (item) {
        var selected = item === tab;
        item.setAttribute("aria-selected", selected ? "true" : "false");
        item.setAttribute("tabindex", selected ? "0" : "-1");
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.id !== tab.getAttribute("aria-controls");
      });
      if (moveFocus) tab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () { activate(tab, false); });
      tab.addEventListener("keydown", function (event) {
        var nextIndex = null;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = tabs.length - 1;
        if (nextIndex === null) return;
        event.preventDefault();
        activate(tabs[nextIndex], true);
      });
    });
  }

  /* ------------------------------------------------------------ sharing */

  function flashShareLabel(button, text) {
    var label = button.querySelector("[data-routine-share-label], [data-share-label]") || button;
    if (!button.hasAttribute("data-label")) button.setAttribute("data-label", label.textContent);
    label.textContent = text;
    button.classList.add("is-copied");
    clearTimeout(button._shareTimer);
    button._shareTimer = setTimeout(function () {
      label.textContent = button.getAttribute("data-label");
      button.classList.remove("is-copied");
    }, 2500);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      (document.querySelector("dialog[open]") || document.body).appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (error) { ok = false; }
      area.remove();
      if (ok) resolve(); else reject(new Error("copy failed"));
    });
  }

  // Phones (and Safari on Mac) open the system share sheet; everywhere
  // else the link is copied and the button says so.
  function shareLink(button, url, title, text) {
    var data = { title: title || document.title, text: text || "", url: url };
    if (navigator.share && (!navigator.canShare || navigator.canShare(data))) {
      navigator.share(data).catch(function (error) {
        if (error && error.name === "AbortError") return;
        copyText(url).then(function () { flashShareLabel(button, "Link copied"); });
      });
      return;
    }
    copyText(url).then(
      function () { flashShareLabel(button, "Link copied"); },
      function () { window.prompt("Copy this link:", url); }
    );
  }

  /* --------------------------------------------------------- routines */

  // Routines render as plain shop-style tiles; clicking one opens a native
  // <dialog> popout with the full routine — products shown as their own
  // shop-style cards (checked by default), a live total, and Add to Bag,
  // which adds the checked items into the same flat cart used everywhere
  // else on the site.
  function initRoutines() {
    var openers = Array.prototype.slice.call(document.querySelectorAll("[data-routine-open]"));
    var dialogs = Array.prototype.slice.call(document.querySelectorAll("[data-routine-dialog]"));
    if (!openers.length || !dialogs.length) return;

    function totalFor(dialog) {
      var boxes = Array.prototype.slice.call(dialog.querySelectorAll("[data-routine-item]:checked"));
      return boxes.reduce(function (sum, box) {
        return sum + (parseInt(box.getAttribute("data-price"), 10) || 0);
      }, 0);
    }

    // Buying the whole routine, not just some of it — sold-out items don't
    // count against that, since they were never a choice to begin with.
    // The Skin Audit opt-in only stays available while this holds.
    function isFullBundle(dialog) {
      var boxes = Array.prototype.slice.call(dialog.querySelectorAll("[data-routine-item]:not(:disabled)"));
      return boxes.length > 0 && boxes.every(function (box) { return box.checked; });
    }

    // Locks the Skin Audit checkbox off (grayed, unchecked, read-only) the
    // moment the routine stops being the full bundle, and hands it back —
    // reset to its checked-by-default state — the moment it is again.
    function updateAuditCheckbox(dialog) {
      var box = dialog.querySelector("[data-routine-audit-checkbox]");
      if (!box) return;
      var eligible = isFullBundle(dialog);
      box.disabled = !eligible;
      box.checked = eligible;
    }

    function closePopovers(exceptEl) {
      var open = Array.prototype.slice.call(document.querySelectorAll("[data-routine-more-popover]:not([hidden])"));
      open.forEach(function (popover) {
        if (popover !== exceptEl) popover.hidden = true;
      });
    }

    // While a routine is open, the address bar shows its own link
    // (/routines/<slug>), so copying the address gives a link that reopens
    // it. Closing puts back the page's own address.
    var addressBeforeOpen = null;

    function openRoutine(dialog) {
      if (!dialog) return;
      if (dialog.showModal && !dialog.open) dialog.showModal();
      updateAuditCheckbox(dialog);
      var routinePath = dialog.getAttribute("data-routine-path");
      if (routinePath && window.history && history.replaceState && location.pathname !== routinePath) {
        addressBeforeOpen = location.pathname + location.search + location.hash;
        history.replaceState(history.state, "", routinePath);
      }
    }

    dialogs.forEach(function (dialog) {
      dialog.addEventListener("close", function () {
        var routinePath = dialog.getAttribute("data-routine-path");
        if (!window.history || !history.replaceState || location.pathname !== routinePath) return;
        history.replaceState(history.state, "", addressBeforeOpen || "/#routines");
        addressBeforeOpen = null;
      });
    });

    function routineUrl(dialog) {
      return location.origin + (dialog.getAttribute("data-routine-path") || "/");
    }

    function shareRoutine(button) {
      var dialog = button.closest("[data-routine]");
      if (!dialog) return;
      shareLink(button, routineUrl(dialog), button.getAttribute("data-share-title"), button.getAttribute("data-share-text"));
    }

    // Arriving from a routine link opens that routine straight away.
    var linked = location.pathname.match(/^\/routines\/([a-z0-9-]+)$/);
    if (linked) openRoutine(document.getElementById("routine-" + linked[1]));

    document.addEventListener("click", function (event) {
      var moreButton = event.target.closest("[data-routine-more]");
      if (moreButton) {
        var card = moreButton.closest(".routine-product-card");
        var popover = card && card.querySelector("[data-routine-more-popover]");
        closePopovers(popover);
        if (popover) popover.hidden = !popover.hidden;
        return;
      }

      // A click inside an open popover would otherwise be forwarded by its
      // parent <label> to the checkbox it wraps — swallow it here so
      // reading the full description never toggles selection.
      if (event.target.closest("[data-routine-more-popover]")) {
        event.preventDefault();
        return;
      }

      closePopovers();

      var opener = event.target.closest("[data-routine-open]");
      if (opener) {
        openRoutine(document.getElementById("routine-" + opener.getAttribute("data-routine-open")));
        return;
      }

      var shareButton = event.target.closest("[data-routine-share]");
      if (shareButton) {
        shareRoutine(shareButton);
        return;
      }

      var closer = event.target.closest("[data-routine-close]");
      if (closer) {
        var toClose = closer.closest("dialog");
        if (toClose) toClose.close();
        return;
      }

      // A click that lands on the <dialog> element itself (not something
      // inside it) is a click on the backdrop area — dialogs have no
      // padding of their own, so this only fires outside the content box.
      if (event.target.tagName === "DIALOG" && event.target.hasAttribute("open")) {
        event.target.close();
        return;
      }

      var addButton = event.target.closest("[data-routine-add]");
      if (addButton) {
        var routineDialog = addButton.closest("[data-routine]");
        var checked = Array.prototype.slice.call(routineDialog.querySelectorAll("[data-routine-item]:checked"));
        if (!checked.length) return;
        checked.forEach(function (box) { addToCart(box.value, 1); });
        showToast(checked.length === 1 ? "1 item" : checked.length + " items");
        if (routineDialog.close) routineDialog.close();
      }
    });

    document.addEventListener("change", function (event) {
      var box = event.target.closest("[data-routine-item]");
      if (!box) return;
      var dialog = box.closest("[data-routine]");
      if (!dialog) return;
      var total = dialog.querySelector("[data-routine-total]");
      if (total) total.textContent = money(totalFor(dialog));
      updateAuditCheckbox(dialog);
    });
  }

  /* ------------------------------------------------------------ shop page */

  // Every pill is a real link (/shop/<category-slug>, /shop/routines), so
  // the page arrives with the right pill already picked. Here a tap switches
  // the view in place and moves the address to the pill's link, so the
  // address can be copied or shared, and Back/Forward step through the pills.
  function initShopFilters() {
    var grid = document.querySelector("[data-product-grid]");
    if (!grid) return;

    var items = Array.prototype.slice.call(grid.querySelectorAll("[data-product-item]"));
    var pills = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
    var routinesPill = document.querySelector("[data-view-routines]");
    var allPills = pills.concat(routinesPill ? [routinesPill] : []);
    var routinesPanel = document.querySelector("[data-shop-routines]");
    var search = document.getElementById("shop-search-input");
    var searchWrap = document.querySelector(".shop-search");
    var countLabel = document.querySelector("[data-shop-count]");
    var emptyState = document.querySelector("[data-shop-empty]");
    var shareButton = document.querySelector("[data-shop-share]");
    var activeFilter = "all";

    function apply() {
      var term = (search && search.value || "").trim().toLowerCase();
      var visible = 0;

      items.forEach(function (item) {
        var matchesCategory = activeFilter === "all" || item.getAttribute("data-category") === activeFilter;
        // Search looks at the name first, then the category and description,
        // so "acne" finds the acne products, not only ones with acne in the name.
        var haystack = item.getAttribute("data-search") || item.getAttribute("data-name");
        var matchesTerm = !term || haystack.indexOf(term) !== -1;
        var show = matchesCategory && matchesTerm;
        item.hidden = !show;
        if (show) visible++;
      });

      if (countLabel) countLabel.textContent = visible + " product" + (visible === 1 ? "" : "s");
      if (emptyState) emptyState.hidden = visible !== 0;
      grid.hidden = visible === 0;
    }

    // Routines aren't a Square category — they're curated multi-product
    // bundles — so picking them swaps the whole view instead of filtering
    // the flat product grid.
    function showProducts() {
      if (routinesPanel) routinesPanel.hidden = true;
      if (countLabel) countLabel.hidden = false;
      if (searchWrap) searchWrap.hidden = false;
      apply();
    }

    function showRoutines() {
      grid.hidden = true;
      if (emptyState) emptyState.hidden = true;
      if (countLabel) countLabel.hidden = true;
      if (searchWrap) searchWrap.hidden = true;
      if (routinesPanel) routinesPanel.hidden = false;
    }

    function pillForPath(pathname) {
      var slug = (pathname.match(/^\/shop\/([^\/?#]+)/) || [])[1] || "";
      return allPills.filter(function (pill) { return pill.getAttribute("data-slug") === slug; })[0] || pills[0];
    }

    function pick(pill) {
      if (!pill) return;
      allPills.forEach(function (other) {
        other.classList.remove("active");
        other.setAttribute("aria-current", "false");
      });
      pill.classList.add("active");
      pill.setAttribute("aria-current", "page");
      var title = pill.getAttribute("data-title");
      if (title) document.title = title + " · Skin by Laura Lo";
      if (pill === routinesPill) {
        showRoutines();
      } else {
        activeFilter = pill.getAttribute("data-filter");
        showProducts();
      }
      revealPill(pill);
    }

    // On phones the pill row scrolls sideways; keep the picked pill in view,
    // including when a shared link opens on a pill far down the row.
    function revealPill(pill) {
      var row = pill && pill.parentElement;
      if (!row || row.scrollWidth <= row.clientWidth) return;
      var left = pill.getBoundingClientRect().left - row.getBoundingClientRect().left + row.scrollLeft;
      if (left < row.scrollLeft || left + pill.offsetWidth > row.scrollLeft + row.clientWidth) {
        row.scrollLeft = left - 15;
      }
    }

    allPills.forEach(function (pill) {
      pill.addEventListener("click", function (event) {
        // Cmd/Ctrl-click and middle-click still open the link in a new tab.
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
        event.preventDefault();
        var path = pill.getAttribute("href");
        if (window.history && history.pushState && location.pathname !== path) {
          history.pushState({ shopPath: path }, "", path + location.hash);
        }
        pick(pill);
      });
    });

    window.addEventListener("popstate", function () {
      if (location.pathname === "/shop" || location.pathname.indexOf("/shop/") === 0) {
        pick(pillForPath(location.pathname));
      }
    });

    if (search) search.addEventListener("input", apply);

    // The page arrives with the pill already picked; this only syncs the
    // script's own state (and covers a cached copy of an older page).
    var initial = allPills.filter(function (pill) { return pill.classList.contains("active"); })[0];
    if (initial && initial !== routinesPill) activeFilter = initial.getAttribute("data-filter");
    if (initial && search && search.value) apply();
    revealPill(initial);

    if (shareButton) shareButton.addEventListener("click", function () {
      var active = allPills.filter(function (pill) { return pill.classList.contains("active"); })[0];
      var path = active ? active.getAttribute("href") : "/shop";
      var name = active && active !== pills[0] ? active.textContent.trim() : "";
      shareLink(shareButton, location.origin + path,
        (name ? name + " · " : "") + "Skin by Laura Lo",
        name ? name + " hand-picked by Laura Lo." : "Skincare hand-picked by Laura Lo.");
    });

    var reset = document.querySelector("[data-shop-reset]");
    if (reset) reset.addEventListener("click", function () {
      if (search) search.value = "";
      if (pills[0] && location.pathname !== "/shop" && window.history && history.pushState) {
        history.pushState({ shopPath: "/shop" }, "", "/shop");
      }
      pick(pills[0]);
    });
  }

  /* ----------------------------------------------------------- sale banner */

  // The banner scrolls on its own, so it needs a way to stop it (WCAG 2.2.2).
  // Hover and focus pause it too; reduced-motion visitors get a still line.
  function initPromo() {
    var promo = document.querySelector("[data-promo]");
    var pause = promo && promo.querySelector("[data-promo-pause]");
    if (!pause) return;
    pause.hidden = false;
    pause.addEventListener("click", function () {
      var paused = promo.classList.toggle("is-paused");
      pause.setAttribute("aria-pressed", paused ? "true" : "false");
    });
  }

  /* --------------------------------------------------------- hero depth */

  /* Parallax between the frame, the subject and the shadow. Each layer moves
     by its own depth factor, which is what sells "in front of" rather than
     "on top of". Pointer only — no scroll work, so nothing fights the reader. */
  function initHero() {
    var stage = document.querySelector("[data-hero-stage]");
    var layers = document.querySelector("[data-hero-layers]");
    var foreground = document.querySelector("[data-hero-foreground]");
    if (!stage || !layers || !foreground) return;

    var kids = Array.prototype.slice.call(stage.querySelectorAll("[data-depth]"));
    var resultCards = Array.prototype.slice.call(stage.querySelectorAll("[data-hero-result]"));
    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var raf = null, tx = 0, ty = 0;
    var orbitRaf = null;
    var orbitElapsed = 0;
    var orbitLastNow = null;
    var resultViewer = document.querySelector("[data-result-viewer]");
    var viewerImage = resultViewer && resultViewer.querySelector("[data-result-viewer-image]");
    var hoveredCard = null, focusedCard = null, pressedCard = null;
    var hoverTimer = null, viewerTrigger = null;
    var dismissPointer = null, lastPointer = { x: 0, y: 0 };
    var restoringFocus = false;
    var resultImages = [];
    try {
      resultImages = JSON.parse(stage.getAttribute("data-result-images") || "[]");
    } catch (_) {
      resultImages = [];
    }
    var nextResultIndex = resultImages.length ? resultCards.length % resultImages.length : 0;
    var resultSlots = resultCards.map(function (card, index) {
      var slot = parseInt(card.getAttribute("data-result-slot") || index, 10);
      return {
        card: card,
        phase: slot * Math.PI,
        // Slot 1 begins at the rear. Mark that rear crossing as handled so
        // its initial image is the next one viewers see, not skipped.
        lastRearCycle: slot === 0 ? -1 : 0,
      };
    });

    resultImages.forEach(function (image) {
      if (!image || !image.src) return;
      var preload = new window.Image();
      preload.src = image.src;
    });

    function smoothstep(value) {
      return value * value * (3 - (2 * value));
    }

    function showResult(slot, index) {
      var next = resultImages[index];
      var image = slot.card.querySelector("img");
      if (!next || !image) return;
      image.src = next.src;
      image.alt = next.alt || "";
    }

    /* Both cards stay on the ring's physical plane. At each side crossing the
       card moves between synchronized background and foreground groups, which
       changes its occlusion without perspective pulling it away from the arc. */
    function paintOrbit(angle) {
      var width = stage.getBoundingClientRect().width || 600;
      var baseCardWidth = resultCards[0] ? resultCards[0].offsetWidth : 116;
      var gutter = width < 500 ? 8 : 12;
      var radiusX = Math.min(240, Math.max(64, (width / 2) - (baseCardWidth * .36) - gutter));
      var radiusY = radiusX / 9;
      stage.style.setProperty("--result-radius-x", radiusX.toFixed(1) + "px");

      resultSlots.forEach(function (slot) {
        var card = slot.card;
        var cardAngle = angle + slot.phase;
        var depth = Math.cos(cardAngle);
        var front = depth >= 0;
        var x = Math.sin(cardAngle) * radiusX;
        var y = -depth * radiusY;
        var approach = smoothstep(Math.max(0, Math.min(1, depth)));
        var scale = .72 + (approach * 1.28);
        var revealProgress = Math.max(0, Math.min(1, (depth + .35) / .7));
        var visibility = smoothstep(revealProgress);
        var destination = front ? foreground : layers;

        /* Each slot gets its next complete comparison at the deepest rear
           point, after it has faded to zero and before it emerges again. */
        if (resultImages.length > resultCards.length && cardAngle >= Math.PI) {
          var rearCycle = Math.floor((cardAngle - Math.PI) / (Math.PI * 2));
          if (rearCycle > slot.lastRearCycle) {
            showResult(slot, nextResultIndex);
            nextResultIndex = (nextResultIndex + 1) % resultImages.length;
            slot.lastRearCycle = rearCycle;
          }
        }

        if (card.parentNode !== destination) destination.appendChild(card);

        card.style.setProperty("--orbit-x", x.toFixed(1) + "px");
        card.style.setProperty("--orbit-y", y.toFixed(1) + "px");
        card.style.setProperty("--orbit-z", "-140px");
        card.style.setProperty("--orbit-scale", scale.toFixed(3));
        card.style.setProperty("--orbit-tilt", (-Math.sin(cardAngle) * 3).toFixed(2) + "deg");
        card.style.opacity = visibility.toFixed(3);
        // Invisible cards must never intercept a tap or keyboard focus.
        card.inert = visibility < .05;
        card.style.pointerEvents = visibility < .05 ? "none" : "auto";
        card.style.zIndex = front ? "4" : "1";
        card.setAttribute("data-orbit-side", front ? "front" : "back");
      });
    }

    function orbitFrame(now) {
      if (orbitLastNow !== null) orbitElapsed += Math.min(now - orbitLastNow, 64);
      orbitLastNow = now;
      // One unhurried revolution every 18 seconds; angle zero is the front.
      paintOrbit((orbitElapsed / 18000) * Math.PI * 2);
      orbitRaf = requestAnimationFrame(orbitFrame);
    }

    paintOrbit(0);
    if (!reducedMotion) orbitRaf = requestAnimationFrame(orbitFrame);

    function syncOrbitPlayback() {
      var paused = reducedMotion || document.hidden || hoveredCard || focusedCard || pressedCard || (resultViewer && resultViewer.open);
      if (paused) {
        if (orbitRaf !== null) cancelAnimationFrame(orbitRaf);
        orbitRaf = null;
        // Resume from this exact angle; time spent reading is not orbit time.
        orbitLastNow = null;
      } else if (orbitRaf === null) {
        orbitRaf = requestAnimationFrame(orbitFrame);
      }
    }

    function clearHoverTimer() {
      window.clearTimeout(hoverTimer);
      hoverTimer = null;
    }

    function openResult(card) {
      var image = card.querySelector("img");
      if (!image || !resultViewer || !resultViewer.showModal || resultViewer.open) return;
      clearHoverTimer();
      viewerTrigger = card.querySelector("[data-result-open]");
      viewerImage.src = image.currentSrc || image.src;
      viewerImage.alt = image.alt;
      resultViewer.showModal();
      document.documentElement.classList.add("result-viewer-open");
      syncOrbitPlayback();
    }

    resultCards.forEach(function (card) {
      var trigger = card.querySelector("[data-result-open]");
      if (!trigger) return;
      trigger.addEventListener("pointerenter", function (event) {
        if (event.pointerType !== "mouse" || dismissPointer || (resultViewer && resultViewer.open)) return;
        lastPointer = { x: event.clientX, y: event.clientY };
        hoveredCard = card;
        syncOrbitPlayback();
        clearHoverTimer();
        // A brief intentional hover opens the same viewer as a click or tap.
        hoverTimer = window.setTimeout(function () { openResult(card); }, 350);
      });
      trigger.addEventListener("pointerleave", function () {
        clearHoverTimer();
        if (hoveredCard === card) hoveredCard = null;
        syncOrbitPlayback();
      });
      trigger.addEventListener("pointerdown", function () {
        pressedCard = card;
        syncOrbitPlayback();
      });
      trigger.addEventListener("click", function () { openResult(card); });
      trigger.addEventListener("focus", function () {
        if (!restoringFocus && trigger.matches(":focus-visible")) {
          focusedCard = card;
          syncOrbitPlayback();
        }
      });
      trigger.addEventListener("blur", function () {
        if (focusedCard === card) focusedCard = null;
        syncOrbitPlayback();
      });
    });

    function releaseCard() {
      pressedCard = null;
      syncOrbitPlayback();
    }
    window.addEventListener("pointerup", releaseCard);
    window.addEventListener("pointercancel", releaseCard);
    window.addEventListener("pointermove", function (event) {
      if (event.pointerType !== "mouse") return;
      lastPointer = { x: event.clientX, y: event.clientY };
      // Closing must not immediately reopen the card under a stationary mouse.
      if (dismissPointer && Math.hypot(event.clientX - dismissPointer.x, event.clientY - dismissPointer.y) > 12) dismissPointer = null;
    }, { passive: true });

    if (resultViewer) {
      resultViewer.querySelector("[data-result-close]").addEventListener("click", function () { resultViewer.close(); });
      var backdropPress = false;
      resultViewer.addEventListener("pointerdown", function (event) { backdropPress = event.target === resultViewer; });
      resultViewer.addEventListener("click", function (event) {
        if (backdropPress && event.target === resultViewer) resultViewer.close();
        backdropPress = false;
      });
      resultViewer.addEventListener("close", function () {
        clearHoverTimer();
        document.documentElement.classList.remove("result-viewer-open");
        dismissPointer = lastPointer;
        hoveredCard = focusedCard = pressedCard = null;
        restoringFocus = true;
        if (viewerTrigger) viewerTrigger.focus({ preventScroll: true });
        restoringFocus = false;
        syncOrbitPlayback();
      });
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) clearHoverTimer();
      syncOrbitPlayback();
    });
    syncOrbitPlayback();

    if (reducedMotion) return;

    function apply() {
      raf = null;
      var tilt = "rotateY(" + (tx * 9).toFixed(2) + "deg) rotateX(" + (-ty * 7).toFixed(2) + "deg)";
      layers.style.transform = tilt;
      foreground.style.transform = tilt;
      kids.forEach(function (el, i) {
        var depth = parseFloat(el.getAttribute("data-depth") || "0");
        if (!depth) return;
        // Custom properties, not style.translate — several layers use
        // translate for centring and would be knocked out of position.
        el.style.setProperty("--px", (tx * depth * 5).toFixed(1) + "px");
        el.style.setProperty("--py", (ty * depth * 4).toFixed(1) + "px");
      });
    }

    window.addEventListener("pointermove", function (event) {
      if (event.pointerType && event.pointerType !== "mouse") return;
      if (hoveredCard || pressedCard || (resultViewer && resultViewer.open)) return;
      var box = stage.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, (event.clientX - (box.left + box.width / 2)) / (box.width || 1)));
      ty = Math.max(-1, Math.min(1, (event.clientY - (box.top + box.height / 2)) / (box.height || 1)));
      layers.classList.add("is-tracking");
      foreground.classList.add("is-tracking");
      if (!raf) raf = requestAnimationFrame(apply);
    }, { passive: true });

    window.addEventListener("pointerleave", function () {
      layers.classList.remove("is-tracking");
      foreground.classList.remove("is-tracking");
      layers.style.transform = "";
      foreground.style.transform = "";
      kids.forEach(function (el) {
        el.style.removeProperty("--px");
        el.style.removeProperty("--py");
      });
    });
  }

  /* ----------------------------------------------------------- 3D tilt */

  /* Cards rotate toward the pointer. Skipped entirely for reduced-motion,
     for coarse pointers (a phone has no hover), and on the cart, which
     stays deliberately calm while someone is trying to pay. */
  function initTilt() {
    if (!window.matchMedia) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (document.querySelector("[data-cart-root]")) return;

    var MAX = 6;   // degrees — past this it reads as a gimmick
    var LIFT = 10; // px

    document.addEventListener("pointermove", function (event) {
      var card = event.target.closest(".product-card");
      if (!card) return;
      var box = card.getBoundingClientRect();
      var px = (event.clientX - box.left) / box.width - 0.5;
      var py = (event.clientY - box.top) / box.height - 0.5;
      card.classList.add("is-tilting");
      card.style.transform =
        "rotateY(" + (px * MAX * 2).toFixed(2) + "deg) rotateX(" +
        (-py * MAX * 2).toFixed(2) + "deg) translateZ(" + LIFT + "px)";
    });

    document.addEventListener("pointerleave", function (event) {
      var card = event.target && event.target.closest && event.target.closest(".product-card");
      if (!card) return;
      card.classList.remove("is-tilting");
      card.style.transform = "";
    }, true);
  }

  /* ------------------------------------------------------------ cart page */

  function initCartPage() {
    var root = document.querySelector("[data-cart-root]");
    if (!root) return;

    var rules = window.__CART_RULES__ || {};
    var fulfillment = rules.pickupEnabled && !rules.shippingEnabled ? "pickup" : "shipping";
    var catalog = null;

    function emptyMarkup() {
      var template = document.querySelector("[data-cart-empty-template]");
      return template ? template.innerHTML : "<p>Your bag is empty.</p>";
    }

    function lineFor(item) {
      var entry = catalog && catalog[item.id];
      if (!entry) return null;
      return {
        item: item,
        entry: entry,
        total: entry.priceCents * item.qty,
        regularTotal: (entry.regularPriceCents || entry.priceCents) * item.qty,
      };
    }

    function render() {
      var cart = readCart();
      if (!cart.length) { root.innerHTML = emptyMarkup(); return; }

      var lines = cart.map(lineFor).filter(Boolean);
      if (!lines.length) { root.innerHTML = emptyMarkup(); return; }

      var subtotal = lines.reduce(function (total, line) { return total + line.total; }, 0);
      // An in-studio treatment package has nothing to ship or collect, so it
      // stays out of the shipping fee and the free-shipping threshold. The
      // server applies the same rule when it builds the checkout.
      var saved = lines.reduce(function (total, line) { return total + Math.max(line.regularTotal - line.total, 0); }, 0);
      var shippable = lines.filter(function (line) { return !line.entry.noShipping; });
      var needsDelivery = shippable.length > 0;
      var shipSubtotal = shippable.reduce(function (total, line) { return total + line.total; }, 0);
      var shipping = 0;
      if (needsDelivery && fulfillment === "shipping" && rules.shippingEnabled) {
        var threshold = rules.freeShippingThresholdCents || 0;
        shipping = (threshold > 0 && shipSubtotal >= threshold) ? 0 : (rules.shippingFeeCents || 0);
      }

      var rowsHtml = lines.map(function (line) {
        var entry = line.entry;
        var image = entry.image
          ? '<img src="' + escapeAttr(entry.image) + '" alt="' + escapeAttr(entry.name) + '" />'
          : '<div class="product-image-fallback">' + escapeHtml(entry.name) + "</div>";
        return '' +
          '<div class="cart-row">' +
            '<div class="cart-image">' + image + "</div>" +
            '<div class="cart-item-info">' +
              '<p class="product-category">' + escapeHtml(entry.category || "") + "</p>" +
              "<h2>" + escapeHtml(entry.name) + "</h2>" +
              (entry.variationName ? "<p>" + escapeHtml(entry.variationName) + "</p>" : "") +
              '<div class="quantity-control">' +
                '<button type="button" data-line-step="-1" data-id="' + escapeAttr(line.item.id) + '" aria-label="Decrease quantity">&#8722;</button>' +
                "<span>" + line.item.qty + "</span>" +
                '<button type="button" data-line-step="1" data-id="' + escapeAttr(line.item.id) + '" aria-label="Increase quantity">+</button>' +
              "</div>" +
            "</div>" +
            '<div class="cart-item-end">' +
              "<strong>" +
                (line.regularTotal > line.total
                  ? '<s class="price-regular">' + money(line.regularTotal) + "</s> "
                  : "") +
                money(line.total) +
              "</strong>" +
              '<button type="button" data-line-remove="' + escapeAttr(line.item.id) + '">Remove</button>' +
            "</div>" +
          "</div>";
      }).join("");

      var fulfilHtml = "";
      if (!needsDelivery) {
        fulfilHtml = '<p class="cart-no-delivery">Nothing to ship. Laura will contact you to schedule your treatments in the Tampa studio.</p>';
      } else if (rules.shippingEnabled || rules.pickupEnabled) {
        fulfilHtml =
          '<fieldset class="fulfillment-options">' +
            "<legend>How would you like it?</legend>" +
            (rules.shippingEnabled
              ? '<label class="' + (fulfillment === "shipping" ? "selected" : "") + '">' +
                  '<input type="radio" name="fulfillment" value="shipping"' + (fulfillment === "shipping" ? " checked" : "") + " />" +
                  "<span><strong>Ship to me</strong><small>U.S. delivery</small></span>" +
                  "<span>" + (shipping === 0 && fulfillment === "shipping" ? "Free" : money(rules.shippingFeeCents || 0)) + "</span>" +
                "</label>"
              : "") +
            (rules.pickupEnabled
              ? '<label class="' + (fulfillment === "pickup" ? "selected" : "") + '">' +
                  '<input type="radio" name="fulfillment" value="pickup"' + (fulfillment === "pickup" ? " checked" : "") + " />" +
                  "<span><strong>Pick up in Tampa</strong><small>307 South Boulevard, Suite D</small></span>" +
                  "<span>Free</span>" +
                "</label>"
              : "") +
          "</fieldset>";
      }

      var progressHtml = "";
      var threshold = rules.freeShippingThresholdCents || 0;
      if (needsDelivery && fulfillment === "shipping" && rules.shippingEnabled && threshold > 0) {
        var subtotalForShipping = shipSubtotal;
        var pct = Math.min(100, Math.round((subtotalForShipping / threshold) * 100));
        progressHtml =
          '<div class="shipping-progress">' +
            '<div><span style="width:' + pct + '%"></span></div>' +
            "<p>" + (subtotalForShipping >= threshold
              ? "You&#8217;ve earned free U.S. shipping."
              : money(threshold - subtotalForShipping) + " away from free U.S. shipping.") + "</p>" +
          "</div>";
      }

      root.innerHTML =
        '<div class="cart-layout">' +
          "<div>" + rowsHtml +
            '<a class="text-link continue-shopping" href="/shop">Continue shopping <span aria-hidden="true">&#8594;</span></a>' +
          "</div>" +
          '<aside class="cart-summary">' +
            "<h2>Summary</h2>" +
            fulfilHtml +
            progressHtml +
            '<div class="summary-lines">' +
              "<p><span>Subtotal</span><span>" + money(subtotal) + "</span></p>" +
              (needsDelivery
                ? "<p><span>" + (fulfillment === "pickup" ? "Pickup" : "Shipping") + "</span><span>" +
                    (fulfillment === "pickup" ? "Free" : (shipping === 0 ? "Free" : money(shipping))) + "</span></p>"
                : "") +
              "<p><span>Tax</span><span><small>Calculated by Square</small></span></p>" +
              (saved > 0 ? '<p class="summary-saving"><span>You save</span><span>' + money(saved) + "</span></p>" : "") +
              '<p class="summary-total"><span>Total before tax</span><span>' + money(subtotal + shipping) + "</span></p>" +
            "</div>" +
            '<button class="button button-dark checkout-button" type="button" data-checkout>Checkout with Square</button>' +
            '<div class="checkout-error" data-checkout-error hidden></div>' +
            '<div class="secure-note"><p>You&#8217;ll finish payment on Square&#8217;s secure checkout. Card details never touch this site.</p></div>' +
          "</aside>" +
        "</div>";
    }

    function escapeHtml(value) {
      return String(value == null ? "" : value)
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
    function escapeAttr(value) {
      return escapeHtml(value).replace(/"/g, "&quot;");
    }

    root.addEventListener("click", function (event) {
      var step = event.target.closest("[data-line-step]");
      if (step) {
        var id = step.getAttribute("data-id");
        var current = readCart().filter(function (item) { return item.id === id; })[0];
        if (current) setQty(id, current.qty + parseInt(step.getAttribute("data-line-step"), 10));
        return;
      }
      var remove = event.target.closest("[data-line-remove]");
      if (remove) { removeFromCart(remove.getAttribute("data-line-remove")); return; }

      var checkout = event.target.closest("[data-checkout]");
      if (checkout) { startCheckout(checkout); }
    });

    root.addEventListener("change", function (event) {
      if (event.target.name !== "fulfillment") return;
      fulfillment = event.target.value;
      render();
    });

    function startCheckout(button) {
      var errorBox = document.querySelector("[data-checkout-error]");
      var cart = readCart();
      if (!cart.length) return;

      button.disabled = true;
      button.textContent = "Opening Square…";
      if (errorBox) errorBox.hidden = true;

      fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cart, fulfillment: fulfillment }),
      })
        .then(function (response) {
          return response.json().then(function (data) { return { ok: response.ok, data: data }; });
        })
        .then(function (result) {
          if (result.ok && result.data.url) {
            window.location.href = result.data.url;
            return;
          }
          throw new Error(result.data && result.data.message
            ? result.data.message
            : "Checkout is temporarily unavailable. Please try again.");
        })
        .catch(function (error) {
          button.disabled = false;
          button.textContent = "Checkout with Square";
          if (errorBox) {
            errorBox.hidden = false;
            errorBox.textContent = error.message;
          }
        });
    }

    document.addEventListener("cart:change", render);

    fetch("/api/catalog")
      .then(function (response) { return response.json(); })
      .then(function (data) { catalog = data.variations || {}; render(); })
      .catch(function () {
        root.innerHTML = '<div class="empty-cart"><h1>We couldn&#8217;t load your bag</h1>' +
          "<p>Please refresh the page and try again.</p></div>";
      });
  }

  /* ---------------------------------------------------- ingredient checker */

  // "Find a product" on the ingredient checker: matching shop products, with
  // their photos, appear under the box as you type. Without this script the
  // form still submits and the server lists the matches as a page.
  function initCheckerSearch() {
    var input = document.querySelector("[data-checker-search]");
    var box = document.querySelector("[data-checker-suggest]");
    var source = document.querySelector("[data-checker-products]");
    if (!input || !box || !source) return;
    var products = [];
    try { products = JSON.parse(source.textContent) || []; } catch (error) { return; }
    var matches = [];
    var active = -1;

    function escapeHtml(value) {
      return String(value).replace(/[&<>"']/g, function (ch) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
      });
    }

    function close() {
      box.hidden = true;
      input.setAttribute("aria-expanded", "false");
      input.removeAttribute("aria-activedescendant");
      active = -1;
    }

    function highlight(index) {
      var rows = box.querySelectorAll("[data-suggest-row]");
      active = index;
      for (var i = 0; i < rows.length; i++) rows[i].setAttribute("aria-selected", i === index ? "true" : "false");
      if (rows[index]) {
        input.setAttribute("aria-activedescendant", rows[index].id);
        rows[index].scrollIntoView({ block: "nearest" });
      } else {
        input.removeAttribute("aria-activedescendant");
      }
    }

    function render() {
      var words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
      if (!words.length || input.value.trim().length < 2) { close(); return; }
      matches = products.filter(function (product) {
        var name = product.name.toLowerCase();
        return words.every(function (word) { return name.indexOf(word) !== -1; });
      }).slice(0, 8);
      var html = '<p class="checker-suggest-count">' + (matches.length
        ? matches.length + (matches.length === 1 ? " product" : " products")
        : "No products match") + "</p>";
      matches.forEach(function (product, index) {
        html += '<a class="checker-suggest-row" data-suggest-row role="option" aria-selected="false" id="checker-suggest-' + index + '" href="' + escapeHtml(product.url) + '">' +
          (product.image
            ? '<img src="' + escapeHtml(product.image) + '" alt="" width="52" height="60" loading="lazy" />'
            : '<span class="checker-suggest-noimg" aria-hidden="true"></span>') +
          '<span class="checker-suggest-text"><span class="checker-suggest-name">' + escapeHtml(product.name) + "</span>" +
          '<span class="checker-suggest-meta">' + escapeHtml([product.kind, product.price].filter(Boolean).join(" · ")) + "</span></span>" +
          '<span class="checker-tag checker-tag-' + (product.acneSafe ? "help" : "clog") + '">' + (product.acneSafe ? "Acne-safe" : "Pore-clogging") + "</span></a>";
      });
      html += '<p class="checker-suggest-foot">Not here? <a href="/ingredients">Paste its ingredient list</a> instead.</p>';
      box.innerHTML = html;
      box.hidden = false;
      input.setAttribute("aria-expanded", "true");
      active = -1;
    }

    input.addEventListener("input", render);
    input.addEventListener("focus", function () { if (input.value.trim().length >= 2) render(); });
    input.addEventListener("keydown", function (event) {
      if (box.hidden) return;
      if (event.key === "ArrowDown") {
        event.preventDefault();
        highlight(Math.min(active + 1, matches.length - 1));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        highlight(Math.max(active - 1, 0));
      } else if (event.key === "Enter" && active >= 0 && matches[active]) {
        event.preventDefault();
        window.location.href = matches[active].url;
      } else if (event.key === "Escape") {
        close();
      }
    });
    document.addEventListener("click", function (event) {
      if (!box.contains(event.target) && event.target !== input) close();
    });
  }

  /* --------------------------------------------------------- black friday */

  // The Black Friday homepage: the countdown, copying the gift card code on
  // the way to Square's gift card page, the "email me" form and the phone
  // bar at the bottom. Every number and link already works without this.
  function initBlackFriday() {
    // Before and after sliders: drag anywhere on the photo, or use the arrow keys.
    // Also on the everyday treatment package (src/pages/package.js), so these
    // run on any page, not only during the campaign.
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    Array.prototype.forEach.call(document.querySelectorAll("[data-bf-compare]"), function (figure) {
      var frame = figure.querySelector("[data-bf-compare-frame]");
      var range = figure.querySelector("[data-bf-compare-range]");
      if (!frame || !range) return;
      var touched = false;
      var dragging = false;
      function set(percent) {
        var value = Math.max(0, Math.min(100, percent));
        frame.style.setProperty("--pos", value + "%");
        range.value = String(Math.round(value));
      }
      function fromPointer(event) {
        var box = frame.getBoundingClientRect();
        set(((event.clientX - box.left) / box.width) * 100);
      }
      frame.addEventListener("pointerdown", function (event) {
        touched = true;
        dragging = true;
        frame.classList.add("is-dragging");
        if (frame.setPointerCapture) frame.setPointerCapture(event.pointerId);
        fromPointer(event);
      });
      frame.addEventListener("pointermove", function (event) { if (dragging) fromPointer(event); });
      function stop() { dragging = false; frame.classList.remove("is-dragging"); }
      frame.addEventListener("pointerup", stop);
      frame.addEventListener("pointercancel", stop);
      range.addEventListener("input", function () { touched = true; set(Number(range.value)); });

      // Once, when it first comes into view, the line sweeps a little so it
      // reads as something to drag.
      if (reduceMotion || !("IntersectionObserver" in window)) return;
      var watcher = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        watcher.disconnect();
        var stops = [50, 28, 72, 50];
        var start = null;
        var duration = 1800;
        function frameStep(time) {
          if (touched) return;
          if (start === null) start = time;
          var t = Math.min(1, (time - start) / duration);
          var leg = Math.min(stops.length - 2, Math.floor(t * (stops.length - 1)));
          var local = t * (stops.length - 1) - leg;
          var eased = local < .5 ? 2 * local * local : 1 - Math.pow(-2 * local + 2, 2) / 2;
          set(stops[leg] + (stops[leg + 1] - stops[leg]) * eased);
          if (t < 1) requestAnimationFrame(frameStep);
        }
        setTimeout(function () { requestAnimationFrame(frameStep); }, 300);
      }, { threshold: 0.6 });
      watcher.observe(frame);
    });

    var root = document.querySelector("[data-bf]");
    if (!root) return;

    function pad(value) { return value < 10 ? "0" + value : String(value); }
    Array.prototype.forEach.call(root.querySelectorAll("[data-bf-countdown]"), function (clock) {
      var target = Date.parse(clock.getAttribute("data-bf-countdown"));
      // On a preview link the page pretends it is another day; so does the clock.
      var pretend = clock.getAttribute("data-bf-now");
      var offset = pretend ? Date.parse(pretend) - Date.now() : 0;
      var cells = {};
      Array.prototype.forEach.call(clock.querySelectorAll("[data-bf-unit]"), function (cell) {
        cells[cell.getAttribute("data-bf-unit")] = cell;
      });
      function tick() {
        var left = Math.max(0, Math.floor((target - (Date.now() + offset)) / 1000));
        cells.d.textContent = pad(Math.floor(left / 86400));
        cells.h.textContent = pad(Math.floor((left % 86400) / 3600));
        cells.m.textContent = pad(Math.floor((left % 3600) / 60));
        cells.s.textContent = pad(left % 60);
      }
      tick();
      window.setInterval(tick, 1000);
    });

    var canCopy = !!(navigator.clipboard && navigator.clipboard.writeText);
    var note = root.querySelector("[data-bf-copy-note]");
    if (canCopy && note) note.textContent = "Tap Buy and we copy the code for you. Paste it at checkout.";

    // The Copy button next to the code.
    Array.prototype.forEach.call(root.querySelectorAll("[data-bf-copy]"), function (button) {
      if (!canCopy) return;
      button.hidden = false;
      button.addEventListener("click", function () {
        navigator.clipboard.writeText(button.getAttribute("data-bf-copy")).then(function () {
          button.textContent = "Copied";
          window.setTimeout(function () { button.textContent = "Copy"; }, 2000);
        }, function () {});
      });
    });

    // Gift card links: copy the code, then go. The copy gets a moment to
    // finish; the trip to Square's page never waits on it for long.
    Array.prototype.forEach.call(root.querySelectorAll("[data-bf-copy-go]"), function (link) {
      if (!canCopy) return;
      link.addEventListener("click", function (event) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.button) return;
        event.preventDefault();
        var href = link.getAttribute("href");
        var went = false;
        function go() { if (!went) { went = true; window.location.href = href; } }
        if (note) note.textContent = "Code " + link.getAttribute("data-bf-copy-go") + " copied. Paste it at checkout.";
        navigator.clipboard.writeText(link.getAttribute("data-bf-copy-go")).then(function () {
          window.setTimeout(go, 350);
        }, go);
        window.setTimeout(go, 1200);
      });
    });

    // "Email me when it starts", without leaving the page.
    var form = root.querySelector("[data-bf-notify]");
    var done = root.querySelector("[data-bf-notify-done]");
    if (form && window.fetch) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var button = form.querySelector("button");
        var formNote = form.querySelector("[data-bf-notify-note]");
        button.disabled = true;
        fetch(form.getAttribute("action"), {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ email: form.elements.email.value, website: form.elements.website.value }),
        }).then(function (response) {
          return response.json().then(function (data) { return { ok: response.ok && data.ok, data: data }; });
        }).then(function (result) {
          if (result.ok) {
            form.hidden = true;
            if (done) { done.hidden = false; done.focus && done.setAttribute("tabindex", "-1"); done.focus && done.focus(); }
          } else {
            button.disabled = false;
            if (formNote) formNote.textContent = result.data.message || "Something went wrong. Try again.";
          }
        }, function () {
          button.disabled = false;
          if (formNote) formNote.textContent = "Couldn't reach us. Check your connection and try again.";
        });
      });
    }

    // The phone bar appears once the hero has scrolled away.
    var sticky = document.querySelector("[data-bf-sticky]");
    var heroEl = root.querySelector(".bf-hero");
    if (sticky && heroEl && "IntersectionObserver" in window) {
      sticky.classList.add("is-waiting");
      new IntersectionObserver(function (entries) {
        sticky.classList.toggle("is-waiting", entries[0].isIntersecting);
      }).observe(heroEl.querySelector(".bf-jump") || heroEl);
    }
  }

  /* ------------------------------------------------ phone selling extras */

  // Homepage, phones: a Shop / Book bar slides up once the hero is out of view.
  function initHomeSticky() {
    var bar = document.querySelector("[data-home-sticky]");
    var hero = document.querySelector("[data-home-hero]");
    if (!bar || !hero || !("IntersectionObserver" in window)) return;
    new IntersectionObserver(function (entries) {
      var past = !entries[0].isIntersecting && entries[0].boundingClientRect.top < 0;
      bar.classList.toggle("is-visible", past);
      document.body.classList.toggle("has-sticky-bar", past);
    }).observe(hero);
  }

  // Product page, phones: "Add to bag" stays on screen while the main button
  // is out of view. It presses the real button, so quantity and option apply.
  function initBuySticky() {
    var bar = document.querySelector("[data-buy-sticky]");
    var buy = document.querySelector(".product-buy");
    var main = document.querySelector(".product-add");
    if (!bar || !buy || !main) return;
    var price = bar.querySelector("[data-buy-sticky-price]");
    var display = document.querySelector("[data-price-display]");
    var button = bar.querySelector("[data-buy-sticky-add]");
    button.addEventListener("click", function () { main.click(); });
    if (!("IntersectionObserver" in window)) return;
    new IntersectionObserver(function (entries) {
      // Shown whenever the real button is off screen: below the big photo on
      // arrival, or scrolled past while reading.
      var away = !entries[0].isIntersecting;
      if (away && price && display) price.innerHTML = display.innerHTML;
      button.disabled = main.disabled;
      button.textContent = main.textContent.trim();
      bar.classList.toggle("is-visible", away);
      document.body.classList.toggle("has-sticky-bar", away);
    }).observe(buy);
  }

  // Bag: "Add one more?" shows best sellers that aren't in the bag yet.
  function initBagExtras() {
    var section = document.querySelector("[data-bag-extras]");
    if (!section) return;
    var cards = Array.prototype.slice.call(section.querySelectorAll("[data-rail-variation]"));
    var title = section.querySelector("[data-bag-extras-title]");
    function paint() {
      var cart = readCart();
      var inBag = {};
      cart.forEach(function (item) { inBag[item.id] = true; });
      var shown = 0;
      cards.forEach(function (card) {
        var show = !inBag[card.getAttribute("data-rail-variation")] && shown < 6;
        card.hidden = !show;
        if (show) shown++;
      });
      // An empty bag shows the same row as a place to start.
      if (title) title.innerHTML = cart.length ? "Add one <em>more?</em>" : "Start with a <em>best seller</em>";
      section.hidden = !shown;
    }
    paint();
    document.addEventListener("cart:change", paint);
  }

  // The search icon in the phone header opens the shop with search ready.
  // Already on the shop, the icon only changes the #hash and the page does not
  // reload, so the tap itself focuses the box (that also opens the phone keyboard).
  function initShopSearchLink() {
    var input = document.getElementById("shop-search-input");
    if (!input) return;
    function focusSearch() {
      var controls = input.closest(".shop-controls") || input;
      controls.scrollIntoView({ block: "start" });
      input.focus({ preventScroll: true });
    }
    if (location.hash === "#search") focusSearch();
    document.addEventListener("click", function (event) {
      var link = event.target.closest && event.target.closest('a[href$="#search"]');
      if (!link || link.pathname !== location.pathname) return;
      event.preventDefault();
      if (location.hash !== "#search") history.replaceState(null, "", "#search");
      focusSearch();
    });
  }

  /* ---------------------------------------------------------------- boot */

  function init() {
    paintCount();
    initNav();
    initPromo();
    initAddButtons();
    initProductPage();
    initProductGallery();
    initProductInsights();
    initShopFilters();
    initCheckerSearch();
    initRoutines();
    initHero();
    // initTilt() is off: the 3D card tilt read as a gimmick next to real
    // skincare brands (Dec 2026 polish pass).
    initCartPage();
    initBlackFriday();
    initHomeSticky();
    initBuySticky();
    initBagExtras();
    initShopSearchLink();
    if (window.__CLEAR_CART__) writeCart([]);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
`;

