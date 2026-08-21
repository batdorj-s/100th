/* ═══════════════════════════════════════════════
   Quote · Secret room · Chat · Music
   ═══════════════════════════════════════════════ */

const Modules = (() => {
  "use strict";

  /* ─────────── DAILY QUOTE ─────────── */
  function initQuote() {
    const textEl = document.getElementById("daily-quote");
    const authorEl = document.getElementById("quote-author");
    if (!textEl || !CONFIG.quotes.length) return;

    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now - start) / 86400000);
    const quote = CONFIG.quotes[dayOfYear % CONFIG.quotes.length];

    textEl.textContent = quote.text;
    if (authorEl) authorEl.textContent = quote.author || "— Our love —";
  }

  /* ─────────── SECRET ROOM ─────────── */
  function initSecret() {
    const form = document.getElementById("secret-form");
    const input = document.getElementById("secret-input");
    const error = document.getElementById("secret-error");
    const box = document.getElementById("secret-box");
    const revealed = document.getElementById("secret-revealed");
    const message = document.getElementById("secret-message");
    if (!form || !input) return;

    form.addEventListener("submit", e => {
      e.preventDefault();
      if (input.value.trim() === String(CONFIG.secret.code)) {
        if (box) box.classList.add("hidden");
        if (error) error.classList.add("hidden");
        if (revealed) revealed.classList.remove("hidden");
        if (message) message.innerHTML = CONFIG.secret.message.replace(/\n/g, "<br>");
        Effects.confettiCelebration();
      } else {
        if (error) {
          error.classList.remove("hidden");
          error.style.animation = "none";
          void error.offsetWidth;
          error.style.animation = "";
        }
        input.value = "";
        input.focus();
      }
    });
  }

  /* ─────────── CHAT MEMORIES ─────────── */
  let chatTimers = [];

  function clearChatTimers() {
    chatTimers.forEach(t => clearTimeout(t));
    chatTimers = [];
  }

  function playChat() {
    const container = document.getElementById("chat-messages");
    if (!container) return;

    clearChatTimers();
    container.innerHTML = "";

    let delay = 400;
    CONFIG.chat.forEach(msg => {
      chatTimers.push(setTimeout(() => {
        const typing = document.createElement("div");
        typing.className = `typing-indicator${msg.who === "me" ? " me-typing" : ""}`;
        typing.innerHTML = "<i></i><i></i><i></i>";
        if (msg.who === "me") {
          typing.style.alignSelf = "flex-end";
          typing.style.background = "rgba(244,86,140,.15)";
        }
        container.appendChild(typing);
        container.scrollTop = container.scrollHeight;

        chatTimers.push(setTimeout(() => {
          typing.remove();
          const bubble = document.createElement("div");
          bubble.className = `chat-bubble ${msg.who}`;
          bubble.textContent = msg.text;
          container.appendChild(bubble);
          container.scrollTop = container.scrollHeight;
        }, 900));
      }, delay));

      delay += 1900;
    });
  }

  function initChat() {
    const window_ = document.getElementById("chat-window");
    if (!window_) return;

    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          playChat();
          io.disconnect();
        }
      });
    }, { threshold: 0.4 });
    io.observe(window_);

    const replay = document.getElementById("chat-replay");
    if (replay) replay.addEventListener("click", playChat);
  }

  /* ─────────── SPOTIFY ─────────── */
  function initSpotify() {
    const frame = document.getElementById("spotify-frame");
    if (!frame) return;

    if (CONFIG.spotifyEmbedUrl) {
      frame.innerHTML =
        `<iframe src="${CONFIG.spotifyEmbedUrl}" width="100%" height="352"
          frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy" title="Our playlist"></iframe>`;
    } else {
      frame.innerHTML = `
        <div class="spotify-empty">
          <div class="big">🎧</div>
          <p><b>Our playlist will appear here.</b><br>
          On Spotify: playlist → Share → Embed link, copy it<br>
          and paste it into <code>spotifyEmbedUrl</code> in config.js.</p>
        </div>`;
    }
  }

  /* ─────────── MUSIC PLAYER ─────────── */
  function initMusic() {
    const toggle = document.getElementById("music-toggle");
    const audio = document.getElementById("bg-music");
    if (!toggle || !audio) return;

    if (!CONFIG.musicSrc) {
      toggle.classList.add("hidden");
      return;
    }

    toggle.classList.remove("hidden");
    audio.src = CONFIG.musicSrc;

    toggle.addEventListener("click", () => {
      if (audio.paused) {
        audio.play()
          .then(() => toggle.classList.add("playing"))
          .catch(() => toggle.classList.remove("playing"));
      } else {
        audio.pause();
        toggle.classList.remove("playing");
      }
    });
  }

  /* ─────────── 100 REASONS ─────────── */
  const REASON_KEY = "reason100";

  function initReasons() {
    const card = document.getElementById("reason-card");
    const indexEl = document.getElementById("reason-index");
    const textEl = document.getElementById("reason-text");
    if (!card || !textEl || !CONFIG.reasons.length) return;

    let current = 0;
    try {
      const saved = parseInt(localStorage.getItem(REASON_KEY), 10);
      if (!Number.isNaN(saved) && saved >= 0 && saved < CONFIG.reasons.length) {
        current = saved;
      }
    } catch {
      /* Start from 0 without localStorage */
    }

    function show() {
      textEl.textContent = CONFIG.reasons[current];
      if (indexEl) indexEl.textContent = `${current + 1} / ${CONFIG.reasons.length}`;
    }

    function next() {
      current = (current + 1) % CONFIG.reasons.length;
      try {
        localStorage.setItem(REASON_KEY, String(current));
      } catch {
        /* skip */
      }
      textEl.classList.remove("swap");
      void textEl.offsetWidth;
      textEl.classList.add("swap");
      show();
    }

    show();

    card.addEventListener("click", next);
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        next();
      }
    });
  }

  /* ─────────── Init ─────────── */
  function init() {
    if (typeof CONFIG === "undefined") return;
    initReasons();
    initQuote();
    initSecret();
    initChat();
    initSpotify();
    initMusic();
  }

  return { init };
})();
