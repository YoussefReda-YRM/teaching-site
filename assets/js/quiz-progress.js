/* Shows, on each lesson card of the question bank, whether the student
   stopped in the middle of that lesson's quiz, and where. The quiz pages
   themselves save the progress; this only reads it. */
(function () {
  var PREFIX = "yrm-quiz-progress:";

  function saved() {
    var out = {};
    try {
      for (var k = 0; k < localStorage.length; k++) {
        var key = localStorage.key(k);
        if (!key || key.indexOf(PREFIX) !== 0) continue;
        var raw = localStorage.getItem(key);
        if (!raw) continue;
        var s = JSON.parse(raw);
        if (!s || typeof s.i !== "number" || s.i < 0) continue;
        if (!(s.i > 0 || typeof s.picked === "number")) continue;
        out[key.slice(PREFIX.length)] = s;
      }
    } catch (e) {}
    return out;
  }

  function paint() {
    var links = document.querySelectorAll(".qz-item__link[data-lesson]");
    if (!links.length) return;
    var all = saved();
    var ar = (document.documentElement.lang || "ar").indexOf("ar") === 0;

    Array.prototype.forEach.call(links, function (a) {
      var lesson = a.getAttribute("data-lesson");
      var s = all[lesson];
      var chip = a.querySelector(".qz-item__resume");

      if (!s) {
        if (chip && chip.parentNode) chip.parentNode.removeChild(chip);
        a.classList.remove("is-resumed");
        return;
      }

      var total = (typeof s.n === "number" && s.n > 0) ? s.n : 40;
      var at = Math.min(s.i + 1, total);
      var text = ar
        ? ("كمّل من سؤال " + at + " من " + total)
        : ("Resume at question " + at + " of " + total);

      if (!chip) {
        chip = document.createElement("span");
        chip.className = "qz-item__resume";
        a.appendChild(chip);
      }
      chip.textContent = text;
      a.classList.add("is-resumed");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", paint);
  } else {
    paint();
  }

  var langBtn = document.getElementById("langBtn");
  if (langBtn) langBtn.addEventListener("click", function () { setTimeout(paint, 0); });

  try {
    new MutationObserver(function (records) {
      for (var r = 0; r < records.length; r++) {
        if (records[r].attributeName === "lang") { paint(); return; }
      }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  } catch (e) {}

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) paint();
  });
  window.addEventListener("pageshow", paint);
})();
