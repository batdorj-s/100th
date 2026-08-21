/* ═══════════════════════════════════════════════
   Envelope letter · Typewriter · Time capsule
   ═══════════════════════════════════════════════ */

const Letter = (() => {
  "use strict";

  const DAY = 86400000;
  const HOUR = 3600000;
  const MINUTE = 60000;
  const SECOND = 1000;

  /* ─────────── Envelope + Typewriter ─────────── */
  let typingStarted = false;
  let typingTimer = null;

  function initEnvelope() {
    const envelope = document.getElementById("envelope");
    if (!envelope) return;

    const greeting = document.getElementById("letter-greeting");
    const body = document.getElementById("letter-body");
    const sign = document.getElementById("letter-sign");

    if (greeting) greeting.textContent = CONFIG.letter.greeting;
    if (sign) sign.textContent = CONFIG.letter.sign;
    if (body) body.textContent = "";

    const open = () => {
      if (envelope.classList.contains("open")) return;
      envelope.classList.add("open");
      startTypewriter(body);
      setTimeout(() => {
        const rect = envelope.getBoundingClientRect();
        Effects.burstHearts(rect.left + rect.width / 2, rect.top + rect.height / 3, 12);
      }, 600);
    };

    envelope.addEventListener("click", open);
    envelope.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  }

  function startTypewriter(el) {
    if (!el || typingStarted) return;
    typingStarted = true;

    const text = CONFIG.letter.body;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      el.textContent = text;
      return;
    }

    let i = 0;
    typingTimer = setInterval(() => {
      i += 1;
      el.textContent = text.slice(0, i);
      el.scrollTop = el.scrollHeight;
      if (i >= text.length) clearInterval(typingTimer);
    }, 28);
  }

  /* ─────────── Time capsule ─────────── */
  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function initCapsule() {
    const box = document.getElementById("capsule-box");
    if (!box) return;

    const { unlockDate, label, message } = CONFIG.timeCapsule;
    const target = new Date(`${unlockDate}T00:00:00`);
    if (Number.isNaN(target.getTime())) return;

    function renderLocked() {
      box.innerHTML = `
        <div class="capsule-lock">🔒</div>
        <p>This message is locked until <b class="capsule-date">${label}</b>.</p>
        <div class="capsule-countdown">
          <span><b id="cap-d">—</b>days</span>
          <span><b id="cap-h">—</b>hours</span>
          <span><b id="cap-m">—</b>minutes</span>
          <span><b id="cap-s">—</b>seconds</span>
        </div>`;
      tick();
    }

    function tick() {
      const diff = target - new Date();
      if (diff <= 0) {
        renderUnlocked(true);
        return;
      }
      const d = document.getElementById("cap-d");
      const h = document.getElementById("cap-h");
      const m = document.getElementById("cap-m");
      const s = document.getElementById("cap-s");
      if (!d) return;
      d.textContent = Math.floor(diff / DAY);
      h.textContent = pad(Math.floor((diff % DAY) / HOUR));
      m.textContent = pad(Math.floor((diff % HOUR) / MINUTE));
      s.textContent = pad(Math.floor((diff % MINUTE) / SECOND));
    }

    function renderUnlocked(celebrate) {
      box.innerHTML = `
        <div class="capsule-lock" style="animation:none">🔓</div>
        <p class="capsule-message">${message.replace(/\n/g, "<br>")}</p>`;
      if (celebrate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        Effects.confettiCelebration();
      }
    }

    if (new Date() >= target) {
      renderUnlocked(false);
    } else {
      renderLocked();
      setInterval(() => {
        if (document.getElementById("cap-d")) tick();
      }, 1000);
    }
  }

  /* ─────────── Init ─────────── */
  function init() {
    if (typeof CONFIG === "undefined") return;
    initEnvelope();
    initCapsule();
  }

  return { init };
})();
