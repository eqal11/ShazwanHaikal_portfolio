/* =========================================================
   Portfolio behaviour (v20261212). No dependencies.
   Shared by the home page and the project pages; each part
   checks for its elements before running.
   ========================================================= */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------------------------------------------------- theme */
  function syncThemeButtons() {
    var next = root.dataset.theme === "light" ? "dark" : "light";
    $$("[data-theme-toggle]").forEach(function (b) { b.setAttribute("aria-label", "Switch to " + next + " theme"); });
    var meta = document.querySelectorAll('meta[name="theme-color"]');
    meta.forEach(function (m) { m.setAttribute("content", root.dataset.theme === "light" ? "#f1f2ee" : "#15181c"); m.removeAttribute("media"); });
  }
  $$("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = root.dataset.theme === "light" ? "dark" : "light";
      if (!reduceMotion.matches) {
        root.classList.add("theme-anim");
        window.setTimeout(function () { root.classList.remove("theme-anim"); }, 420);
      }
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) { /* private mode: theme still applies for this visit */ }
      syncThemeButtons();
    });
  });
  syncThemeButtons();

  /* ---------------------------------------------------- dialogs */
  function closeOnBackdrop(dialog) {
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    $$("[data-close]", dialog).forEach(function (b) { b.addEventListener("click", function () { dialog.close(); }); });
  }
  var lastFocus = null;
  function openDialog(dialog) {
    lastFocus = document.activeElement;
    dialog.showModal();
  }
  function restoreFocus() {
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
    lastFocus = null;
  }

  /* ---------------------------------------------------- mobile menu */
  var drawer = $("#drawer");
  var menuBtn = $(".menu-btn");
  if (drawer && menuBtn) {
    closeOnBackdrop(drawer);
    menuBtn.addEventListener("click", function () { menuBtn.setAttribute("aria-expanded", "true"); openDialog(drawer); });
    drawer.addEventListener("close", function () { menuBtn.setAttribute("aria-expanded", "false"); restoreFocus(); });
    $$(".drawer-links a", drawer).forEach(function (a) {
      a.addEventListener("click", function () { lastFocus = null; drawer.close(); });
    });
  }

  /* ---------------------------------------------------- active section in the nav */
  var navLinks = $$(".nav-links .nav-link");
  var ind = $(".nav-ind");
  if (navLinks.length && "IntersectionObserver" in window) {
    var byId = {};
    navLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var current = null;
    var setActive = function (id) {
      var link = byId[id];
      if (!link || link === current) return;
      if (current) current.removeAttribute("aria-current");
      link.setAttribute("aria-current", "location");
      current = link;
      if (ind) {
        ind.style.setProperty("--x", link.offsetLeft + "px");
        ind.style.setProperty("--w", link.offsetWidth + "px");
        ind.style.setProperty("--o", "1");
      }
    };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(byId).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
    window.addEventListener("resize", function () { if (current) { var c = current; current = null; setActive(c.getAttribute("href").slice(1)); } });
  }

  /* ---------------------------------------------------- scroll reveal */
  var revealEls = $$("[data-reveal]");
  if (revealEls.length && "IntersectionObserver" in window && !reduceMotion.matches) {
    root.classList.add("reveal-ready");
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); rio.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { rio.observe(el); });
  }

  /* ---------------------------------------------------- data for previews and the map */
  var dataEl = $("#portfolio-data");
  var DATA = dataEl ? JSON.parse(dataEl.textContent) : null;
  var projectById = {};
  if (DATA) DATA.projects.forEach(function (p) { projectById[p.id] = p; });

  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text != null) n.textContent = text;
    return n;
  }
  function iconSvg(name) {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "icon");
    svg.setAttribute("aria-hidden", "true");
    var use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    use.setAttribute("href", "#i-" + name);
    svg.appendChild(use);
    return svg;
  }
  function extLink(href, label, icon) {
    var a = el("a", { class: "btn btn-quiet btn-sm", href: href, target: "_blank", rel: "noopener" });
    a.appendChild(iconSvg(icon));
    a.appendChild(document.createTextNode(label));
    a.appendChild(el("span", { class: "sr-only" }, " (opens in a new tab)"));
    return a;
  }

  /* ---------------------------------------------------- quick preview */
  var preview = $("#preview");
  if (preview && DATA) {
    closeOnBackdrop(preview);
    preview.addEventListener("close", restoreFocus);
    var openPreview = function (id) {
      var p = projectById[id];
      if (!p) return;
      var img = $("#pv-img");
      img.src = p.img;
      img.width = p.imgW;
      img.height = p.imgH;
      img.alt = p.alt;
      $(".pv-media", preview).classList.toggle("is-contain", !p.shot);
      $("#pv-note").textContent = p.imgNote;
      $("#pv-meta").textContent = p.meta;
      $("#pv-title").textContent = p.title;
      $("#pv-cat").textContent = p.cat;
      $("#pv-desc").textContent = p.desc;
      var tools = $("#pv-tools");
      tools.textContent = "";
      p.tools.forEach(function (t) { tools.appendChild(el("li", null, t)); });
      var actions = $("#pv-actions");
      actions.textContent = "";
      actions.appendChild(el("a", { class: "btn btn-primary btn-sm", href: "projects/" + p.id + "/" }, "Read the full project"));
      if (p.links["Go to Site"]) actions.appendChild(extLink(p.links["Go to Site"], "Live demo", "external"));
      if (p.links["View Code"]) actions.appendChild(extLink(p.links["View Code"], "GitHub", "github"));
      else if (p.codeNote) actions.appendChild(el("span", { class: "code-note" }, p.codeNote));
      openDialog(preview);
      preview.scrollTop = 0;
    };
    document.addEventListener("click", function (e) {
      var t = e.target.closest("[data-preview]");
      if (!t) return;
      e.preventDefault();
      if (mapPop && !mapPop.hidden) closePop(false);
      openPreview(t.getAttribute("data-preview"));
    });
  }

  /* ---------------------------------------------------- project filters */
  var filterBtns = $$("[data-filter]");
  var groupsEl = $("#project-groups");
  var statusEl = $("#filter-status");
  if (filterBtns.length && groupsEl) {
    var cards = $$(".card", groupsEl);
    var labelOf = function (btn) { return btn.firstChild.textContent.trim(); };
    var apply = function (f, announce) {
      var shown = 0;
      cards.forEach(function (c) {
        var on = f === "all" || c.getAttribute("data-filters").split(" ").indexOf(f) !== -1;
        c.hidden = !on;
        if (on) shown++;
      });
      $$(".group", groupsEl).forEach(function (g) { g.hidden = !$(".card:not([hidden])", g); });
      groupsEl.classList.toggle("is-filtered", f !== "all");
      var btn = filterBtns.filter(function (b) { return b.getAttribute("data-filter") === f; })[0];
      filterBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      if (statusEl) {
        statusEl.textContent = f === "all"
          ? "Showing all " + shown + " projects."
          : "Showing " + shown + " of " + cards.length + " projects in " + labelOf(btn) + ".";
      }
    };
    filterBtns.forEach(function (b) {
      b.addEventListener("click", function () { apply(b.getAttribute("data-filter"), true); });
    });
    apply("all", false);
  }

  /* ---------------------------------------------------- hero map */
  var canvas = $(".map-canvas");
  var mapPop = $("#map-pop");
  var readout = $("#map-coord");
  var openPin = null;
  function closePop(returnFocus) {
    if (!mapPop) return;
    mapPop.hidden = true;
    if (openPin) {
      openPin.setAttribute("aria-expanded", "false");
      if (returnFocus) openPin.focus();
    }
    openPin = null;
  }
  if (canvas && DATA) {
    var geo = JSON.parse(canvas.getAttribute("data-geo"));
    var svg = $("svg", canvas);
    var fmt = function (v, pos, neg) { return Math.abs(v).toFixed(4) + "° " + (v >= 0 ? pos : neg); };
    var idleText = readout ? readout.textContent : "";
    canvas.addEventListener("pointermove", function (e) {
      if (!readout) return;
      var r = svg.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width * geo.w - geo.ml;
      var y = (e.clientY - r.top) / r.height * geo.h - geo.mt;
      var panel = geo.panels.filter(function (p) { return x >= p.x && x <= p.x + p.w && y >= 0 && y <= p.h; })[0];
      if (!panel) { readout.textContent = idleText; return; }
      var lon = panel.lon0 + (x - panel.x) / geo.k;
      var lat = geo.top - y / geo.k;
      readout.textContent = fmt(lat, "N", "S") + ", " + fmt(lon, "E", "W");
    });
    canvas.addEventListener("pointerleave", function () { if (readout) readout.textContent = idleText; });

    var byPlace = {};
    DATA.projects.forEach(function (p) { if (p.place) (byPlace[p.place] = byPlace[p.place] || []).push(p); });

    $$(".pin", canvas).forEach(function (pin) {
      pin.addEventListener("click", function () {
        if (openPin === pin) { closePop(false); return; }
        closePop(false);
        var place = pin.getAttribute("data-place");
        mapPop.textContent = "";
        var close = el("button", { class: "icon-btn pop-close", type: "button", "aria-label": "Close" });
        close.appendChild(iconSvg("x"));
        close.addEventListener("click", function () { closePop(true); });
        mapPop.appendChild(close);
        mapPop.appendChild(el("h2", { id: "map-pop-title", class: "pop-title" }, DATA.places[place]));
        mapPop.setAttribute("role", "region");
        mapPop.setAttribute("aria-labelledby", "map-pop-title");
        var ul = el("ul");
        (byPlace[place] || []).forEach(function (p) {
          var li = el("li");
          li.appendChild(el("button", { type: "button", "data-preview": p.id }, p.title));
          ul.appendChild(li);
        });
        mapPop.appendChild(ul);
        mapPop.hidden = false;
        // Place the card beside the marker, kept inside the map frame.
        var frame = mapPop.parentElement.getBoundingClientRect();
        var pr = pin.getBoundingClientRect();
        var w = mapPop.offsetWidth, h = mapPop.offsetHeight;
        var left = pr.left - frame.left + pr.width / 2 + 14;
        if (left + w > frame.width - 8) left = pr.left - frame.left - w - 2;
        left = Math.max(8, left);
        var top = Math.min(Math.max(8, pr.top - frame.top - 12), frame.height - h - 8);
        mapPop.style.left = left + "px";
        mapPop.style.top = Math.max(8, top) + "px";
        pin.setAttribute("aria-expanded", "true");
        openPin = pin;
        var first = $("li button", mapPop);
        if (first) first.focus({ preventScroll: true });
      });
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && openPin && !document.querySelector("dialog[open]")) closePop(true); });
    document.addEventListener("click", function (e) {
      if (openPin && !mapPop.contains(e.target) && !e.target.closest(".pin")) closePop(false);
    });
  }

  /* ---------------------------------------------------- copy email */
  $$("[data-copy]").forEach(function (btn) {
    var label = $("[data-copy-label]", btn);
    var status = $("#copy-status");
    var original = label ? label.textContent : "";
    var timer;
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      var done = function (ok) {
        if (label) label.textContent = ok ? "Copied" : "Press Ctrl+C to copy";
        if (status) status.textContent = ok ? "Email address copied to clipboard." : "Copy failed. Select the address and copy it manually.";
        btn.classList.toggle("is-done", ok);
        clearTimeout(timer);
        timer = setTimeout(function () { if (label) label.textContent = original; btn.classList.remove("is-done"); }, 2200);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      } else {
        var ta = el("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
        ta.remove();
        done(ok);
      }
    });
  });

  /* ---------------------------------------------------- lightbox (project pages) */
  var lb = $("#lightbox");
  if (lb) {
    closeOnBackdrop(lb);
    lb.addEventListener("close", function () { $("#lb-img").removeAttribute("src"); restoreFocus(); });
    $$("[data-lightbox]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        var img = $("#lb-img");
        var thumb = $("img", a);
        img.alt = thumb ? thumb.alt : "";
        img.src = a.getAttribute("href");
        $("#lb-caption").textContent = a.getAttribute("data-caption") || "";
        openDialog(lb);
      });
    });
  }
})();
