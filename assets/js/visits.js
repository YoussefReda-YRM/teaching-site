/* ============================================================
   Visitor counter.
   Public number, no cookies, no backend, no cost:
   the count is kept by abacus.jasoncameron.dev (an open-source
   CountAPI-style worker) and any visitor can read it.
   One increment per browser session; later loads only read.
   If the service is unreachable the pill stays hidden, so a
   failed request never shows a broken number.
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

  var CSS = [
    ".visit-stat{",
    "  display:inline-flex; align-items:center; gap:8px; align-self:flex-start;",
    "  padding:8px 14px; border:1px solid var(--line); border-radius:var(--pill);",
    "  background:var(--card); box-shadow:var(--shadow-xs);",
    "  font-family:var(--font); font-size:12.5px; line-height:1; color:var(--ink-2);",
    "  opacity:0; transform:translateY(4px);",
    "  transition:opacity .5s var(--ease), transform .5s var(--ease);",
    "}",
    ".visit-stat.is-ready{ opacity:1; transform:none; }",
    ".visit-stat__ico{ width:15px; height:15px; flex:0 0 auto; color:var(--accent); }",
    ".visit-stat__label{ white-space:nowrap; padding-inline-end:8px; border-inline-end:1px solid var(--line); }",
    ".visit-stat__num{",
    "  font-size:13.5px; font-weight:700; color:var(--ink);",
    "  font-variant-numeric:tabular-nums; unicode-bidi:isolate;",
    "}",
    "@media (min-width: 620px){ .visit-stat{ align-self:center; } }",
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

  function boot() {
    var footer = document.querySelector(".footer__inner");
    if (!footer || footer.querySelector(".visit-stat")) return;

    var style = document.createElement("style");
    style.id = "visitStatStyles";
    style.textContent = CSS;
    document.head.appendChild(style);

    node = document.createElement("div");
    node.className = "visit-stat";
    node.innerHTML = EYE + '<span class="visit-stat__label"></span><strong class="visit-stat__num" dir="ltr"></strong>';
    labelEl = node.querySelector(".visit-stat__label");
    numEl = node.querySelector(".visit-stat__num");
    footer.appendChild(node);
    paintLabels();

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
