/* ═══════════════════════════════════════════════
   ⭐ EDIT EVERYTHING HERE — all content lives in
   this file. Replace names, dates, photos and
   texts with your own, save, and the site updates.
   ═══════════════════════════════════════════════ */

const CONFIG = {

  /* ── 1. THE COUPLE ─────────────────────────── */
  couple: {
    startDate: "2026-05-13"
  },

  /* ── 2. LETTER (inside the envelope) ────────── */
  letter: {
    greeting: "My dearest,",
    body: "A hundred days ago I asked you a question.\nToday I am writing you a hundred days of answers.\n\nIn this time you have shown me what love is,\nday after day after day. A little laugh,\na warm hand, a nightly \"goodnight\" — each one my joy.\n\nSpending every day that remains with you\nis no longer a dream of mine — it's the plan.",
    sign: "— Always yours"
  },

  /* ── 3. TIMELINE — how we met ───────────────── */
  timeline: [
    { date: "2026.05.13", title: "The first meeting", text: "Write here about where and how you first met." },
    { date: "2026.05.20", title: "The first date", text: "First movie, first coffee — write how it went." },
    { date: "2026.06.10", title: "The first trip", text: "Remember the very first place you visited together." },
    { date: "2026.07.01", title: "First fight, first making up", text: "We both learned that being together isn't this." },
    { date: "2026.08.01", title: "A month of growing together", text: "One month closer, then another…" },
    { date: "2026.08.21", title: "100 DAYS ❤", text: "Today we reached 100 days together. And this is just the beginning." }
  ],

  /* ── 4. PHOTOS ──────────────────────────────── */
  /* Copy your photos into assets/photos/ and set
     src to e.g. "assets/photos/photo1.jpg".
     Empty src shows an elegant placeholder. */
  gallery: [
    { src: "", caption: "Our first photo" },
    { src: "", caption: "Funniest moment" },
    { src: "", caption: "On our travels" },
    { src: "", caption: "Just us" },
    { src: "", caption: "At sunset" },
    { src: "", caption: "Day 100" },
    { src: "", caption: "Favorite frame" },
    { src: "", caption: "Always" },
    { src: "", caption: "Together" }
  ],

  polaroids: [
    { src: "", caption: "Favorite day", x: 8,  y: 10, rotate: -7 },
    { src: "", caption: "Laughter",      x: 40, y: 26, rotate: 5 },
    { src: "", caption: "Travel",        x: 68, y: 8,  rotate: -4 },
    { src: "", caption: "Us",            x: 18, y: 52, rotate: 6 },
    { src: "", caption: "Moments",       x: 55, y: 56, rotate: -6 }
  ],

  chat: [
    { who: "them", text: "Hi there? Can we get to know each other? 😊" },
    { who: "me",   text: "Of course! How are you?" },
    { who: "them", text: "I keep thinking about your smile from yesterday…" },
    { who: "me",   text: "My smile? 🙈" },
    { who: "them", text: "Yes. I liked it." },
    { who: "me",   text: "I liked you too ❤" }
  ],

  videoYouTubeId: "",

  /* ── 5. 100 REASONS ─────────────────────────── */
  reasons: [
    "Your laugh is like morning sunshine",
    "The warmth when you hold my hand",
    "You believe in me more than anyone",
    "When we laugh together, time disappears",
    "You brighten even the dullest days",
    "With you, everywhere feels like home",
    "Your goodnight message every evening",
    "You always give me the tastiest bite",
    "You make me laugh when I want to cry",
    "Your support has no limits",
    "Your mood lifts my worst days",
    "The songs we listen to together",
    "You notice every little thing",
    "You always remember my birthday",
    "Your eyes speak without words",
    "Walking with you, time doesn't exist",
    "You make me feel better about myself",
    "Your sense of humor is one of a kind",
    "You're by my side in hard times",
    "You light up talking about your family",
    "We try new things together",
    "I love watching you sleep",
    "You read my mind before I worry",
    "You write love letters",
    "Your palm fits perfectly with mine",
    "Cooking together is always fun",
    "Travel plans are always ready with you",
    "Everything you've taught me",
    "Your forgiveness",
    "You send funny videos",
    "Falling asleep on your shoulder",
    "You bring positive energy to my family",
    "That time we got caught in the rain",
    "How you spoil your pets",
    "You gave me the feeling of first love",
    "You love stargazing",
    "Every morning brings a new reason",
    "Even silence with you feels like bliss",
    "Your words of encouragement",
    "We plan the future together",
    "You play like a kid",
    "A heart warm as hot coffee",
    "You strike silly poses in photos",
    "You love all my flaws",
    "Movies are cozy with you",
    "Your first glance stayed in my heart",
    "Our notebook of a shared future",
    "You take care of me when I'm sick",
    "Your friends treat me with respect",
    "You love taking photos",
    "You find new ways to love me every day",
    "You find songs dedicated to me",
    "We watch sunsets together",
    "Thinking of you makes me smile",
    "You help me through tough decisions",
    "You help around the house",
    "You know how to spend rest days right",
    "You never forget my favorite things",
    "You give little gifts",
    "We taste new flavors together",
    "You give me confidence in myself",
    "You turn bad weather into a great day",
    "The books we read together",
    "You answer every question patiently",
    "You wait for me at the end of the road",
    "Bright nights belong to us",
    "Every \"I love you\" is true",
    "You motivate me to work out",
    "Your laugh is my favorite song",
    "We walk in the park together",
    "You put up with my bad habits",
    "We plan our family together",
    "You gave me your very first gift",
    "We drew a bright future together",
    "Our photo on your phone screen",
    "Life is like the foam on beer",
    "The most precious gift you gave me — your time",
    "We watch the first winter snow together",
    "Your birthday is my celebration",
    "You help me up every time I fall",
    "You say \"how are you\" every single day",
    "We savor life's flavors together",
    "Even your sneeze is cute",
    "We wait for sunrise together",
    "First place in my thoughts",
    "We talk about childhood memories",
    "The key you gave me unlocks hearts",
    "A dream of traveling around the world",
    "There are stars in your eyes",
    "Living together is extraordinary joy",
    "You have an answer for everything",
    "From laughter to tears — always together",
    "Your heart is gentle",
    "We wait for days yet to come",
    "The most beautiful coincidence of my life",
    "You want to grow old with me",
    "Your love is my certainty",
    "With you I find my true self",
    "Because of you, every day is happy",
    "Because you're not just 100 days — you're every day left 💖"
  ],

  /* ── 7. SPOTIFY ─────────────────────────────── */
  spotifyEmbedUrl: "",

  quotes: [
    { text: "I love you more than yesterday, less than tomorrow.", author: "Our love" },
    { text: "Love is two people seeing one dream together.", author: "" },
    { text: "Looking at you, my heart still skips a beat.", author: "" },
    { text: "Together, every road is shorter.", author: "" },
    { text: "To love is to choose again, every single day.", author: "" },
    { text: "You are my everyday miracle.", author: "" },
    { text: "We are one heart in two bodies.", author: "" },
    { text: "Let's spend every day to come together.", author: "" },
    { text: "Love is time's most beautiful gift.", author: "" },
    { text: "The most beautiful thing in life is being together.", author: "" },
    { text: "You taught me what love means.", author: "" },
    { text: "Love is the most beautiful story that never ends.", author: "" }
  ],

  /* ── 8. TIME CAPSULE ────────────────────────── */
  timeCapsule: {
    unlockDate: "2026-11-19",
    label: "200-day celebration",
    message: "My dearest,\n\nAre you opening this on our 200-day celebration?\nIf so, it means we are even closer than we were 100 days ago.\nMay every tomorrow be more beautiful than today.\n\n— Written on our 100th day"
  },

  /* ── 9. SECRET ROOM ─────────────────────────── */
  secret: {
    code: "100",
    message: "You are the most beautiful secret of my life.\nOnly you could guess this code —\nbecause you know our story best 💖"
  },

  /* ── 10. MUSIC ──────────────────────────────── */
  /* Copy your song to assets/music/our-song.mp3 and
     set the path below — a player will appear in the
     bottom-right corner. */
  musicSrc: ""
};
