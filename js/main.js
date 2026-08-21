/* ═══════════════════════════════════════════════
   Core init · Loader · Scroll reveal
   ═══════════════════════════════════════════════ */

const App = (() => {
  "use strict";

  /* ─────────── Page title ─────────── */
  function fillNames() {
    const title = document.querySelector("title");
    if (title) {
      title.textContent = "Happy 100th Day ❤ University";
    }
  }

  /* ─────────── Loader ─────────── */
  /* ─────────── Lily bag intro ─────────── */
  function initIntro() {
    const loader = document.getElementById("loader");
    const bag = document.getElementById("intro-bag");
    const fieldWrap = document.getElementById("intro-lilies");
    const skipBtn = document.getElementById("intro-skip");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!loader || !bag) return;

    const finish = () => {
      if (loader.classList.contains("done")) return;
      loader.classList.add("done");
      setTimeout(() => Effects.confettiCelebration(), reduced ? 0 : 500);
    };

    function releaseLilies() {
      if (!fieldWrap) return;
      const n = 11;
      for (let i = 0; i < n; i++) {
        const el = document.createElement("div");
        el.className = "intro-lily";

        const angleDeg = -155 + (i / (n - 1)) * 130;
        const rad = (angleDeg * Math.PI) / 180;
        const dist = 95 + Math.random() * 90;
        const tx = Math.round(Math.cos(rad) * dist);
        const ty = Math.round(Math.sin(rad) * dist);

        el.style.cssText =
          `--tx:${tx}px; --ty:${ty}px;` +
          `--rot:${Math.round(Math.random() * 70 - 35)}deg;` +
          `--s:${Math.round(42 + Math.random() * 38)}px;` +
          `--delay:${(i * 0.06 + Math.random() * 0.05).toFixed(2)}s;`;

        el.innerHTML = '<svg viewBox="0 0 200 200"><use href="#mini-lily"/></svg>';
        fieldWrap.appendChild(el);
      }
    }

    let opened = false;
    function open() {
      if (opened) return;
      opened = true;
      loader.classList.add("opening");
      if (!reduced) releaseLilies();
      setTimeout(() => loader.classList.add("titled"), reduced ? 0 : 650);
      setTimeout(finish, reduced ? 400 : 2900);
    }

    bag.addEventListener("click", open);
    if (skipBtn) skipBtn.addEventListener("click", finish);
  }

  /* ─────────── Scroll reveal ─────────── */
  function initReveal() {
    const targets = document.querySelectorAll(".reveal, .stagger");

    if (!("IntersectionObserver" in window)) {
      targets.forEach(t => t.classList.add("visible"));
      return;
    }

    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    targets.forEach(t => io.observe(t));
  }

  /* ─────────── Hero stagger ─────────── */
  function prepHeroStagger() {
    const inner = document.querySelector(".hero-inner.reveal");
    if (!inner) return;

    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        inner.classList.add("visible");
        io.disconnect();
      });
    }, { threshold: 0.3 });
    io.observe(inner);
  }

  /* ─────────── Init ─────────── */
  function init() {
    fillNames();

    if (typeof Effects === "object") Effects.init();
    if (typeof Countdown === "object") Countdown.init();
    if (typeof Gallery === "object") Gallery.init();
    if (typeof Letter === "object") Letter.init();
    if (typeof Modules === "object") Modules.init();
    if (typeof ScrollFX === "object") ScrollFX.init();

    initReveal();
    prepHeroStagger();
    initIntro();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  return { init };
})();
