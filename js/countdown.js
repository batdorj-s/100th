/* ═══════════════════════════════════════════════
   Countdown: time together + next milestone
   ═══════════════════════════════════════════════ */

const Countdown = (() => {
  "use strict";

  const DAY = 86400000;
  const HOUR = 3600000;
  const MINUTE = 60000;
  const SECOND = 1000;

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function getStart() {
    const d = new Date(`${CONFIG.couple.startDate}T00:00:00`);
    return Number.isNaN(d.getTime()) ? new Date() : d;
  }

  function set(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function tick() {
    const start = getStart();
    const now = new Date();
    const diff = Math.max(0, now - start);

    const days = Math.floor(diff / DAY);
    const hours = Math.floor((diff % DAY) / HOUR);
    const mins = Math.floor((diff % HOUR) / MINUTE);
    const secs = Math.floor((diff % MINUTE) / SECOND);

    set("cd-days", days.toLocaleString("mn-MN"));
    set("cd-hours", pad(hours));
    set("cd-mins", pad(mins));
    set("cd-secs", pad(secs));

    set("hero-days", days);
    set("st-weeks", Math.floor(days / 7).toLocaleString("mn-MN"));
    set("st-hours-total", (days * 24 + hours).toLocaleString("mn-MN"));

    tickMilestone(start, now, days);
  }

  /* ── Next milestone (footer) ── */
  let msTargetDays = 200;

  function tickMilestone(start, now, daysPassed) {
    msTargetDays = (Math.floor(daysPassed / 100) + 1) * 100;
    if (msTargetDays <= daysPassed) msTargetDays += 100;

    const target = new Date(start.getTime() + msTargetDays * DAY);
    const diff = Math.max(0, target - now);

    set("ms-target", msTargetDays);
    set("ms-days", Math.floor(diff / DAY));
    set("ms-hours", pad(Math.floor((diff % DAY) / HOUR)));
    set("ms-mins", pad(Math.floor(diff % HOUR / MINUTE)));
    set("ms-secs", pad(Math.floor(diff % MINUTE / SECOND)));
  }

  function init() {
    if (typeof CONFIG === "undefined") return;

    const footerDate = document.getElementById("footer-date");
    if (footerDate) {
      const start = getStart();
      footerDate.textContent =
        `Happy 100th Day · since ${start.getFullYear()}`;
    }

    tick();
    setInterval(tick, 1000);
  }

  return { init };
})();
