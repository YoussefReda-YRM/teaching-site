/* ============================================================
   App logic: language, hero audio + level bars, parallax,
   quiz with Web Audio feedback, booking demo.
   No framework, no build step, works from file://
   ============================================================ */
(function () {
  "use strict";

  var SITE = window.SITE;
  var lang = "ar";

  /* ---------- helpers ---------- */
  function t(path) {
    var parts = path.split(".");
    var node = SITE[lang];
    for (var i = 0; i < parts.length; i++) {
      if (node == null) return "";
      node = node[parts[i]];
    }
    return node == null ? "" : node;
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function fmt(str, map) {
    return String(str).replace(/\{(\w+)\}/g, function (m, k) {
      return map[k] != null ? map[k] : m;
    });
  }

  function bank() {
    var b = window.QUIZ_BANK;
    if (!b || !b[lang] || !b[lang].length) return [];
    return b[lang];
  }

  var CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 6.5"/></svg>';
  var CROSS_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  /* ============================================================
     Language
     ============================================================ */
  function applyStrings() {
    $$("[data-t]").forEach(function (node) {
      var v = t(node.getAttribute("data-t"));
      if (v) node.textContent = v;
    });
    $$("[data-html]").forEach(function (node) {
      var v = t(node.getAttribute("data-html"));
      if (v) node.innerHTML = v;
    });
    $$("[data-a]").forEach(function (node) {
      var v = t(node.getAttribute("data-a"));
      if (v) node.setAttribute("aria-label", v);
    });
    $$("[data-ph]").forEach(function (node) {
      var v = t(node.getAttribute("data-ph"));
      if (v) node.setAttribute("placeholder", v);
    });
    $$(".brand__mark").forEach(function (n) { n.textContent = t("hero.card.monogram"); });
    document.title = lang === "ar"
      ? "يوسف رضا · مدرّس برمجة وذكاء اصطناعي"
      : "Youssef Reda · Programming and AI teacher";
  }

  function renderNav() {
    var ul = $("#navLinks");
    ul.innerHTML = "";
    t("nav.links").forEach(function (l) {
      var li = el("li");
      var a = el("a", null, esc(l.label));
      a.href = l.href;
      li.appendChild(a);
      ul.appendChild(li);
    });
    var cta = $(".nav .btn--sm");
    if (cta) cta.textContent = t("nav.cta");
  }

  function renderHero() {
    var chips = $("#heroChips");
    chips.innerHTML = "";
    t("hero.chips").forEach(function (c) {
      chips.appendChild(el("li", null, esc(c)));
    });
  }

  function renderTracks() {
    var ul = $("#tracksList");
    if (!ul) return;
    ul.innerHTML = "";
    t("tracks.items").forEach(function (item) {
      var li = el("li", "track reveal");
      li.appendChild(el("span", "track__tag", esc(item.tag)));
      li.appendChild(el("h3", null, esc(item.title)));
      li.appendChild(el("p", null, esc(item.text)));
      li.appendChild(el("span", "track__meta", esc(item.meta)));
      ul.appendChild(li);
    });
  }

  function renderCourses() {
    var wrap = $("#coursesList");
    if (!wrap) return;
    wrap.innerHTML = "";
    var facts = t("courses.facts");
    t("courses.items").forEach(function (c) {
      var card = el("article", "course reveal");
      card.appendChild(el("span", "course__tag", esc(c.tag)));
      card.appendChild(el("h3", null, esc(c.title)));
      card.appendChild(el("p", null, esc(c.text)));
      var list = el("ul", "course__facts");
      [
        [facts.lectures, c.facts.lectures],
        [facts.duration, c.facts.duration],
        [facts.price, c.facts.price],
        [facts.language, c.facts.language]
      ].forEach(function (row) {
        var li = el("li");
        li.appendChild(el("span", null, esc(row[0])));
        var strong = el("strong", null, esc(row[1]));
        if (row[1] === t("courses.pending")) strong.className = "is-pending";
        li.appendChild(strong);
        list.appendChild(li);
      });
      card.appendChild(list);
      var a = el("a", "course__cta", esc(t("courses.cta")) + ' <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>');
      a.href = "#booking";
      card.appendChild(a);
      wrap.appendChild(card);
    });
  }

  function renderAbout() {
    var ul = $("#aboutFacts");
    if (!ul) return;
    ul.innerHTML = "";
    t("about.facts").forEach(function (f) {
      var li = el("li", "about__fact reveal");
      li.appendChild(el("span", "about__dot", CHECK_SVG));
      var body = el("div");
      body.appendChild(el("strong", null, esc(f.title)));
      body.appendChild(el("span", null, esc(f.text)));
      li.appendChild(body);
      ul.appendChild(li);
    });
  }

  function renderSession() {
    var ol = $("#stepsList");
    ol.innerHTML = "";
    t("session.steps").forEach(function (s) {
      var li = el("li", "step reveal");
      li.appendChild(el("span", "step__num", esc(s.num)));
      var body = el("div");
      body.appendChild(el("h3", null, esc(s.title)));
      body.appendChild(el("p", null, esc(s.text)));
      li.appendChild(body);
      ol.appendChild(li);
    });
  }

  function renderOutcomes() {
    var ul = $("#outcomesList");
    ul.innerHTML = "";
    t("outcomes.items").forEach(function (o) {
      var li = el("li", "outcome reveal");
      li.appendChild(el("span", "outcome__tick", CHECK_SVG));
      var body = el("div");
      body.appendChild(el("h3", null, esc(o.title)));
      body.appendChild(el("p", null, esc(o.text)));
      li.appendChild(body);
      ul.appendChild(li);
    });
  }

  function renderFaq() {
    var wrap = $("#faqList");
    wrap.innerHTML = "";
    t("faq.items").forEach(function (item, i) {
      var d = el("details", "faq__item reveal");
      if (i === 0) d.open = true;
      var s = el("summary");
      s.appendChild(el("span", null, esc(item.q)));
      s.appendChild(el("span", "faq__plus"));
      d.appendChild(s);
      d.appendChild(el("div", "faq__a", esc(item.a)));
      wrap.appendChild(d);
    });
  }

  var WA_NUMBER = "201143974468";

  function waHref(text) {
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text);
  }

  function waStatic() {
    return t("waBooking") || waHref(t("booking.waIntro"));
  }

  function copyText(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { legacyCopy(text, done); });
    } else {
      legacyCopy(text, done);
    }
  }

  function legacyCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    done();
  }

  function renderWa() {
    var href = waStatic();
    $$("[data-wa]").forEach(function (a) {
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener";
    });
  }

  function renderContact() {
    var ul = $("#contactRows");
    ul.innerHTML = "";
    t("contact.rows").forEach(function (r) {
      var li = el("li", r.mail ? "is-stack" : null);
      li.appendChild(el("span", null, esc(r.label)));
      var right = el("div", "contact__val");
      if (r.wa || r.mail) {
        var a = el("a", "contact__wa" + (r.mail ? " contact__wa--mail" : ""), esc(r.value));
        if (r.mail) {
          a.href = "mailto:" + r.value;
        } else {
          a.href = waStatic();
          a.target = "_blank";
          a.rel = "noopener";
        }
        a.setAttribute("dir", "ltr");
        right.appendChild(a);
        var btn = el("button", "contact__copybtn", esc(t("contact.copy")));
        btn.type = "button";
        btn.setAttribute("aria-label", t("contact.copy") + " " + r.label);
        btn.addEventListener("click", function () {
          copyText(r.value, function () {
            btn.textContent = t("contact.copied");
            btn.classList.add("is-done");
            setTimeout(function () {
              btn.textContent = t("contact.copy");
              btn.classList.remove("is-done");
            }, 1600);
          });
        });
        right.appendChild(btn);
      } else {
        right.appendChild(el("strong", null, esc(r.value)));
      }
      li.appendChild(right);
      ul.appendChild(li);
    });
  }

  /* ============================================================
     Portrait: single-file swap
     ============================================================ */
  function initPortrait() {
    var img = $("#portrait");
    var rim = $("#portraitRim");
    if (!img) return;
    img.alt = t("hero.card.photoAlt");
    var show = function () {
      img.classList.add("is-on");
      if (rim) rim.classList.add("is-on");
      var sil = $(".avatar-silhouette");
      if (sil) sil.style.display = "none";
      var mono = $(".avatar-card__mono");
      if (mono) mono.style.display = "none";
      var badge = $("#portraitBadge");
      if (badge) badge.hidden = true;
    };
    var fallback = function () {
      img.classList.remove("is-on");
      if (rim) rim.classList.remove("is-on");
      var mono = $(".avatar-card__mono");
      if (mono) mono.style.display = "";
      var badge = $("#portraitBadge");
      if (badge) badge.hidden = false;
    };
    if (img.complete && img.naturalWidth > 0) show();
    img.addEventListener("load", show);
    img.addEventListener("error", fallback);
  }

  /* ============================================================
     Web Audio: chimes, and the intro waveform
     ============================================================ */
  var ctx = null;
  function getCtx() {
    if (ctx) return ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { ctx = new AC(); } catch (e) { ctx = null; }
    return ctx;
  }

  function chime(kind) {
    var c = getCtx();
    if (!c) return;
    if (c.state === "suspended") c.resume();
    var now = c.currentTime;
    var master = c.createGain();
    master.gain.value = kind === "ok" ? 0.085 : 0.06;
    master.connect(c.destination);

    function note(freq, start, dur, type, peak) {
      var osc = c.createOscillator();
      var g = c.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, now + start);
      g.gain.setValueAtTime(0.0001, now + start);
      g.gain.exponentialRampToValueAtTime(peak || 1, now + start + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
      osc.connect(g);
      g.connect(master);
      osc.start(now + start);
      osc.stop(now + start + dur + 0.05);
    }

    if (kind === "ok") {
      note(880, 0, 0.26, "sine", 0.9);
      note(1318.5, 0.09, 0.42, "sine", 0.75);
      note(1760, 0.09, 0.22, "triangle", 0.18);
    } else {
      var lp = c.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 1400;
      lp.connect(master);
      function low(freq, start, dur) {
        var osc = c.createOscillator();
        var g = c.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + start);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.86, now + start + dur);
        g.gain.setValueAtTime(0.0001, now + start);
        g.gain.exponentialRampToValueAtTime(0.85, now + start + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
        osc.connect(g);
        g.connect(lp);
        osc.start(now + start);
        osc.stop(now + start + dur + 0.05);
      }
      low(392, 0, 0.24);
      low(294, 0.16, 0.4);
    }
  }

  /* ============================================================
     Avatar: play button + level bars
     ============================================================ */
  var BARS = 27;
  var bars = [];
  var analyser = null;
  var audioEl = null;
  var rafId = null;
  var procStart = 0;
  var silentFrames = 0;
  var freqData = null;

  function initBars() {
    var wrap = $("#avatarBars");
    if (!wrap) return;
    for (var i = 0; i < BARS; i++) {
      var b = el("span");
      b.style.height = "4px";
      wrap.appendChild(b);
      bars.push(b);
    }
  }

  function setBars(values) {
    for (var i = 0; i < bars.length; i++) {
      var h = Math.max(3, Math.round(values[i] * 46));
      bars[i].style.height = h + "px";
    }
  }

  function procedural(t) {
    var out = [];
    var half = Math.ceil(BARS / 2);
    for (var i = 0; i < half; i++) {
      var a = Math.sin(t * 5.7 + i * 0.55);
      var b = Math.sin(t * 3.1 + i * 0.24 + 1.7);
      var c = Math.sin(t * 10.3 + i * 0.95);
      var taper = 0.55 + 0.45 * Math.cos((i / half) * Math.PI * 0.85);
      out.push((0.14 + 0.7 * Math.abs(a * 0.5 + b * 0.33 + c * 0.17)) * taper);
    }
    return out.concat(out.slice(0, BARS - half).reverse());
  }

  function tickBars() {
    rafId = requestAnimationFrame(tickBars);
    var now = performance.now();
    var values = null;

    if (analyser && freqData) {
      analyser.getByteFrequencyData(freqData);
      var sum = 0;
      for (var i = 0; i < freqData.length; i++) sum += freqData[i];
      if (sum > 40) {
        silentFrames = 0;
        values = [];
        var half = Math.ceil(BARS / 2);
        for (var k = 0; k < half; k++) {
          // log-ish spread over the low half of the spectrum, then mirror for a centred waveform
          var bin = Math.floor(Math.pow(k / half, 1.35) * (freqData.length * 0.55));
          var v = freqData[bin] / 255;
          values.push(Math.pow(v, 0.72));
        }
        values = values.concat(values.slice(0, BARS - half).reverse());
      } else {
        silentFrames++;
      }
    }
    if (!values) {
      if (procStart === 0) procStart = now;
      values = procedural((now - procStart) / 1000);
    }
    setBars(values);
  }

  function startBars() {
    var wrap = $("#avatarBars");
    if (wrap) wrap.classList.add("is-live");
    var card = $("#avatarCard");
    if (card) card.classList.add("is-speaking");
    if (rafId == null) {
      procStart = 0;
      rafId = requestAnimationFrame(tickBars);
    }
  }

  function stopBars() {
    if (rafId != null) { cancelAnimationFrame(rafId); rafId = null; }
    var wrap = $("#avatarBars");
    if (wrap) wrap.classList.remove("is-live");
    var card = $("#avatarCard");
    if (card) card.classList.remove("is-speaking");
    setBars(bars.map(function () { return 0; }));
  }

  function initAudio() {
    audioEl = $("#introAudio");
    var btn = $("#playBtn");
    var label = $("#playLabel");
    if (!audioEl || !btn) return;

    function paint() {
      var playing = !audioEl.paused && !audioEl.ended;
      btn.classList.toggle("is-playing", playing);
      btn.setAttribute("aria-pressed", playing ? "true" : "false");
      btn.setAttribute("aria-label", playing ? t("hero.card.pause") : t("hero.card.play"));
      if (label) label.textContent = playing ? t("hero.card.playing") : t("hero.card.play");
      if (playing) startBars(); else stopBars();
    }

    function connectAnalyser() {
      if (analyser) return;
      var c = getCtx();
      if (!c) return;
      try {
        var src = c.createMediaElementSource(audioEl);
        analyser = c.createAnalyser();
        analyser.fftSize = 512;
        analyser.smoothingTimeConstant = 0.72;
        freqData = new Uint8Array(analyser.frequencyBinCount);
        src.connect(analyser);
        analyser.connect(c.destination);
      } catch (e) {
        analyser = null;
      }
    }

    btn.addEventListener("click", function () {
      var c = getCtx();
      if (c && c.state === "suspended") c.resume();
      if (audioEl.paused) {
        connectAnalyser();
        var p = audioEl.play();
        if (p && p.catch) p.catch(function () { paint(); });
      } else {
        audioEl.pause();
      }
      paint();
    });

    audioEl.addEventListener("play", paint);
    audioEl.addEventListener("pause", paint);
    audioEl.addEventListener("ended", function () {
      audioEl.currentTime = 0;
      paint();
    });
    paint();
  }

  /* ============================================================
     Parallax on the avatar card
     ============================================================ */
  function initParallax() {
    var card = $("#avatarCard");
    if (!card) return;
    var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    var frame = null;
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      var nx = (e.clientX - r.left) / r.width - 0.5;
      var ny = (e.clientY - r.top) / r.height - 0.5;
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(function () {
        card.style.setProperty("--ry", (nx * 11).toFixed(2) + "deg");
        card.style.setProperty("--rx", (-ny * 9).toFixed(2) + "deg");
        card.style.setProperty("--gx", ((nx + 0.5) * 100).toFixed(1) + "%");
        card.style.setProperty("--gy", ((ny + 0.5) * 100).toFixed(1) + "%");
      });
    });

    card.addEventListener("pointerleave", function () {
      card.style.setProperty("--ry", "0deg");
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--gx", "50%");
      card.style.setProperty("--gy", "30%");
    });
  }

  /* ============================================================
     Reveal on scroll
     ============================================================ */
  var io = null;
  function initReveal() {
    var nodes = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (n) { n.classList.add("is-in"); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    }
    nodes.forEach(function (n) {
      if (!n.classList.contains("is-in")) io.observe(n);
    });
  }

  /* ============================================================
     Quiz
     ============================================================ */
  var quiz = {
    order: [],
    picks: [],
    idx: 0,
    locked: false,
    total: 0
  };

  function quizEls() {
    return {
      card: $("#quizCard"),
      start: $("#quizStart"),
      play: $("#quizPlay"),
      end: $("#quizEnd"),
      ticks: $("#quizTicks"),
      count: $("#quizCount"),
      q: $("#quizQuestion"),
      options: $("#quizOptions"),
      feedback: $("#quizFeedback"),
      next: $("#quizNext"),
      burst: $("#quizBurst"),
      scoreValue: $("#scoreValue"),
      scoreTotal: $("#scoreTotal"),
      scoreLine: $("#scoreLine"),
      scoreText: $("#scoreText"),
      retry: $("#quizRetry")
    };
  }

  function buildQuiz() {
    var qs = bank();
    quiz.total = qs.length;
    quiz.order = qs.map(function (q, i) {
      return { qi: i, opts: shuffle(q.options.map(function (_, k) { return k; })) };
    });
    quiz.picks = new Array(qs.length).fill(null);
    quiz.idx = 0;
    quiz.locked = false;
  }

  function paintTicks() {
    var e = quizEls();
    var qs = bank();
    e.ticks.innerHTML = "";
    for (var i = 0; i < quiz.total; i++) {
      var tick = document.createElement("i");
      var item = quiz.order[i];
      var pick = quiz.picks[i];
      if (pick != null) {
        tick.className = pick === qs[item.qi].answer ? "is-right" : "is-wrong";
      } else if (i === quiz.idx) {
        tick.className = "is-now";
      }
      e.ticks.appendChild(tick);
    }
  }

  function paintQuestion() {
    var e = quizEls();
    var qs = bank();
    var item = quiz.order[quiz.idx];
    var q = qs[item.qi];
    var pick = quiz.picks[quiz.idx];

    e.count.textContent = fmt(t("quiz.questionOf"), { n: quiz.idx + 1, total: quiz.total });
    e.q.textContent = q.q;
    e.options.innerHTML = "";
    e.feedback.className = "quiz__feedback";
    e.feedback.innerHTML = "";
    e.next.hidden = true;

    var keys = lang === "ar" ? ["أ", "ب", "ج", "د"] : ["A", "B", "C", "D"];

    item.opts.forEach(function (optIdx, pos) {
      var b = el("button", "opt");
      b.type = "button";
      b.setAttribute("data-opt", String(optIdx));
      b.appendChild(el("span", "opt__key", esc(keys[pos])));
      b.appendChild(el("span", "opt__text", esc(q.options[optIdx])));
      b.appendChild(el("span", "opt__mark"));
      b.addEventListener("click", function () { answer(optIdx, b); });
      e.options.appendChild(b);
    });

    quiz.locked = false;
    if (pick != null) revealAnswer(pick, true);
    paintTicks();
  }

  function revealAnswer(pick, instant) {
    var e = quizEls();
    var qs = bank();
    var q = qs[quiz.order[quiz.idx].qi];
    var buttons = $$(".opt", e.options);

    buttons.forEach(function (b) {
      var optIdx = Number(b.getAttribute("data-opt"));
      b.disabled = true;
      if (optIdx === q.answer) {
        b.classList.add("is-correct");
        $(".opt__mark", b).innerHTML = CHECK_SVG;
      } else if (optIdx === pick) {
        b.classList.add("is-wrong");
        $(".opt__mark", b).innerHTML = CROSS_SVG;
      } else {
        b.classList.add("is-dim");
      }
    });

    var ok = pick === q.answer;
    var lines = t("quiz.correctLines");
    var head = ok
      ? esc(lines[Math.floor(Math.random() * lines.length)])
      : esc(t("quiz.wrongLine")) + ": " + esc(q.options[q.answer]);
    e.feedback.className = "quiz__feedback is-on" + (ok ? "" : " is-wrong");
    e.feedback.innerHTML =
      "<strong>" + head + "</strong>" +
      '<span class="note">' + esc(q.note) + "</span>";

    e.next.hidden = false;
    e.next.textContent = quiz.idx === quiz.total - 1 ? t("quiz.finish") : t("quiz.next");
    quiz.locked = true;

    if (!instant) {
      chime(ok ? "ok" : "bad");
      if (ok) celebrate(buttons.filter(function (b) {
        return Number(b.getAttribute("data-opt")) === q.answer;
      })[0]);
    }
    paintTicks();
  }

  function answer(optIdx, btn) {
    if (quiz.locked) return;
    var qs = bank();
    var q = qs[quiz.order[quiz.idx].qi];
    quiz.picks[quiz.idx] = optIdx;
    revealAnswer(optIdx, false);
  }

  function celebrate(target) {
    var burst = quizEls().burst;
    if (!burst || !target) return;
    var cardRect = burst.getBoundingClientRect();
    var r = target.getBoundingClientRect();
    var cx = r.left - cardRect.left + r.width * 0.5;
    var cy = r.top - cardRect.top + r.height * 0.5;
    for (var i = 0; i < 16; i++) {
      var s = el("span", "spark");
      var ang = (Math.PI * 2 * i) / 16 + Math.random() * 0.4;
      var dist = 60 + Math.random() * 90;
      s.style.left = cx + "px";
      s.style.top = cy + "px";
      s.style.setProperty("--dx", Math.cos(ang) * dist + "px");
      s.style.setProperty("--dy", (Math.sin(ang) * dist - 20) + "px");
      s.style.setProperty("--rot", Math.round(Math.random() * 360) + "deg");
      s.style.animationDelay = Math.round(Math.random() * 90) + "ms";
      burst.appendChild(s);
      (function (node) {
        setTimeout(function () { node.remove(); }, 1200);
      })(s);
    }
  }

  function renderScore() {
    var e = quizEls();
    var score = 0;
    var qs = bank();
    quiz.picks.forEach(function (p, i) {
      var item = quiz.order[i];
      if (p != null && item && qs[item.qi] && p === qs[item.qi].answer) score++;
    });
    e.scoreValue.textContent = String(score);
    e.scoreTotal.textContent = "/" + quiz.total;
    e.scoreLine.textContent = fmt(t("quiz.scoreLine"), { score: score, total: quiz.total });
    var tier = t("quiz.tiers").filter(function (x) { return score >= x.min; })[0];
    e.scoreText.textContent = tier ? tier.text : "";
    return score;
  }

  function nextQuestion() {
    var e = quizEls();
    if (quiz.idx < quiz.total - 1) {
      quiz.idx++;
      paintQuestion();
      return;
    }
    e.play.hidden = true;
    e.end.hidden = false;
    renderScore();
  }

  function initQuiz() {
    var e = quizEls();
    if (!e.card) return;

    $("#quizStartBtn").addEventListener("click", function () {
      buildQuiz();
      e.start.hidden = true;
      e.end.hidden = true;
      e.play.hidden = false;
      paintQuestion();
      var c = getCtx();
      if (c && c.state === "suspended") c.resume();
    });

    e.next.addEventListener("click", nextQuestion);

    e.retry.addEventListener("click", function () {
      buildQuiz();
      e.end.hidden = true;
      e.play.hidden = false;
      paintQuestion();
    });
  }

  function resetQuizView() {
    var e = quizEls();
    if (!e.card) return;
    e.start.hidden = false;
    e.play.hidden = true;
    e.end.hidden = true;
  }

  /* ============================================================
     Booking
     ============================================================ */
  var book = { day: 0, slot: null, values: {} };

  function dayLabels() {
    var out = [];
    var now = new Date();
    var wd = new Intl.DateTimeFormat(lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { weekday: "long" });
    var dm = new Intl.DateTimeFormat(lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { day: "numeric", month: "short" });
    for (var i = 0; i < 7; i++) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      out.push({ wd: wd.format(d), dm: dm.format(d), date: d });
    }
    return out;
  }

  function slotTaken(dayIdx, slotIdx) {
    return (dayIdx * 3 + slotIdx) % 5 === 0;
  }

  function renderDays() {
    var wrap = $("#dayList");
    wrap.innerHTML = "";
    wrap.setAttribute("aria-label", t("booking.dayLabel"));
    dayLabels().forEach(function (d, i) {
      var b = el("button", "day" + (book.day === i ? " is-on" : ""));
      b.type = "button";
      b.setAttribute("aria-pressed", book.day === i ? "true" : "false");
      b.appendChild(el("span", null, esc(d.wd)));
      b.appendChild(el("strong", null, esc(d.dm)));
      b.addEventListener("click", function () {
        book.day = i;
        if (book.slot != null && slotTaken(i, book.slot)) book.slot = null;
        renderDays();
        renderSlots();
      });
      wrap.appendChild(b);
    });
  }

  function renderSlots() {
    var wrap = $("#slotList");
    wrap.innerHTML = "";
    wrap.setAttribute("aria-label", t("booking.timeLabel"));
    t("booking.slots").forEach(function (label, i) {
      var taken = slotTaken(book.day, i);
      var b = el("button", "slot" + (book.slot === i ? " is-on" : ""));
      b.type = "button";
      b.textContent = taken ? label + " · " + t("booking.unavailable") : label;
      b.disabled = taken;
      b.setAttribute("aria-pressed", book.slot === i ? "true" : "false");
      if (!taken) {
        b.addEventListener("click", function () {
          book.slot = i;
          renderSlots();
        });
      }
      wrap.appendChild(b);
    });
  }

  function fillSelect(sel, items, current) {
    sel.innerHTML = "";
    items.forEach(function (item, i) {
      var o = document.createElement("option");
      o.value = String(i);
      o.textContent = item;
      sel.appendChild(o);
    });
    sel.selectedIndex = current != null && current < items.length ? current : 0;
  }

  function renderForm() {
    fillSelect($("#subjectSelect"), t("booking.subjects"), book.values.subject);
    fillSelect($("#levelSelect"), t("booking.levels"), book.values.level);
    var n = $("#studentName");
    var p = $("#studentPhone");
    var note = $("#studentNote");
    if (book.values.name != null) n.value = book.values.name;
    if (book.values.phone != null) p.value = book.values.phone;
    if (book.values.note != null) note.value = book.values.note;
  }

  function collectForm() {
    book.values.name = $("#studentName").value.trim();
    book.values.phone = $("#studentPhone").value.trim();
    book.values.note = $("#studentNote").value.trim();
    book.values.subject = $("#subjectSelect").selectedIndex;
    book.values.level = $("#levelSelect").selectedIndex;
  }

  function renderBooking() {
    renderDays();
    renderSlots();
    renderForm();
  }

  function renderDemoSummary() {
    var list = $("#demoSummary");
    if (!list || book.slot == null) return;
    var days = dayLabels();
    var rows = [
      [t("booking.dayLabel"), days[book.day].wd + " · " + days[book.day].dm],
      [t("booking.timeLabel"), t("booking.slots")[book.slot]],
      [t("booking.subjectLabel"), t("booking.subjects")[book.values.subject]],
      [t("booking.levelLabel"), t("booking.levels")[book.values.level]],
      [t("booking.nameLabel"), book.values.name],
      [t("booking.phoneLabel"), book.values.phone]
    ];
    list.innerHTML = "";
    rows.forEach(function (r) {
      var li = el("li");
      li.appendChild(el("span", null, esc(r[0])));
      li.appendChild(el("strong", null, esc(r[1])));
      list.appendChild(li);
    });
  }

  function bookingMessage() {
    var days = dayLabels();
    var lines = [t("booking.waIntro")];
    lines.push(t("booking.dayLabel") + ": " + days[book.day].wd + " · " + days[book.day].dm);
    lines.push(t("booking.timeLabel") + ": " + t("booking.slots")[book.slot]);
    lines.push(t("booking.subjectLabel") + ": " + t("booking.subjects")[book.values.subject]);
    lines.push(t("booking.levelLabel") + ": " + t("booking.levels")[book.values.level]);
    lines.push(t("booking.nameLabel") + ": " + book.values.name);
    lines.push(t("booking.phoneLabel") + ": " + book.values.phone);
    if (book.values.note) lines.push(t("booking.noteLabel") + ": " + book.values.note);
    return lines.join("\n");
  }

  function initBooking() {
    var form = $("#bookingForm");
    if (!form) return;
    var err = $("#bookingError");

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      collectForm();
      var problems = [];
      if (book.slot == null || !book.values.name || !book.values.phone) {
        problems.push(t("booking.errorEmpty"));
      } else if (!/^01\d{9}$/.test(book.values.phone)) {
        problems.push(t("booking.errorPhone"));
      }
      if (problems.length) {
        err.textContent = problems[0];
        err.hidden = false;
        return;
      }
      err.hidden = true;

      var link = waHref(bookingMessage());
      var opener = $("#demoOpen");
      if (opener) opener.href = link;
      renderDemoSummary();
      form.hidden = true;
      $("#bookingDemo").hidden = false;
      window.open(link, "_blank", "noopener");
      $("#bookingDemo").scrollIntoView({ block: "nearest", behavior: "smooth" });
    });

    $("#bookingAgain").addEventListener("click", function () {
      book.slot = null;
      book.values = {};
      $("#bookingDemo").hidden = true;
      form.hidden = false;
      $("#bookingError").hidden = true;
      renderBooking();
    });

    ["studentName", "studentPhone"].forEach(function (id) {
      $("#" + id).addEventListener("input", function () {
        if (!err.hidden) err.hidden = true;
      });
    });

    renderBooking();
  }

  /* ============================================================
     Language switch
     ============================================================ */
  function renderAll() {
    document.documentElement.lang = SITE[lang].htmlLang;
    document.documentElement.dir = SITE[lang].dir;
    applyStrings();
    renderNav();
    renderHero();
    renderTracks();
    renderCourses();
    renderSession();
    renderAbout();
    renderOutcomes();
    renderFaq();
    renderContact();
    renderWa();
    renderBooking();
    var demo = $("#bookingDemo");
    if (demo && !demo.hidden) renderDemoSummary();
    var badge = $("#playBtn");
    if (badge) {
      var playing = audioEl && !audioEl.paused && !audioEl.ended;
      badge.setAttribute("aria-label", playing ? t("hero.card.pause") : t("hero.card.play"));
      var label = $("#playLabel");
      if (label) label.textContent = playing ? t("hero.card.playing") : t("hero.card.play");
    }
    initReveal();
  }

  function initTheme() {
    var root = document.documentElement;
    var btn = $("#themeBtn");
    try {
      var saved = localStorage.getItem("yr-theme");
      if (saved === "dark" || saved === "light") root.setAttribute("data-theme", saved);
    } catch (e) {}
    function sync() {
      if (!btn) return;
      btn.setAttribute("aria-pressed", root.getAttribute("data-theme") === "dark" ? "true" : "false");
    }
    if (btn) {
      btn.addEventListener("click", function () {
        var dark = root.getAttribute("data-theme") === "dark";
        root.setAttribute("data-theme", dark ? "light" : "dark");
        try { localStorage.setItem("yr-theme", dark ? "light" : "dark"); } catch (e) {}
        sync();
      });
    }
    sync();
  }

  function initLang() {
    $("#langBtn").addEventListener("click", function () {
      collectForm();
      var e = quizEls();
      var inPlay = e.card && !e.start.hidden && !e.play.hidden;
      var onEnd = e.card && !e.end.hidden;

      lang = lang === "ar" ? "en" : "ar";
      renderAll();

      if (inPlay) {
        e.start.hidden = true;
        e.play.hidden = false;
        e.end.hidden = true;
        paintQuestion();
      } else if (onEnd) {
        e.start.hidden = true;
        e.play.hidden = true;
        e.end.hidden = false;
        renderScore();
      } else {
        resetQuizView();
      }
    });
  }

  /* ============================================================
     Boot
     ============================================================ */
  function boot() {
    initBars();
    initPortrait();
    initAudio();
    initQuiz();
    initBooking();
    initTheme();
    initLang();
    renderAll();
    initParallax();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
