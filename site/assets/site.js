/* Shared behaviour: animated icon set, header, scroll reveals, count-up, parallax, tilt. */
(function () {
  "use strict";
  var doc = document;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Icon set (one matched family, all animated in styles.css) ---------- */
  var I = {
    chip: '<path class="pins" d="M20 8v8M32 8v8M44 8v8M20 48v8M32 48v8M44 48v8M8 20h8M8 32h8M8 44h8M48 20h8M48 32h8M48 44h8"/><rect class="fl" x="14" y="14" width="36" height="36" rx="5"/><rect class="wt core" x="22" y="22" width="20" height="20" rx="3" stroke-width="2.5"/><text x="32" y="37" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="12" class="nf txt">AI</text>',
    arm: '<rect class="fl" x="12" y="46" width="26" height="10" rx="3"/><g class="a1"><path d="M25 46V26" stroke-width="10"/><path class="ac2" d="M25 46V26" stroke-width="4"/><g class="a2"><path d="M25 26H46" stroke-width="10"/><path class="ac2" d="M25 26H46" stroke-width="4"/><path d="M46 20a6 6 0 0 1 0 12"/></g></g><circle class="wt" cx="25" cy="46" r="3" stroke-width="2"/>',
    tower: '<g class="w w1 ac"><path d="M26.4 12.4A8 8 0 0 0 26.4 23.6M37.6 12.4A8 8 0 0 1 37.6 23.6"/></g><g class="w w2 ac"><path d="M22.1 8.1A14 14 0 0 0 22.1 27.9M41.9 8.1A14 14 0 0 1 41.9 27.9"/></g><circle class="fl" cx="32" cy="18" r="3.5" stroke-width="2.5"/><path d="M32 22L21 58M32 22L43 58M25 42h14M23 50h18M26 42L41 50M38 42L23 50"/>',
    mega: '<path class="fl" d="M10 28L36 16V48L10 36Z"/><path class="wt" d="M13 37v11a3 3 0 0 0 3 3h3a3 3 0 0 0 3-3V34"/><g class="w w1 ac"><path d="M42 27a8 8 0 0 1 0 10"/></g><g class="w w2 ac"><path d="M48 21a15 15 0 0 1 0 22"/></g><g class="w w3 ac"><path d="M54 15a22 22 0 0 1 0 34"/></g>',
    sat: '<g class="satb"><rect class="fl" x="3" y="26" width="19" height="12" rx="1.5" stroke-width="2.5"/><path d="M9.5 26v12M16 26v12M3 32h19" stroke-width="1.5"/><rect class="fl" x="42" y="26" width="19" height="12" rx="1.5" stroke-width="2.5"/><path d="M48.5 26v12M55 26v12M42 32h19" stroke-width="1.5"/><rect class="wt" x="22" y="24" width="20" height="16" rx="3"/><path d="M32 40v6M26 50q6-6 12 0"/></g><g class="w w1 ac"><path d="M29 56a6 6 0 0 0 6 0"/></g><g class="w w2 ac"><path d="M25 60a12 12 0 0 0 14 0"/></g>',
    brief: '<rect class="wt" x="14" y="10" width="34" height="46" rx="4"/><rect class="fl" x="23" y="6" width="16" height="9" rx="2.5"/><path class="ac ln1" d="M21 26h20"/><path class="ac ln2" d="M21 34h20"/><path class="ac ln3" d="M21 42h11"/><g class="pen"><path class="fl" d="M42 50l12-12 5 5-12 12-7 2z"/><path d="M54 38l5 5" stroke-width="2.5"/></g>',
    gather: '<path class="ac flow" d="M32 32L14 16M32 32L50 16M32 32L14 48M32 32L50 48"/><circle class="fl n n1" cx="14" cy="16" r="6"/><circle class="fl n n2" cx="50" cy="16" r="6"/><circle class="fl n n3" cx="14" cy="48" r="6"/><circle class="fl n n4" cx="50" cy="48" r="6"/><circle class="wt core" cx="32" cy="32" r="8"/>',
    check: '<path class="fl" d="M32 6L52 14V30C52 43 43 53 32 58C21 53 12 43 12 30V14Z"/><path class="ac tick" d="M22 32l7 7 13-14" stroke-width="4"/>',
    decide: '<path d="M16 8v50"/><path class="fl flag" d="M16 10h32l-7 9 7 9H16z"/><path d="M10 58h14"/>',
    mail: '<g class="letter"><rect class="fl" x="16" y="8" width="32" height="24" rx="2"/><path class="ac" d="M22 15h20M22 21h13" stroke-width="2.5"/></g><rect class="wt" x="6" y="22" width="52" height="34" rx="4"/><path class="flap" d="M6 26l26 18 26-18"/>',
    loop: '<g class="spin"><path class="ac" d="M32 12a20 20 0 0 1 18 11M52 12v11H41"/><path class="ac" d="M32 52a20 20 0 0 1-18-11M12 52V41h11"/></g><circle class="fa core2" cx="32" cy="32" r="5" stroke-width="2.5"/>',
    ticket: '<g class="tk"><path class="fl" d="M8 18h48v9a5 5 0 0 0 0 10v9H8v-9a5 5 0 0 0 0-10z"/><path class="ac dash" d="M40 20v24" stroke-dasharray="3 4" stroke-width="2.5"/><path d="M16 28h16M16 36h10" stroke-width="2.5"/></g>',
    sheet: '<rect class="wt" x="8" y="10" width="48" height="44" rx="4"/><path class="fl" d="M8 14a4 4 0 0 1 4-4h40a4 4 0 0 1 4 4v6H8z"/><path d="M8 31h48M8 42h48M26 20v34M42 20v34" stroke-width="2"/><rect class="fa cell" x="27" y="32" width="14" height="9" stroke="none"/>'
  };
  window.__icons = I;
  [].forEach.call(doc.querySelectorAll("i[data-ic]"), function (el) {
    var k = el.getAttribute("data-ic");
    if (!I[k]) return;
    el.outerHTML = '<svg class="aico ic-' + k + '" viewBox="0 0 64 64" aria-hidden="true" focusable="false">' + I[k] + "</svg>";
  });

  /* ---------- Header: scrolled state + mobile menu ---------- */
  var header = doc.querySelector("header.site");
  var menuBtn = doc.querySelector(".menu");
  if (menuBtn && header) {
    menuBtn.addEventListener("click", function () {
      var open = header.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    header.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("nav a")) {
        header.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Videos: playing one pauses the others ---------- */
  var vids = [].slice.call(doc.querySelectorAll("video"));
  vids.forEach(function (v) {
    v.addEventListener("play", function () {
      vids.forEach(function (o) { if (o !== v) o.pause(); });
    });
  });

  /* ---------- Scroll progress, header state, hero parallax (one rAF loop) ---------- */
  var bar = doc.createElement("div");
  bar.className = "progress";
  bar.setAttribute("aria-hidden", "true");
  doc.body.appendChild(bar);
  var hero = doc.querySelector(".hero, .phero");
  var ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY || 0;
    var h = doc.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (h > 0 ? Math.min(1, y / h) : 0) + ")";
    if (header) header.classList.toggle("scrolled", y > 12);
    if (hero && !reduce) hero.style.setProperty("--sy", Math.min(y, 800));
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ---------- Count-up ---------- */
  function fmt(n) { return n.toLocaleString("en-US"); }
  function countUp(el) {
    var to = parseFloat(el.getAttribute("data-count"));
    var suf = el.getAttribute("data-suffix") || "";
    if (reduce || isNaN(to)) { el.textContent = fmt(to) + suf; return; }
    var t0 = null, dur = 1600;
    function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(to * e)) + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- Reveal on scroll ---------- */
  var sel = [
    "main h2", ".sec .lead", ".feat", ".card", ".fact", ".stat", ".timeline", ".timeline li", ".flow", ".flow li",
    ".steps5 li", ".steps li", ".tiles li", ".table-wrap", "tbody tr", ".contact", ".nextlink", ".quote",
    ".prose h3", ".marquee", ".answer", ".prose > p", ".prose > ul", ".demo", ".demos-h", ".cats figure"
  ].join(",");
  var els = [].slice.call(doc.querySelectorAll(sel)).filter(function (e) { return !e.closest(".hero"); });
  var counts = [].slice.call(doc.querySelectorAll("[data-count]"));
  function show(e) {
    e.classList.add("in");
    if (e.hasAttribute("data-count")) countUp(e);
    [].forEach.call(e.querySelectorAll("[data-count]"), function (c) { if (!c.__done) { c.__done = 1; countUp(c); } });
  }
  if (!("IntersectionObserver" in window) || reduce) {
    els.forEach(function (e) { e.classList.add("in"); });
    counts.forEach(countUp);
  } else {
    var seen = new Set();
    els.forEach(function (e) {
      var sib = e.parentElement ? [].indexOf.call(e.parentElement.children, e) : 0;
      e.classList.add("rv");
      e.style.setProperty("--d", Math.min(sib, 7) * 80 + "ms");
    });
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (x.isIntersecting) { show(x.target); io.unobserve(x.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
    counts.forEach(function (c) {
      if (c.closest(".hero")) { setTimeout(function () { if (!c.__done) { c.__done = 1; countUp(c); } }, 900); }
    });
  }

  if (reduce) return;

  /* ---------- Hero mouse parallax ---------- */
  var heroEl = doc.querySelector(".hero");
  if (heroEl && matchMedia("(hover:hover)").matches) {
    heroEl.addEventListener("mousemove", function (e) {
      var r = heroEl.getBoundingClientRect();
      heroEl.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      heroEl.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    heroEl.addEventListener("mouseleave", function () {
      heroEl.style.setProperty("--mx", 0);
      heroEl.style.setProperty("--my", 0);
    });
  }

  /* ---------- Card tilt + magnetic buttons ---------- */
  if (matchMedia("(hover:hover)").matches) {
    [].forEach.call(doc.querySelectorAll(".card, .feat"), function (c) {
      c.addEventListener("mousemove", function (e) {
        var r = c.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        c.style.setProperty("--rx", (-y * 6).toFixed(2) + "deg");
        c.style.setProperty("--ry", (x * 8).toFixed(2) + "deg");
        c.style.setProperty("--gx", ((x + 0.5) * 100).toFixed(1) + "%");
        c.style.setProperty("--gy", ((y + 0.5) * 100).toFixed(1) + "%");
      });
      c.addEventListener("mouseleave", function () {
        c.style.setProperty("--rx", "0deg");
        c.style.setProperty("--ry", "0deg");
      });
    });
    [].forEach.call(doc.querySelectorAll(".btn"), function (b) {
      b.addEventListener("mousemove", function (e) {
        var r = b.getBoundingClientRect();
        b.style.setProperty("--bx", ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + "px");
        b.style.setProperty("--by", ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + "px");
      });
      b.addEventListener("mouseleave", function () {
        b.style.setProperty("--bx", "0px");
        b.style.setProperty("--by", "0px");
      });
    });
  }

  /* ---------- Rotating roles line ---------- */
  var rot = doc.getElementById("rot");
  if (rot) {
    var roles = (rot.getAttribute("data-roles") || "").split("|");
    var i = 0;
    if (roles.length > 1) {
      setInterval(function () {
        rot.classList.add("out");
        setTimeout(function () {
          i = (i + 1) % roles.length;
          rot.textContent = roles[i];
          rot.classList.remove("out");
        }, 350);
      }, 2400);
    }
  }
})();
