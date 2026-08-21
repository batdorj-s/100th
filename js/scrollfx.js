/* ═══════════════════════════════════════════════
   Scroll effects: progress bar ·
   hero exit · count-up · 3D tilt
   ═══════════════════════════════════════════════ */

const ScrollFX = (() => {
  "use strict";

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  /* ─────────── 1. Scroll progress bar ─────────── */
  function initProgress() {
    const bar = document.getElementById("scroll-progress");
    if (!bar) return;

    let ticking = false;

    function update() {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      bar.style.transform = `scaleX(${ratio})`;
      ticking = false;
    }

    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /* ─────────── 2. Hero exit — slides away ─────────── */
  function initHeroExit() {
    if (reduced) return;
    const hero = document.getElementById("hero");
    const inner = hero ? hero.querySelector(".hero-inner") : null;
    if (!hero || !inner) return;

    let ticking = false;
    let transitionCleared = false;

    function update() {
      const p = Math.min(1, window.scrollY / (window.innerHeight * 0.85));
      if (p > 0 && !transitionCleared) {
        inner.style.transition = "none";
        transitionCleared = true;
      }
      if (p <= 0 && transitionCleared) {
        inner.style.transition = "";
        transitionCleared = false;
      }
      inner.style.opacity = String(1 - p * 0.9);
      inner.style.transform = `translateY(${p * -70}px) scale(${1 - p * 0.08})`;
      ticking = false;
    }

    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
  }

  /* ─────────── 3. Count-up numbers ─────────── */
  function animateCount(el, target, duration = 1600) {
    const start = performance.now();

    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function initCountUp() {
    const targets = document.querySelectorAll(".stats-row b");
    if (!targets.length) return;

    if (reduced || !("IntersectionObserver" in window)) return;

    targets.forEach(el => {
      el.dataset.final = el.textContent;
      el.textContent = "0";
    });

    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        entry.target.querySelectorAll("b").forEach(b => {
          animateCount(b, parseInt(b.dataset.final, 10) || 0);
        });
      });
    }, { threshold: 0.4 });

    io.observe(targets[0].closest(".stats-row"));
  }

  /* ─────────── 4. 3D tilt cards ─────────── */
  function initTilt() {
    if (!finePointer || reduced) return;
    const cards = document.querySelectorAll(".reason-card");

    cards.forEach(card => {
      card.addEventListener("pointermove", e => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--ry", `${(px * 10).toFixed(2)}deg`);
        card.style.setProperty("--rx", `${(-py * 8).toFixed(2)}deg`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* ─────────── Init ─────────── */
  function init() {
    initProgress();
    initHeroExit();
    initCountUp();
    initTilt();
  }

  return { init };
})();
