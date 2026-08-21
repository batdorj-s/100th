/* ═══════════════════════════════════════════════
   Gallery · Lightbox · Polaroid drag · Video
   ═══════════════════════════════════════════════ */

const Gallery = (() => {
  "use strict";

  const PLACEHOLDER_EMOJI = ["📷", "🌸", "💖", "✨", "🌅", "🫶"];

  /* ─────────── Timeline ─────────── */
  function buildTimeline() {
    const list = document.getElementById("timeline-list");
    if (!list) return;

    CONFIG.timeline.forEach(ev => {
      const li = document.createElement("li");
      li.className = "timeline-item";
      li.innerHTML = `
        <span class="timeline-date">${ev.date}</span>
        <h3>${ev.title}</h3>
        <p>${ev.text}</p>`;
      list.appendChild(li);
    });
  }

  /* ─────────── Gallery ─────────── */
  let lightboxIndex = 0;
  let galleryItems = [];

  function buildGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;

    galleryItems = CONFIG.gallery;
    grid.innerHTML = "";

    galleryItems.forEach((item, i) => {
      const cell = document.createElement("figure");
      cell.className = "gallery-item";
      cell.setAttribute("role", "button");
      cell.setAttribute("tabindex", "0");
      cell.setAttribute("aria-label", item.caption || `Photo ${i + 1}`);

      if (item.src) {
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.caption || "";
        img.loading = "lazy";
        img.addEventListener("error", () => {
          img.remove();
          cell.insertAdjacentHTML("afterbegin", placeholderHtml(i));
        });
        cell.appendChild(img);
      } else {
        cell.innerHTML = placeholderHtml(i);
      }

      const cap = document.createElement("figcaption");
      cap.className = "gallery-caption";
      cap.textContent = item.caption || "";
      cell.appendChild(cap);

      cell.addEventListener("click", () => openLightbox(i));
      cell.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") openLightbox(i);
      });

      grid.appendChild(cell);
    });
  }

  function placeholderHtml(i) {
    const emoji = PLACEHOLDER_EMOJI[i % PLACEHOLDER_EMOJI.length];
    return `<div class="gallery-placeholder">${emoji}</div>`;
  }

  /* ─────────── Lightbox ─────────── */
  function openLightbox(index) {
    const box = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const caption = document.getElementById("lightbox-caption");
    if (!box || !img) return;

    lightboxIndex = index;
    updateLightbox();

    box.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function updateLightbox() {
    const img = document.getElementById("lightbox-img");
    const caption = document.getElementById("lightbox-caption");
    const item = galleryItems[lightboxIndex];
    if (!img || !item) return;

    if (item.src) {
      img.src = item.src;
      img.style.display = "";
      img.onerror = () => { img.style.display = "none"; };
    } else {
      img.removeAttribute("src");
      img.style.display = "none";
    }
    if (caption) caption.textContent = item.caption || "";
  }

  function closeLightbox() {
    const box = document.getElementById("lightbox");
    if (!box) return;
    box.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function stepLightbox(dir) {
    lightboxIndex = (lightboxIndex + dir + galleryItems.length) % galleryItems.length;
    updateLightbox();
  }

  function initLightboxControls() {
    const box = document.getElementById("lightbox");
    if (!box) return;

    box.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
    box.querySelector(".lightbox-prev").addEventListener("click", () => stepLightbox(-1));
    box.querySelector(".lightbox-next").addEventListener("click", () => stepLightbox(1));

    box.addEventListener("click", e => {
      if (e.target === box) closeLightbox();
    });

    document.addEventListener("keydown", e => {
      if (box.classList.contains("hidden")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });
  }

  /* ─────────── Polaroid drag ─────────── */
  function buildPolaroids() {
    const board = document.getElementById("polaroid-board");
    if (!board) return;

    CONFIG.polaroids.forEach((p, i) => {
      const card = document.createElement("div");
      card.className = "polaroid";
      card.style.left = `${p.x}%`;
      card.style.top = `${p.y}%`;
      card.style.transform = `rotate(${p.rotate}deg)`;
      card.style.zIndex = i + 1;

      if (p.src) {
        const img = document.createElement("img");
        img.src = p.src;
        img.alt = p.caption || "";
        img.draggable = false;
        img.addEventListener("error", () => {
          img.outerHTML = `<div class="gallery-placeholder" style="aspect-ratio:1">${PLACEHOLDER_EMOJI[i % PLACEHOLDER_EMOJI.length]}</div>`;
        });
        card.appendChild(img);
      } else {
        card.innerHTML = `<div class="gallery-placeholder" style="aspect-ratio:1;border-radius:2px">${PLACEHOLDER_EMOJI[i % PLACEHOLDER_EMOJI.length]}</div>`;
      }

      const cap = document.createElement("p");
      cap.className = "polaroid-caption";
      cap.textContent = p.caption || "";
      card.appendChild(cap);

      makeDraggable(card, board);
      board.appendChild(card);
    });
  }

  function makeDraggable(el, container) {
    let startX = 0;
    let startY = 0;
    let origX = 0;
    let origY = 0;
    let dragging = false;

    el.addEventListener("pointerdown", e => {
      dragging = true;
      el.setPointerCapture(e.pointerId);
      el.classList.add("dragging");

      startX = e.clientX;
      startY = e.clientY;
      const rect = el.getBoundingClientRect();
      const parentRect = container.getBoundingClientRect();
      origX = rect.left - parentRect.left;
      origY = rect.top - parentRect.top;
      el.style.left = `${origX}px`;
      el.style.top = `${origY}px`;
      el.style.transform = "rotate(0deg)";
    });

    el.addEventListener("pointermove", e => {
      if (!dragging) return;
      const parentRect = container.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();

      let nx = origX + (e.clientX - startX);
      let ny = origY + (e.clientY - startY);

      nx = Math.max(0, Math.min(nx, parentRect.width - elRect.width));
      ny = Math.max(0, Math.min(ny, parentRect.height - elRect.height));

      el.style.left = `${nx}px`;
      el.style.top = `${ny}px`;
    });

    const stop = () => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove("dragging");
    };
    el.addEventListener("pointerup", stop);
    el.addEventListener("pointercancel", stop);
  }

  /* ─────────── Video (lazy YouTube) ─────────── */
  function initVideo() {
    const frame = document.getElementById("video-frame");
    if (!frame) return;

    if (!CONFIG.videoYouTubeId) {
      frame.innerHTML = `<div class="video-empty">🎬 Our video will appear here —<br>set videoYouTubeId in config.js</div>`;
      return;
    }

    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        frame.innerHTML =
          `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(CONFIG.videoYouTubeId)}?rel=0"
            title="Our video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen loading="lazy"></iframe>`;
        io.disconnect();
      });
    }, { threshold: 0.25 });
    io.observe(frame);
  }

  /* ─────────── Init ─────────── */
  function init() {
    if (typeof CONFIG === "undefined") return;
    buildTimeline();
    buildGallery();
    initLightboxControls();
    buildPolaroids();
    initVideo();
  }

  return { init };
})();
