/* Shared quiz engine for the teaching site.
   Same behaviour as the per-lesson script it replaces (instant marking,
   sounds, score, progress bar) plus saved progress: a student who leaves
   mid-quiz comes back to the same question with a note saying where he
   stopped, and can continue from there. */
(function () {
  var D = window.QZ;
  if (!D || !D.items || !D.items.length) return;

  var n = D.items.length;
  var KEY = "yrm-quiz-progress:" + D.lesson;
  var L = ["أ", "ب", "ج", "د"];

  var i = 0, correct = 0, answered = 0, locked = false, picked = null;

  var elNum = document.getElementById("qNum"),
      elQ = document.getElementById("qText"),
      elOpts = document.getElementById("qOpts"),
      elFb = document.getElementById("qFb"),
      elNext = document.getElementById("qNext"),
      elCard = document.getElementById("card"),
      elEnd = document.getElementById("end"),
      elProg = document.getElementById("progFill"),
      elScore = document.getElementById("score"),
      elEndBig = document.getElementById("endBig"),
      elEndMsg = document.getElementById("endMsg"),
      elRetry = document.getElementById("retry"),
      sBtn = document.getElementById("soundBtn");

  if (!elCard || !elOpts || !elNext) return;

  /* ---------- saved progress ---------- */

  function store() {
    try {
      if (i === 0 && picked === null && answered === 0) {
        localStorage.removeItem(KEY);
        return;
      }
      localStorage.setItem(KEY, JSON.stringify({
        v: 1, i: i, n: n, correct: correct, answered: answered,
        picked: (typeof picked === "number" ? picked : null), ts: Date.now()
      }));
    } catch (e) {}
  }

  function forget() {
    try { localStorage.removeItem(KEY); } catch (e) {}
  }

  function restore() {
    var raw;
    try { raw = localStorage.getItem(KEY); } catch (e) { return false; }
    if (!raw) return false;
    var s;
    try { s = JSON.parse(raw); } catch (e) { return false; }
    if (!s || typeof s.i !== "number" || s.i < 0 || s.i >= n) return false;
    if (typeof s.correct !== "number" || typeof s.answered !== "number") return false;
    var p = (typeof s.picked === "number" && s.picked >= 0 && s.picked < 4) ? s.picked : null;
    if (!(s.i > 0 || p !== null)) return false;
    i = s.i;
    answered = Math.max(0, Math.min(s.answered, n));
    correct = Math.max(0, Math.min(s.correct, answered));
    picked = p;
    return true;
  }

  /* ---------- resume note ---------- */

  var RESUME_CSS = [
    ".qz-resume{display:flex;align-items:flex-start;gap:10px;flex-wrap:wrap;margin:0 0 14px;padding:11px 12px;border:1px solid var(--accent-line,rgba(214,96,22,.22));border-radius:var(--r-md,10px);background:var(--accent-soft,rgba(214,96,22,.08))}",
    ".qz-resume__ico{flex:0 0 auto;width:17px;height:17px;margin-top:4px;color:var(--accent,#D66016)}",
    ".qz-resume__text{flex:1 1 180px;margin:0;font-size:13.5px;font-weight:700;line-height:1.7;color:var(--ink,#1A1714)}",
    ".qz-resume__reset{flex:0 0 auto;font-family:inherit;font-size:12.5px;font-weight:700;color:var(--ink-2,#666158);background:transparent;border:1px solid var(--line,rgba(26,23,20,.11));border-radius:999px;padding:6px 11px;cursor:pointer;margin-inline-start:auto}",
    ".qz-resume__reset:hover{color:var(--accent,#D66016);border-color:var(--accent-line,rgba(214,96,22,.22))}"
  ].join("");

  function injectCss() {
    if (document.getElementById("qzResumeCss")) return;
    var st = document.createElement("style");
    st.id = "qzResumeCss";
    st.textContent = RESUME_CSS;
    document.head.appendChild(st);
  }

  function dropNote() {
    var old = document.querySelector(".qz-resume");
    if (old && old.parentNode) old.parentNode.removeChild(old);
  }

  function note() {
    dropNote();
    injectCss();
    var wrap = document.createElement("div");
    wrap.className = "qz-resume";
    wrap.setAttribute("role", "status");

    var ico = document.createElement("span");
    ico.className = "qz-resume__ico";
    ico.setAttribute("aria-hidden", "true");
    ico.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" focusable="false"><circle cx="12" cy="12" r="8.6"/><path d="M12 8.2v4.4l2.8 1.7"/></svg>';

    var txt = document.createElement("p");
    txt.className = "qz-resume__text";
    txt.textContent = (picked !== null)
      ? "وقفت بعد ما جاوبت سؤال " + (i + 1) + " من " + n + ". إجابتك محفوظة، دوس «السؤال التالي» وكمّل."
      : "وقفت عند سؤال " + (i + 1) + " من " + n + ". كمّل من نفس السؤال.";

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "qz-resume__reset";
    btn.textContent = "ابدأ من الأول";
    btn.addEventListener("click", function () { reset(); });

    wrap.appendChild(ico);
    wrap.appendChild(txt);
    wrap.appendChild(btn);
    elCard.parentNode.insertBefore(wrap, elCard);
  }

  /* ---------- sound ---------- */

  var soundOn = true;
  try { if (localStorage.getItem("yrm-quiz-sound") === "off") soundOn = false; } catch (e) {}
  var auR = new Audio("../assets/audio/right.mp3");
  var auW = new Audio("../assets/audio/wrong.mp3");
  auR.preload = "auto"; auW.preload = "auto"; auR.volume = 0.85; auW.volume = 0.7;

  function paintSound() {
    if (!sBtn) return;
    sBtn.setAttribute("aria-pressed", soundOn ? "true" : "false");
    sBtn.textContent = soundOn ? "الصوت شغال" : "الصوت مقفول";
  }
  paintSound();
  if (sBtn) {
    sBtn.addEventListener("click", function () {
      soundOn = !soundOn;
      try { localStorage.setItem("yrm-quiz-sound", soundOn ? "on" : "off"); } catch (e) {}
      paintSound();
    });
  }
  function play(a) {
    if (!soundOn) return;
    try { a.currentTime = 0; var p = a.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
  }

  /* ---------- rendering ---------- */

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function scoreText() {
    elScore.textContent = answered ? (correct + " صح من " + answered) : (n + " سؤال");
  }

  function render() {
    locked = false;
    var it = D.items[i];
    elNum.innerHTML = "<b>" + (i + 1) + "</b><span>سؤال " + (i + 1) + " من " + n + "</span>";
    elQ.textContent = it.q;
    elOpts.innerHTML = "";
    it.o.forEach(function (txt, k) {
      var li = document.createElement("li");
      var b = document.createElement("button");
      b.type = "button";
      b.className = "qz-opt";
      b.setAttribute("data-k", k);
      b.innerHTML = '<span class="qz-opt__l">' + L[k] + "</span><span>" + escapeHtml(txt) + "</span>";
      b.addEventListener("click", function () { answer(k); });
      li.appendChild(b);
      elOpts.appendChild(li);
    });
    elFb.className = "qz-fb";
    elFb.textContent = "";
    elNext.className = "qz-next";
    elNext.textContent = (i === n - 1) ? "شوف النتيجة" : "السؤال التالي";
    elCard.style.display = "";
    elEnd.className = "qz-end";
    elProg.style.width = (i / n * 100).toFixed(2) + "%";
    scoreText();
  }

  function markAnswer(k, withSound) {
    var it = D.items[i], ok = (k === it.a);
    Array.prototype.forEach.call(elOpts.querySelectorAll(".qz-opt"), function (b) {
      b.disabled = true;
      var kk = Number(b.getAttribute("data-k"));
      if (kk === it.a) b.classList.add("is-ok");
      if (kk === k && !ok) b.classList.add("is-bad");
    });
    if (ok) { elFb.className = "qz-fb on ok"; elFb.textContent = "إجابة صح ✓"; if (withSound) play(auR); }
    else { elFb.className = "qz-fb on bad"; elFb.textContent = "الإجابة الصح: " + L[it.a]; if (withSound) play(auW); }
    elNext.className = "qz-next on";
    elProg.style.width = ((i + 1) / n * 100).toFixed(2) + "%";
    locked = true;
  }

  function answer(k) {
    if (locked) return;
    var it = D.items[i];
    picked = k;
    answered++;
    if (k === it.a) correct++;
    markAnswer(k, true);
    scoreText();
    store();
  }

  elNext.addEventListener("click", function () {
    if (i === n - 1) { finish(); return; }
    i++;
    picked = null;
    store();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  function finish() {
    elCard.style.display = "none";
    dropNote();
    forget();
    var pct = Math.round(correct / n * 100), msg;
    if (pct >= 90) msg = "ممتاز، إنت ماسك الدرس كويس.";
    else if (pct >= 75) msg = "كويس جدًا، راجع الأسئلة اللي غلطت فيها وبقى تمام.";
    else if (pct >= 50) msg = "نص الطريق. راجع الدرس تاني وجرّب الاختبار من جديد.";
    else msg = "محتاج ترجع للدرس تاني، وبعدها جرّب الاختبار من أول.";
    elEndBig.textContent = correct;
    elEndMsg.textContent = msg + " · " + pct + "٪";
    elEnd.className = "qz-end on";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function reset() {
    forget();
    dropNote();
    i = 0; correct = 0; answered = 0; picked = null;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (elRetry) elRetry.addEventListener("click", reset);

  /* ---------- start ---------- */

  var resumed = restore();
  render();
  if (resumed) {
    if (picked !== null) { markAnswer(picked, false); scoreText(); }
    note();
  }
})();
