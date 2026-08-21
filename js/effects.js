/* ═══════════════════════════════════════════════
   Effects: ambient background particles ·
   floating hearts · fireworks · heart bursts
   ═══════════════════════════════════════════════ */

const Effects = (() => {
  "use strict";

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const HEART_COLORS = ["#e894b0", "#f3b7cc", "#ffd9e4", "#d67a9c", "#fff0f5"];
  const EMOJI_HEARTS = ["❤️", "🤍", "💗", "✨", "💫"];

  /* ─────────── Helpers ─────────── */
  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function fitCanvas(canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));
    return dpr;
  }

  function drawHeartPath(ctx, x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y + size * 0.32);
    ctx.bezierCurveTo(x, y, x - size * 0.55, y - size * 0.28, x - size * 0.55, y + size * 0.08);
    ctx.bezierCurveTo(x - size * 0.55, y + size * 0.38, x - size * 0.18, y + size * 0.54, x, y + size * 0.78);
    ctx.bezierCurveTo(x + size * 0.18, y + size * 0.54, x + size * 0.55, y + size * 0.38, x + size * 0.55, y + size * 0.08);
    ctx.bezierCurveTo(x + size * 0.55, y - size * 0.28, x, y, x, y + size * 0.32);
    ctx.closePath();
  }

  /* ─────────── 1. Background floating particles ─────────── */
  const heartsCanvas = document.getElementById("hearts-canvas");
  const heartsCtx = heartsCanvas ? heartsCanvas.getContext("2d") : null;
  let floaters = [];

  function spawnFloater(fromBottom) {
    const type = pick(["heart", "heart", "petal", "petal", "sparkle"]);
    return {
      type,
      x: rand(0, heartsCanvas.width),
      y: fromBottom ? heartsCanvas.height + 30 : rand(0, heartsCanvas.height),
      size: type === "sparkle" ? rand(3, 6) : rand(7, 15),
      speed: rand(0.14, 0.42),
      drift: rand(-0.12, 0.12),
      rot: rand(0, Math.PI * 2),
      spin: rand(-0.005, 0.005),
      alpha: type === "sparkle" ? rand(0.28, 0.55) : rand(0.12, 0.24),
      color: pick(HEART_COLORS),
      wobble: rand(0, Math.PI * 2)
    };
  }

  function seedFloaters() {
    if (!heartsCtx) return;
    const count = window.innerWidth < 640 ? 12 : 20;
    floaters = Array.from({ length: count }, () => spawnFloater(false));
  }

  function drawPetal(ctx, size) {
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.75);
    ctx.bezierCurveTo(size * 0.5, -size * 0.35, size * 0.5, size * 0.35, 0, size * 0.75);
    ctx.bezierCurveTo(-size * 0.5, size * 0.35, -size * 0.5, -size * 0.35, 0, -size * 0.75);
    ctx.closePath();
  }

  function drawSparkle(ctx, r) {
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(0, 0, r, 0);
    ctx.quadraticCurveTo(0, 0, 0, r);
    ctx.quadraticCurveTo(0, 0, -r, 0);
    ctx.quadraticCurveTo(0, 0, 0, -r);
    ctx.closePath();
  }

  function stepFloaters() {
    if (!heartsCtx) return;
    const { width, height } = heartsCanvas;
    heartsCtx.clearRect(0, 0, width, height);
    floaters.forEach(f => {
      f.y -= f.speed;
      f.wobble += 0.01;
      f.rot += f.spin;
      f.x += Math.sin(f.wobble) * 0.35 + f.drift;
      if (f.y < -30) Object.assign(f, spawnFloater(true));

      const twinkle = f.type === "sparkle"
        ? 0.45 + Math.abs(Math.sin(f.wobble * 2.2)) * 0.55
        : 1;

      heartsCtx.globalAlpha = f.alpha * twinkle;
      heartsCtx.fillStyle = f.color;

      if (f.type === "heart") {
        drawHeartPath(heartsCtx, f.x, f.y, f.size);
        heartsCtx.fill();
      } else if (f.type === "petal") {
        heartsCtx.save();
        heartsCtx.translate(f.x, f.y);
        heartsCtx.rotate(f.rot);
        drawPetal(heartsCtx, f.size);
        heartsCtx.fill();
        heartsCtx.restore();
      } else {
        drawSparkle(heartsCtx, f.size);
        heartsCtx.fill();
      }
    });
    heartsCtx.globalAlpha = 1;
  }

  /* ─────────── 2. FX canvas — confetti + fireworks ─────────── */
  const fxCanvas = document.getElementById("fx-canvas");
  const fxCtx = fxCanvas ? fxCanvas.getContext("2d") : null;
  let particles = [];
  let fxRunning = false;

  function ensureFxLoop() {
    if (fxRunning || !fxCtx) return;
    fxRunning = true;
    requestAnimationFrame(stepFx);
  }

  function stepFx() {
    if (!fxCtx) return;
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);

    particles = particles.filter(p => p.life > 0);
    particles.forEach(p => {
      p.vy += p.gravity;
      p.vx *= p.drag;
      p.vy *= p.drag;
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 1;
      p.rotation += p.spin;

      const t = p.life / p.maxLife;
      fxCtx.save();
      fxCtx.globalAlpha = Math.max(0, Math.min(1, t));
      fxCtx.translate(p.x, p.y);
      fxCtx.rotate(p.rotation);

      if (p.shape === "heart") {
        fxCtx.fillStyle = p.color;
        drawHeartPath(fxCtx, 0, 0, p.size);
        fxCtx.fill();
      } else {
        fxCtx.fillStyle = p.color;
        fxCtx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      }
      fxCtx.restore();
    });

    if (particles.length > 0) {
      requestAnimationFrame(stepFx);
    } else {
      fxRunning = false;
      fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    }
  }

  function spawnBurst(x, y, opts = {}) {
    if (!fxCtx || reduced) return;
    const {
      count = 36,
      power = 7,
      shapes = ["heart", "rect"],
      colors = HEART_COLORS,
      gravity = 0.16,
      spread = Math.PI * 2,
      baseAngle = 0
    } = opts;

    for (let i = 0; i < count; i++) {
      const angle = baseAngle + rand(-spread / 2, spread / 2);
      const speed = rand(power * 0.35, power);
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity,
        drag: 0.985,
        size: rand(7, 15),
        color: pick(colors),
        shape: pick(shapes),
        rotation: rand(0, Math.PI * 2),
        spin: rand(-0.12, 0.12),
        life: rand(50, 95),
        maxLife: 95
      });
    }
    ensureFxLoop();
  }

  function confettiCelebration() {
    if (!fxCtx) return;
    spawnBurst(fxCanvas.width * 0.5, fxCanvas.height * 0.36, { count: 44, power: 8 });
  }

  /* Fireworks — on screen click */
  function onClickFireworks(e) {
    if (e.target.closest("button, a, input, .envelope, .reason-card, .gallery-item")) return;
    spawnBurst(e.clientX * (fxCanvas.width / window.innerWidth), e.clientY * (fxCanvas.height / window.innerHeight), {
      count: 14,
      power: 4.5,
      gravity: 0.09
    });
  }

  /* ─────────── 3. Heart bursts (DOM) ─────────── */
  function burstHearts(x, y, count = 10) {
    if (reduced) return;
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "burst-heart";
      el.textContent = pick(EMOJI_HEARTS);
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.setProperty("--bx", `${rand(-90, 90)}px`);
      el.style.setProperty("--by", `${rand(-140, -60)}px`);
      el.style.setProperty("--br", `${rand(-40, 40)}deg`);
      el.style.fontSize = `${rand(16, 30)}px`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1200);
    }
  }

  /* ─────────── Init ─────────── */
  function init() {
    if (heartsCanvas) {
      fitCanvas(heartsCanvas);
      seedFloaters();
      window.addEventListener("resize", () => {
        fitCanvas(heartsCanvas);
        seedFloaters();
      });
    }
    if (fxCanvas) fitCanvas(fxCanvas);
    window.addEventListener("resize", () => {
      if (fxCanvas) fitCanvas(fxCanvas);
    });

    if (!reduced) {
      (function loop() {
        if (!document.hidden) stepFloaters();
        requestAnimationFrame(loop);
      })();
      document.addEventListener("click", onClickFireworks);
    } else if (heartsCtx) {
      stepFloaters();
    }
  }

  return { init, confettiCelebration, burstHearts };
})();
