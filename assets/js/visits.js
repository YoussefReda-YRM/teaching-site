/* ============================================================
   Visitor counter — a public badge at the top of the home page.
   The number is kept by abacus.jasoncameron.dev (an open-source
   CountAPI-style worker): no cookies, no backend, no cost, and
   any visitor can read it.
   One increment per browser session (30 minutes); later loads
   only read the number. If the service is unreachable the badge
   stays hidden, so a failed request never shows a broken or
   invented number.
   ============================================================ */
(function () {
  "use strict";

  var API = "https://abacus.jasoncameron.dev";
  var NS = "youssefreda";
  var KEY = "teaching-site";
  var SESSION_FLAG = "yr-visit-counted";
  var CACHE_KEY = "yr-visits";
  var WINDOW_MS = 30 * 60 * 1000;

  var COPY = {
    ar: { label: "عدد الزيارات", aria: "عدد زيارات الموقع" },
    en: { label: "Site visits", aria: "Number of site visits" }
  };

  var EYE = '<svg class="visit-stat__ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2.2 12S5.6 5.9 12 5.9 21.8 12 21.8 12 18.4 18.1 12 18.1 2.2 12 2.2 12z"/><circle cx="12" cy="12" r="2.9"/></svg>';

  /* Styled for the hero surface, which is dark in both themes. */
  var CSS = [
    ".visit-stat{",
    "  display:flex; align-items:center; gap:10px; width:-moz-fit-content; width:fit-content; max-width:100%;",
    "  margin:0 0 18px; padding:10px 18px;",
    "  border:1px solid rgba(233,163,63,.42); border-radius:var(--pill);",
    "  background:rgba(233,163,63,.14);",
    "  box-shadow:0 16px 34px -22px rgba(233,163,63,.95), inset 0 1px 0 rgba(255,255,255,.07);",
    "  font-family:var(--font); font-size:13px; font-weight:600; line-height:1;",
    "  color:rgba(255,255,255,.9);",
    "  opacity:0; transform:translateY(5px);",
    "  transition:opacity .5s var(--ease), transform .5s var(--ease);",
    "}",
    ".visit-stat.is-ready{ opacity:1; transform:none; }",
    ".visit-stat__ico{ width:17px; height:17px; flex:0 0 auto; color:var(--gold); }",
    ".visit-stat__label{ white-space:nowrap; padding-inline-end:11px; border-inline-end:1px solid rgba(233,163,63,.36); }",
    ".visit-stat__num{",
    "  font-size:19px; font-weight:700; color:var(--gold);",
    "  font-variant-numeric:tabular-nums; unicode-bidi:isolate; letter-spacing:.01em;",
    "}",
    "@media (max-width: 389px){",
    "  .visit-stat{ padding:9px 15px; margin-bottom:16px; gap:9px; }",
    "  .visit-stat__num{ font-size:18px; }",
    "}",
    "@media (prefers-reduced-motion: reduce){",
    "  .visit-stat{ transition:none; transform:none; }",
    "}"
  ].join("\n");

  var node = null;
  var labelEl = null;
  var numEl = null;
  var count = null;

  function copy() {
    return COPY[document.documentElement.lang === "en" ? "en" : "ar"];
  }

  function fmt(n) {
    try { return n.toLocaleString("en-US"); } catch (e) { return String(n); }
  }

  function paintLabels() {
    if (!node) return;
    var c = copy();
    labelEl.textContent = c.label;
    node.setAttribute("aria-label", count == null ? c.aria : c.aria + ": " + fmt(count));
  }

  function paint(n) {
    count = n;
    numEl.textContent = fmt(n);
    paintLabels();
    node.classList.add("is-ready");
  }

  /* ---------- storage (private mode can refuse it) ---------- */
  function flagGet() {
    try { if (window.sessionStorage.getItem(SESSION_FLAG) === "1") return true; } catch (e) {}
    try {
      var t = window.localStorage.getItem(SESSION_FLAG);
      if (t && Date.now() - parseInt(t, 10) < WINDOW_MS) return true;
    } catch (e) {}
    return false;
  }

  function flagSet() {
    try { window.sessionStorage.setItem(SESSION_FLAG, "1"); } catch (e) {}
    try { window.localStorage.setItem(SESSION_FLAG, String(Date.now())); } catch (e) {}
  }

  function cacheGet() {
    try {
      var v = window.localStorage.getItem(CACHE_KEY);
      return v && /^\d{1,9}$/.test(v) ? parseInt(v, 10) : null;
    } catch (e) { return null; }
  }

  function cacheSet(n) {
    try { window.localStorage.setItem(CACHE_KEY, String(n)); } catch (e) {}
  }

  /* ---------- the service ---------- */
  function read(kind) {
    var url = API + "/" + kind + "/" + NS + "/" + KEY;
    return fetch(url, { cache: "no-store", referrerPolicy: "no-referrer", credentials: "omit" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        return d && typeof d.value === "number" && isFinite(d.value) && d.value >= 0 ? d.value : null;
      })
      .catch(function () { return null; });
  }

  function done(v) {
    if (v == null) return;
    cacheSet(v);
    paint(v);
  }

  /* ---------- where it lives: top of the hero ---------- */
  function mount() {
    if (document.querySelector(".visit-stat")) return null;

    var copyBlock = document.querySelector(".hero .hero__copy") || document.querySelector(".hero__copy");
    var fallback = document.querySelector(".hero > .container") || document.querySelector(".footer__inner");

    var style = document.createElement("style");
    style.id = "visitStatStyles";
    style.textContent = CSS;
    document.head.appendChild(style);

    node = document.createElement("div");
    node.className = "visit-stat";
    node.innerHTML = EYE + '<span class="visit-stat__label"></span><strong class="visit-stat__num" dir="ltr"></strong>';
    labelEl = node.querySelector(".visit-stat__label");
    numEl = node.querySelector(".visit-stat__num");
    paintLabels();

    if (copyBlock) {
      copyBlock.insertBefore(node, copyBlock.firstElementChild);
    } else if (fallback) {
      fallback.insertBefore(node, fallback.firstElementChild);
    } else {
      document.body.appendChild(node);
    }
    return node;
  }

  function boot() {
    if (!mount()) return;

    /* the site switches language by rewriting <html lang>, so follow it */
    if (window.MutationObserver) {
      new MutationObserver(paintLabels).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang", "dir"]
      });
    }

    if (flagGet()) {
      read("get").then(function (v) { done(v == null ? cacheGet() : v); });
      return;
    }
    read("hit").then(function (v) {
      if (v == null) { done(cacheGet()); return; }
      flagSet();
      done(v);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
