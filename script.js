/* =========================================================
   CENTRALIZED MEDIA CONFIGURATION (28 UNIQUE PHOTOS + 1 VIDEO)
   Replace any URL with your own local file path (e.g., "./images/hero.jpg")
   ========================================================= */
const MEDIA_CONFIG = {
  // 1. Hero Gold Arch Portrait
  hero: "./audio/Hero section.png",

  // 2–6. Five Chapter Cover Cards
  covers: [
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
    "https://plus.unsplash.com/premium_photo-1723651279330-5e203dfd89b9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "https://images.unsplash.com/photo-1586807480822-0e95ba6666ad?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "https://images.unsplash.com/photo-1557229678-7a6b79e7ad2c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "https://images.unsplash.com/photo-1634654179875-eed4dec400d6?q=80&w=701&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  ],

  // 7–11. Chapter 1: 3D Carousel Memories (5 unique photos)
  chapter1: [
    {
      tag: "Memory I",
      title: "The First Spark",
      img: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80",
      story:
        "From the very first time we really talked, everything around us faded into soft background noise. You spoke with a warmth that made an ordinary day feel unforgettable.",
      quote:
        '"In a crowded room, my eyes somehow always find their way to you."',
    },
    {
      tag: "Memory II",
      title: "Effortless Laughter",
      img: "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=800&q=80",
      story:
        "Your laugh became my favorite melody without me even realizing when it happened. Even the longest, hardest days soften the moment you smile.",
      quote:
        '"Happiness is simpler than people think — it sounds just like your laugh."',
    },
    {
      tag: "Memory III",
      title: "Quiet Understanding",
      img: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=800&q=80",
      story:
        "With you, even silence feels warm and full. I never have to pretend or guard my heart when I am sitting right beside you.",
      quote:
        '"True love is feeling completely at home in someone\'s presence."',
    },
    {
      tag: "Memory IV",
      title: "Hand in Hand",
      img: "https://images.unsplash.com/photo-1513279922550-250c2129b13a?auto=format&fit=crop&w=800&q=80",
      story:
        "Every walk feels shorter when your fingers are laced with mine. No matter where the road leads, it already feels right because we are walking it together.",
      quote: '"Hold my hand for a moment, and I will hold your heart forever."',
    },
    {
      tag: "Memory V",
      title: "When I Knew",
      img: "https://images.unsplash.com/photo-1501901609772-df0848060b33?auto=format&fit=crop&w=800&q=80",
      story:
        "I stopped picturing a future by myself because every version of tomorrow that made me smile had you standing right next to me.",
      quote:
        '"You are not just part of my story — you are my favorite chapter."',
    },
  ],

  // 12–15. Chapter 2: Illustrated Love Letter Journal (4 unique photos)
  chapter2: [
    {
      title: "1. How You Changed My Ordinary Days",
      img: "https://images.unsplash.com/photo-1513279922550-250c2129b13a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      text: "Before you, days moved quickly and blurred together. With you, even simple conversations, shared coffees, and quiet evenings feel like memories worth framing forever.",
    },
    {
      title: "2. The Kindness You Carry Everywhere",
      img: "https://images.unsplash.com/photo-1765305530643-10fe4bbb355a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      text: "I admire the gentle strength in your heart — the way you care deeply, listen patiently, and bring grace into every room you step into.",
    },
    {
      title: "3. My Safe Place in Every Season",
      img: "https://images.unsplash.com/photo-1674370307894-9f9f003f2359?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      text: "Life will always bring both bright mornings and sudden storms. Knowing I have your hand to hold makes me braver, calmer, and endlessly grateful.",
    },
    {
      title: "4. The Promise I Keep in My Heart",
      img: "https://images.unsplash.com/photo-1609070306425-ba416a42ea53?q=80&w=1168&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      text: "I don't want to love you only when everything is easy. I want to choose you in the small Tuesday evenings, the big milestones, and every quiet year to come.",
    },
  ],

  // 16–21. Chapter 3: Six Flipping Velvet Heart Cards (6 unique photos)
  chapter3: [
    {
      shortTitle: "Your Smile",
      title: "The Way Your Smile Lights Up Everything",
      img: "https://images.unsplash.com/photo-1631284441499-5923ab2b1c5d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      desc: "One genuine smile from you can erase an entire week of stress in a single heartbeat.",
    },
    {
      shortTitle: "Your Voice",
      title: "The Calm Inside Your Voice",
      img: "https://plus.unsplash.com/premium_photo-1661715171685-82221f29bf2f?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      desc: "Hearing your voice at the end of a long day feels like stepping out of the rain into warm candlelight.",
    },
    {
      shortTitle: "Your Heart",
      title: "How Deeply & Sincerely You Care",
      img: "https://images.unsplash.com/photo-1732331437881-3775ec9c8395?q=80&w=790&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      desc: "You notice the small details nobody else sees, and you love with a honesty that inspires me every day.",
    },
    {
      shortTitle: "Our Talks",
      title: "Midnight Conversations That Never Feel Long Enough",
      img: "https://images.unsplash.com/photo-1537304176080-a417809b6af4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      desc: "We can talk about everything or nothing at all, and hours still disappear like minutes.",
    },
    {
      shortTitle: "Your Strength",
      title: "Your Quiet Courage & Grace",
      img: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=800&q=80",
      desc: "Watching you face life with patience, determination, and warmth makes me fall for you all over again.",
    },
    {
      shortTitle: "Just Us",
      title: "Simply Being Side by Side",
      img: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?auto=format&fit=crop&w=800&q=80",
      desc: "My favorite place on earth has never been a spot on a map — it has always been wherever you are.",
    },
  ],

  // 22–26. Chapter 4: Five Starry Future Dreams (5 unique photos)
  chapter4: [
    {
      tag: "Dream I",
      thumb: "Sunlit Coast",
      title: "Wandering Sunlit Seaside Streets",
      img: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1000&q=80",
      desc: "Slow mornings by whitewashed cliffs, warm sea breeze, and getting happily lost together with nowhere we have to rush.",
    },
    {
      tag: "Dream II",
      thumb: "Twilight Shore",
      title: "Barefoot Walks at Blue Hour",
      img: "https://images.unsplash.com/photo-1757743066455-4b5b471cdb80?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      desc: "Watching soft waves reflect the twilight sky while we talk about all the years still waiting ahead of us.",
    },
    {
      tag: "Dream III",
      thumb: "Misty Valley",
      title: "Quiet Mornings Surrounded by Nature",
      img: "https://images.unsplash.com/photo-1632661207760-6217c175e5aa?q=80&w=737&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      desc: "Two warm cups of coffee on a wooden porch, cool morning air, and peaceful silence shared with my favorite soul.",
    },
    {
      tag: "Dream IV",
      thumb: "Mountain Cabin",
      title: "Cozy Evenings Under Mountain Stars",
      img: "https://images.unsplash.com/photo-1764377845643-a4f10ff5149d?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      desc: "Starry skies above towering peaks, warm blankets, and laughing together like we have all the time in the world.",
    },
    {
      tag: "Dream V",
      thumb: "Golden Sunset",
      title: "Growing Old Through a Thousand Sunsets",
      img: "https://images.unsplash.com/photo-1617288667189-33a140fc5cbb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      desc: "Building a warm home filled with kindness, laughter, and a love that only deepens with every passing sunset.",
    },
  ],

  // 27. "Yes, Forever!" Modal (Bride & Groom Embrace)
  yesModal:
    "https://images.unsplash.com/photo-1551784017-9a59a04cba37?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

  // 28. "Not Yet..." Modal (Golden-Hour Romantic Photo)
  notYetModal:
    "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=85",

  // Chapter 5 Ring Exchange Video (MP4 16:9 H.264/AAC)
  // Place your own bride & groom ring-exchange clip at "./videos/ring-exchange.mp4".
  // If no file is found, the built-in 60fps interlocking-rings cinema plays seamlessly.
  chapter5Video: "./audio/ring.mp4",
  music: "./audio/our-song.mp3",
};

const ETERNAL_VOWS = [
  {
    title: "I Vow to Listen With Patience",
    text: "To hear not only your words, but the quiet feelings underneath them, on every bright and stormy day.",
  },
  {
    title: "I Vow to Protect Your Peace",
    text: "To be your safe harbor, your loudest supporter, and the hand that steadies you whenever life feels heavy.",
  },
  {
    title: "I Vow to Never Stop Choosing You",
    text: "Not just in grand moments, but in small everyday kindnesses that remind you how deeply you are loved.",
  },
  {
    title: "I Vow to Grow Old Laughing With You",
    text: "To celebrate every milestone, forgive gently, and build a lifetime of memories we are proud to look back on.",
  },
];

/* =========================================================
   UTILITY: GRACEFUL IMAGE FALLBACK
   ========================================================= */
function applyImage(imgEl, url) {
  if (!imgEl) return;
  imgEl.src = url;
  imgEl.onerror = () => {
    imgEl.onerror = null;
    imgEl.src =
      "data:image/svg+xml;charset=UTF-8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
          <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#3c0d24"/><stop offset="100%" stop-color="#14050c"/>
          </linearGradient></defs>
          <rect width="100%" height="100%" fill="url(#g)"/>
          <text x="50%" y="52%" text-anchor="middle" fill="#e5c07b" font-size="64" font-family="Georgia">♥</text>
        </svg>`,
      );
  };
}

/* =========================================================
   WEB AUDIO API: 72 BPM ROMANTIC BALLAD SYNTHESIZER
   (Warm Piano Chords + Low-Pass String Pad + Celesta Echo)
   ========================================================= */
const RomanticAudio = (() => {
  const audio = new Audio(MEDIA_CONFIG.music);
  audio.loop = true; // Loops the song continuously
  audio.volume = 0.6; // Volume: 0.0 (mute) to 1.0 (max)
  let isPlaying = false;

  function start() {
    audio
      .play()
      .then(() => {
        isPlaying = true;
        updateMusicUI(true);
      })
      .catch((err) => {
        console.warn("Audio could not play (check file path):", err);
        updateMusicUI(false);
      });
  }

  function stop() {
    audio.pause();
    isPlaying = false;
    updateMusicUI(false);
  }

  function toggle() {
    if (isPlaying) stop();
    else start();
  }

  return { start, stop, toggle };
})();
function updateMusicUI(playing) {
  const btn = document.getElementById("musicToggleBtn");
  const label = document.getElementById("musicBtnLabel");
  btn.classList.toggle("playing", playing);
  label.textContent = playing ? "Music: On" : "Music: Off";
}

/* =========================================================
   CONTINUOUS MOVING HEART SYMBOLS & STARDUST CURSOR CANVAS
   ========================================================= */
function initHeartsBackground() {
  const canvas = document.getElementById("hearts-bg-canvas");
  const ctx = canvas.getContext("2d");
  const symbols = ["♥", "❤", "♡"];
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const hearts = Array.from({ length: 42 }, () => createHeart(true));
  const trailParticles = [];

  function createHeart(randomY = false) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 30 + Math.random() * 60,
      size: 12 + Math.random() * 18,
      speedY: 0.45 + Math.random() * 0.9,
      swayAmp: 0.35 + Math.random() * 0.85,
      swayPhase: Math.random() * Math.PI * 2,
      opacity: 0.18 + Math.random() * 0.45,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
      gold: Math.random() > 0.65,
    };
  }

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  window.addEventListener("mousemove", (e) => {
    if (Math.random() > 0.45) return;
    trailParticles.push({
      x: e.clientX,
      y: e.clientY,
      vx: (Math.random() - 0.5) * 0.9,
      vy: -0.4 - Math.random() * 0.8,
      life: 1,
      size: 2 + Math.random() * 3,
    });
  });

  function render() {
    ctx.clearRect(0, 0, width, height);

    // Floating heart symbols
    for (let i = 0; i < hearts.length; i++) {
      const h = hearts[i];
      h.y -= h.speedY;
      h.swayPhase += 0.018;
      h.x += Math.sin(h.swayPhase) * h.swayAmp;

      if (h.y < -40) {
        hearts[i] = createHeart(false);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = h.opacity;
      ctx.font = `${h.size}px Georgia, serif`;
      ctx.fillStyle = h.gold ? "#e5c07b" : "#ff6b9a";
      ctx.shadowColor = h.gold
        ? "rgba(229,192,123,0.7)"
        : "rgba(255,107,154,0.7)";
      ctx.shadowBlur = 12;
      ctx.fillText(h.symbol, h.x, h.y);
      ctx.restore();
    }

    // Golden stardust cursor trail
    for (let i = trailParticles.length - 1; i >= 0; i--) {
      const p = trailParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.028;
      if (p.life <= 0) {
        trailParticles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = p.life * 0.85;
      ctx.fillStyle = "#fff0c8";
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    requestAnimationFrame(render);
  }

  render();
}

function initDriftingPetals() {
  const layer = document.getElementById("petals-layer");
  for (let i = 0; i < 18; i++) {
    const petal = document.createElement("span");
    petal.className = "rose-petal";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty("--drift-x", `${(Math.random() - 0.5) * 180}px`);
    petal.style.animationDuration = `${10 + Math.random() * 10}s`;
    petal.style.animationDelay = `${Math.random() * -16}s`;
    petal.style.transform = `scale(${0.65 + Math.random() * 0.6})`;
    layer.appendChild(petal);
  }
}

/* =========================================================
   3D TILT EFFECT FOR THE 5 CHAPTER CARDS
   ========================================================= */
function initCardTilt() {
  const cards = document.querySelectorAll(".chapter-card");
  cards.forEach((card) => {
    const glare = card.querySelector(".card-glare");
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = (y / rect.height - 0.5) * -12;
      const ry = (x / rect.width - 0.5) * 12;
      card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      if (glare) {
        glare.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,240,200,0.22), transparent 60%)`;
      }
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0)";
    });
  });
}

/* =========================================================
   CHAPTER 1: 3D CAROUSEL (CLICK CARD TO PAUSE / CLICK AGAIN TO RESUME)
   ========================================================= */
let ch1Angle = 0;
let ch1TargetAngle = null;
let ch1Paused = false;
let ch1ActiveIndex = -1;

function initChapter1() {
  const carousel = document.getElementById("ch1-carousel");
  const total = MEDIA_CONFIG.chapter1.length;
  const stepDeg = 360 / total;
  const radius = window.innerWidth < 600 ? 185 : 260;

  MEDIA_CONFIG.chapter1.forEach((item, idx) => {
    const el = document.createElement("div");
    el.className = "carousel-item";
    el.style.transform = `rotateY(${idx * stepDeg}deg) translateZ(${radius}px)`;

    const img = document.createElement("img");
    applyImage(img, item.img);
    img.alt = item.title;

    const label = document.createElement("div");
    label.className = "carousel-item-label";
    label.textContent = item.title;

    el.appendChild(img);
    el.appendChild(label);

    el.addEventListener("click", () => {
      // Clicking the already-focused card resumes spinning
      if (ch1Paused && ch1ActiveIndex === idx) {
        ch1Paused = false;
        ch1TargetAngle = null;
        ch1ActiveIndex = -1;
        updateCh1Selection(-1);
        return;
      }

      // Pause and smoothly rotate this exact card to the center front
      ch1Paused = true;
      ch1ActiveIndex = idx;
      const desiredMod = (-idx * stepDeg) % 360;
      const currentMod = ch1Angle % 360;
      let diff = desiredMod - currentMod;
      if (diff > 180) diff -= 360;
      if (diff < -180) diff += 360;
      ch1TargetAngle = ch1Angle + diff;
      updateCh1Selection(idx);
    });

    carousel.appendChild(el);
  });

  function updateCh1Selection(idx) {
    const cards = carousel.querySelectorAll(".carousel-item");
    cards.forEach((c, i) => c.classList.toggle("focused", i === idx));

    const tagEl = document.getElementById("ch1-story-tag");
    const titleEl = document.getElementById("ch1-story-title");
    const textEl = document.getElementById("ch1-story-text");
    const quoteEl = document.getElementById("ch1-story-quote");

    if (idx === -1) {
      tagEl.textContent = "Spinning Through Memories";
      titleEl.textContent = "Tap Any Card Above to Read Its Story";
      textEl.textContent =
        "Every photograph circling above holds a chapter of how effortlessly you became my favorite person in the world. Tap whichever moment catches your eye to hold it still.";
      quoteEl.textContent =
        '"Some people arrive in your life quietly, and suddenly everything makes sense."';
    } else {
      const data = MEDIA_CONFIG.chapter1[idx];
      tagEl.textContent = `${data.tag} — Tap Card Again to Resume`;
      titleEl.textContent = data.title;
      textEl.textContent = data.story;
      quoteEl.textContent = data.quote;
    }
  }

  function animateCarousel() {
    if (!ch1Paused) {
      ch1Angle -= 0.28;
    } else if (ch1TargetAngle !== null) {
      ch1Angle += (ch1TargetAngle - ch1Angle) * 0.1;
    }
    carousel.style.transform = `rotateY(${ch1Angle}deg)`;
    requestAnimationFrame(animateCarousel);
  }
  animateCarousel();
}

/* =========================================================
   CHAPTER 2: WAX-SEALED ENVELOPE & 4-PHOTO PARCHMENT JOURNAL
   ========================================================= */
function initChapter2() {
  const entriesWrap = document.getElementById("ch2-journal-entries");
  MEDIA_CONFIG.chapter2.forEach((entry) => {
    const block = document.createElement("article");
    block.className = "journal-entry";

    const photoWrap = document.createElement("div");
    photoWrap.className = "journal-photo";
    const img = document.createElement("img");
    applyImage(img, entry.img);
    img.alt = entry.title;
    photoWrap.appendChild(img);

    const textWrap = document.createElement("div");
    textWrap.className = "journal-text";
    textWrap.innerHTML = `<h3>${entry.title}</h3><p>${entry.text}</p>`;

    block.appendChild(photoWrap);
    block.appendChild(textWrap);
    entriesWrap.appendChild(block);
  });

  const envelope = document.getElementById("luxuryEnvelope");
  const envView = document.getElementById("ch2-envelope-view");
  const journalView = document.getElementById("ch2-journal-view");

  document.getElementById("waxSealBtn").addEventListener("click", () => {
    envelope.classList.add("opened");
    setTimeout(() => {
      envView.classList.add("hidden");
      journalView.classList.remove("hidden");
    }, 680);
  });

  document.getElementById("refoldLetterBtn").addEventListener("click", () => {
    journalView.classList.add("hidden");
    envView.classList.remove("hidden");
    setTimeout(() => envelope.classList.remove("opened"), 50);
  });
}

/* =========================================================
   CHAPTER 3: UPRIGHT-TEXT FLIP HEART CARDS + TOGGLE COUNT
   ========================================================= */
function initChapter3() {
  const grid = document.getElementById("ch3-hearts-grid");
  const openedOrder = []; // tracks open hearts in click order

  const countText = document.getElementById("ch3-count-text");
  const meterFill = document.getElementById("ch3-meter-fill");
  const mainImg = document.getElementById("ch3-main-img");
  const emptyState = document.getElementById("ch3-empty-state");
  const mainTitle = document.getElementById("ch3-main-title");
  const mainDesc = document.getElementById("ch3-main-desc");

  function renderShowcase(idx) {
    if (idx === undefined || idx === null) {
      mainImg.classList.add("hidden");
      emptyState.classList.remove("hidden");
      mainTitle.textContent = "Six Hidden Reasons";
      mainDesc.textContent =
        "Each heart holds a unique memory and photograph waiting to be revealed.";
      return;
    }

    const item = MEDIA_CONFIG.chapter3[idx];
    emptyState.classList.add("hidden");
    mainImg.classList.remove("hidden", "bloom-in");
    applyImage(mainImg, item.img);
    void mainImg.offsetWidth; // restart bloom animation cleanly
    mainImg.classList.add("bloom-in");
    mainTitle.textContent = item.title;
    mainDesc.textContent = item.desc;
  }

  function updateCounter() {
    const count = openedOrder.length;
    countText.textContent = `${count} / ${MEDIA_CONFIG.chapter3.length} Hearts Opened`;
    meterFill.style.width = `${(count / MEDIA_CONFIG.chapter3.length) * 100}%`;
  }

  MEDIA_CONFIG.chapter3.forEach((item, idx) => {
    const card = document.createElement("div");
    card.className = "heart-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");

    const inner = document.createElement("div");
    inner.className = "heart-inner";

    const front = document.createElement("div");
    front.className = "heart-front";
    front.innerHTML = `<span>${item.shortTitle}</span><small>Tap ♥</small>`;

    const back = document.createElement("div");
    back.className = "heart-back";
    const img = document.createElement("img");
    applyImage(img, item.img);
    img.alt = item.title;
    const lbl = document.createElement("div");
    lbl.className = "heart-back-label";
    lbl.textContent = item.shortTitle;
    back.appendChild(img);
    back.appendChild(lbl);

    inner.appendChild(front);
    inner.appendChild(back);
    card.appendChild(inner);

    const toggleHeart = () => {
      const existingPos = openedOrder.indexOf(idx);
      if (existingPos !== -1) {
        // Close this heart & remove from count
        openedOrder.splice(existingPos, 1);
        card.classList.remove("flipped");
        updateCounter();
        const fallbackIdx = openedOrder.length
          ? openedOrder[openedOrder.length - 1]
          : null;
        renderShowcase(fallbackIdx);
      } else {
        // Open this heart & increment count
        openedOrder.push(idx);
        card.classList.add("flipped");
        updateCounter();
        renderShowcase(idx);
      }
    };

    card.addEventListener("click", toggleHeart);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleHeart();
      }
    });

    grid.appendChild(card);
  });
}

/* =========================================================
   CHAPTER 4: CELESTIAL CONSTELLATION DECK (MOBILE + TABLET OPTIMIZED)
   ========================================================= */
function initChapter4() {
  const modalBackdrop = document.getElementById("modal-ch4");
  const modalCard = modalBackdrop.querySelector(".modal-card");
  const scrollWrap = document.getElementById("ch4-scroll-wrap");
  const starBar = document.getElementById("ch4-constellation-bar");
  const deck = document.getElementById("ch4-deck");

  const activeImg = document.getElementById("ch4-active-img");
  const tagEl = document.getElementById("ch4-dream-tag");
  const titleEl = document.getElementById("ch4-dream-title");
  const descEl = document.getElementById("ch4-dream-desc");
  const wishCounterEl = document.getElementById("ch4-wish-counter");

  let currentIdx = 0;
  let wishCount = 0;
  const totalDreams = MEDIA_CONFIG.chapter4.length;

  function selectDream(idx) {
    currentIdx = (idx + totalDreams) % totalDreams;
    const item = MEDIA_CONFIG.chapter4[currentIdx];

    activeImg.classList.remove("dream-fade");
    applyImage(activeImg, item.img);
    activeImg.alt = item.title;
    void activeImg.offsetWidth;
    activeImg.classList.add("dream-fade");

    tagEl.textContent = item.tag;
    titleEl.textContent = item.title;
    descEl.textContent = item.desc;

    starBar.querySelectorAll(".ch4-star-node").forEach((node, i) => {
      const isActive = i === currentIdx;
      node.classList.toggle("active", isActive);
      node.setAttribute("aria-selected", isActive ? "true" : "false");
      if (isActive && window.innerWidth <= 600) {
        node.scrollIntoView({
          behavior: "smooth",
          inline: "center",
          block: "nearest",
        });
      }
    });
  }

  // Build glowing star pills
  MEDIA_CONFIG.chapter4.forEach((item, idx) => {
    const btn = document.createElement("button");
    btn.className = "ch4-star-node";
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.innerHTML = `<span class="star-icon">✦</span><span>${item.thumb}</span>`;
    btn.addEventListener("click", () => selectDream(idx));
    starBar.appendChild(btn);
  });

  // Prev / Next Arrow Buttons
  document.getElementById("ch4PrevBtn").addEventListener("click", () => {
    selectDream(currentIdx - 1);
  });
  document.getElementById("ch4NextBtn").addEventListener("click", () => {
    selectDream(currentIdx + 1);
  });

  // Mobile & Tablet Horizontal Touch Swipe (vertical scroll block avvakunda)
  let touchStartX = 0;
  let touchStartY = 0;

  deck.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    },
    { passive: true },
  );

  deck.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) selectDream(currentIdx + 1);
        else selectDream(currentIdx - 1);
      }
    },
    { passive: true },
  );

  selectDream(0);

  // Optimized Starry Sky & Shooting Stars Canvas (Lag-Free on Mobile)
  const canvas = document.getElementById("ch4-stars-canvas");
  const ctx = canvas.getContext("2d");

  const stars = Array.from({ length: 110 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.6 + Math.random() * 1.7,
    speed: 0.00016 + Math.random() * 0.00038,
    twinkle: Math.random() * Math.PI * 2,
  }));
  const shootingStars = [];

  function syncCanvasSize() {
    const w = modalCard.clientWidth;
    const h = modalCard.clientHeight;
    if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) {
      canvas.width = w;
      canvas.height = h;
    }
  }

  function spawnShootingStar(startX, startY) {
    syncCanvasSize();
    const w = canvas.width || 600;
    const h = canvas.height || 500;
    shootingStars.push({
      x: startX ?? Math.random() * w * 0.65,
      y: startY ?? Math.random() * h * 0.35,
      vx: 6.5 + Math.random() * 3.5,
      vy: 3.0 + Math.random() * 2.2,
      life: 1,
    });
  }

  // Tap sky to launch a shooting star
  scrollWrap.addEventListener("click", (e) => {
    if (e.target.closest("button")) return;
    const rect = canvas.getBoundingClientRect();
    spawnShootingStar(e.clientX - rect.left, e.clientY - rect.top);
  });

  // "Make a Wish" button launches a golden shower of 3 shooting stars
  document.getElementById("ch4WishBtn").addEventListener("click", () => {
    wishCount += 1;
    wishCounterEl.textContent = `✨ Wishes Made: ${wishCount}`;
    for (let i = 0; i < 3; i++) {
      setTimeout(() => spawnShootingStar(), i * 180);
    }
  });

  window.addEventListener("resize", syncCanvasSize);

  setInterval(() => {
    if (modalBackdrop.classList.contains("open")) {
      spawnShootingStar();
    }
  }, 2800);

  function renderStars() {
    if (modalBackdrop.classList.contains("open")) {
      syncCanvasSize();
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        s.x += s.speed;
        s.y -= s.speed * 0.25;
        if (s.x > 1) s.x = 0;
        if (s.y < 0) s.y = 1;
        s.twinkle += 0.04;
        const alpha = 0.35 + 0.65 * Math.abs(Math.sin(s.twinkle));

        ctx.fillStyle = `rgba(255, 244, 214, ${alpha})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const sh = shootingStars[i];
        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.life -= 0.025;
        if (sh.life <= 0) {
          shootingStars.splice(i, 1);
          continue;
        }
        const grad = ctx.createLinearGradient(
          sh.x,
          sh.y,
          sh.x - sh.vx * 9,
          sh.y - sh.vy * 9,
        );
        grad.addColorStop(0, `rgba(255, 248, 220, ${sh.life})`);
        grad.addColorStop(1, "rgba(255, 248, 220, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(sh.x - sh.vx * 9, sh.y - sh.vy * 9);
        ctx.stroke();
      }
    }
    requestAnimationFrame(renderStars);
  }
  renderStars();
}
/* =========================================================
   CHAPTER 5: RING CEREMONY VIDEO + 60FPS CANVAS FALLBACK + 3D RING + VOWS
   ========================================================= */
function initChapter5() {
  // Tabs
  const tabs = document.querySelectorAll(".ch5-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      document
        .querySelectorAll(".ch5-panel")
        .forEach((p) => p.classList.remove("active"));
      document
        .getElementById(`ch5-tab-${tab.dataset.tab}`)
        .classList.add("active");
    });
  });

  // HTML5 Video Setup + Graceful Fallback to 60fps Interlocking Gold Rings Canvas
  const videoEl = document.getElementById("ring-ceremony-video");
  const videoSrc = document.getElementById("ring-video-source");
  const playPauseBtn = document.getElementById("ch5PlayPauseBtn");
  const captionEl = document.getElementById("ch5-cinema-caption");

  let videoLoaded = false;
  let cinemaPaused = false;

  if (MEDIA_CONFIG.chapter5Video) {
    videoSrc.src = MEDIA_CONFIG.chapter5Video;
    videoEl.load();
  }

  videoEl.addEventListener("loadeddata", () => {
    videoLoaded = true;
    videoEl.classList.add("video-ready");
  });

  videoEl.addEventListener("error", () => {
    videoLoaded = false;
    videoEl.classList.remove("video-ready");
  });

  playPauseBtn.addEventListener("click", () => {
    cinemaPaused = !cinemaPaused;
    playPauseBtn.textContent = cinemaPaused ? "Play" : "Pause";
    if (videoLoaded) {
      if (cinemaPaused) videoEl.pause();
      else videoEl.play().catch(() => {});
    }
  });

  // 60fps Interlocking Champagne-Gold Rings Cinema Canvas
  const canvas = document.getElementById("ch5-ceremony-canvas");
  const ctx = canvas.getContext("2d");
  const captions = [
    "Two lives drawing closer with quiet certainty...",
    "A circle of champagne gold with no beginning and no end...",
    "Two promises interlocking into one forever...",
    "From this moment on, my hand belongs in yours.",
  ];
  const bokeh = Array.from({ length: 28 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 10 + Math.random() * 28,
    speed: 0.0005 + Math.random() * 0.001,
    alpha: 0.05 + Math.random() * 0.12,
  }));

  let t = 0;

  function drawRing(cx, cy, radius, tilt, strokeColor) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt);
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 10;
    ctx.shadowColor = "rgba(255, 232, 168, 0.75)";
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.ellipse(0, 0, radius, radius * 0.86, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(255, 252, 235, 0.8)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, radius - 2, radius * 0.86 - 2, 0, -0.6, 1.3);
    ctx.stroke();
    ctx.restore();
  }

  function animateCeremonyCanvas() {
    const w = (canvas.width = canvas.parentElement.clientWidth || 800);
    const h = (canvas.height = canvas.parentElement.clientHeight || 450);

    if (!cinemaPaused) t += 0.008;

    // Warm Midnight Rose Velvet cinema backdrop
    const bg = ctx.createRadialGradient(
      w * 0.5,
      h * 0.45,
      20,
      w * 0.5,
      h * 0.5,
      w * 0.7,
    );
    bg.addColorStop(0, "#47112b");
    bg.addColorStop(0.55, "#210714");
    bg.addColorStop(1, "#0d0308");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Floating warm golden bokeh lights
    for (const b of bokeh) {
      if (!cinemaPaused) b.y -= b.speed;
      if (b.y < -0.1) b.y = 1.1;
      ctx.fillStyle = `rgba(229, 192, 123, ${b.alpha})`;
      ctx.beginPath();
      ctx.arc(b.x * w, b.y * h, b.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Smooth 0..1..0 cycle bringing the two rings together to interlock
    const cycle = (Math.sin(t) + 1) / 2;
    const captionIdx = Math.floor((t * 0.35) % captions.length);
    captionEl.textContent = captions[captionIdx];

    const ringR = Math.min(w, h) * 0.16;
    const maxOffset = ringR * 1.45;
    const minOffset = ringR * 0.48;
    const offset = maxOffset - (maxOffset - minOffset) * cycle;

    const cy = h * 0.46;
    const goldGrad = ctx.createLinearGradient(
      w * 0.3,
      cy - ringR,
      w * 0.7,
      cy + ringR,
    );
    goldGrad.addColorStop(0, "#fff4d2");
    goldGrad.addColorStop(0.5, "#e5c07b");
    goldGrad.addColorStop(1, "#b88435");

    drawRing(w * 0.5 - offset, cy, ringR, -0.22, goldGrad);
    drawRing(w * 0.5 + offset, cy, ringR, 0.22, goldGrad);

    // Diamond star glint at center when rings interlock
    if (cycle > 0.72) {
      const glintAlpha = (cycle - 0.72) / 0.28;
      ctx.save();
      ctx.translate(w * 0.5, cy - ringR * 0.78);
      ctx.strokeStyle = `rgba(255, 250, 232, ${glintAlpha})`;
      ctx.lineWidth = 2.4;
      const len = 18 + glintAlpha * 18;
      ctx.beginPath();
      ctx.moveTo(-len, 0);
      ctx.lineTo(len, 0);
      ctx.moveTo(0, -len);
      ctx.lineTo(0, len);
      ctx.stroke();
      ctx.restore();
    }

    requestAnimationFrame(animateCeremonyCanvas);
  }
  animateCeremonyCanvas();

  // Interactive 3D Velvet Ring Box Toggle
  const stage = document.querySelector(".ringbox-stage");
  const box = document.getElementById("velvetRingBox");
  const toggleBtn = document.getElementById("toggleRingBoxBtn");

  function toggleRingBox() {
    const isOpen = stage.classList.toggle("open");
    toggleBtn.textContent = isOpen ? "Close Ring Box" : "Open Velvet Ring Box";
  }

  box.addEventListener("click", toggleRingBox);
  toggleBtn.addEventListener("click", toggleRingBox);

  // Sealable Eternal Vows
  const vowsGrid = document.getElementById("ch5-vows-grid");
  ETERNAL_VOWS.forEach((vow) => {
    const card = document.createElement("div");
    card.className = "vow-card";
    card.innerHTML = `
      <h4>${vow.title}</h4>
      <p>${vow.text}</p>
      <span class="vow-status">Tap to Seal Vow</span>
    `;
    card.addEventListener("click", () => {
      const sealed = card.classList.toggle("sealed");
      card.querySelector(".vow-status").textContent = sealed
        ? "♥ Sealed in Gold"
        : "Tap to Seal Vow";
    });
    vowsGrid.appendChild(card);
  });
}

/* =========================================================
   FULL-SCREEN CELEBRATION FIREWORKS (YES MODAL)
   ========================================================= */
const Fireworks = (() => {
  const canvas = document.getElementById("fireworks-canvas");
  const ctx = canvas.getContext("2d");
  const particles = [];
  let running = false;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  function burst(x, y) {
    const colors = ["#fff0c8", "#e5c07b", "#ff6b9a", "#ff9ebb", "#ffffff"];
    for (let i = 0; i < 42; i++) {
      const angle = (Math.PI * 2 * i) / 42 + Math.random() * 0.2;
      const speed = 2.2 + Math.random() * 4.5;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 2.2 + Math.random() * 2.4,
      });
    }
  }

  function launchShow() {
    for (let i = 0; i < 6; i++) {
      setTimeout(() => {
        burst(
          window.innerWidth * (0.18 + Math.random() * 0.64),
          window.innerHeight * (0.15 + Math.random() * 0.4),
        );
      }, i * 320);
    }
    if (!running) {
      running = true;
      loop();
    }
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.055; // gentle gravity
      p.life -= 0.016;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (particles.length > 0) {
      requestAnimationFrame(loop);
    } else {
      running = false;
    }
  }

  return { launchShow };
})();

// ✅ PASTE THIS UPDATED CODE
function hideModalsUI() {
  document.querySelectorAll(".modal-backdrop.open").forEach((m) => {
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
  });
}

function openModal(id) {
  const alreadyOpen = Boolean(document.querySelector(".modal-backdrop.open"));
  hideModalsUI();

  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");

  // Add a history state so the mobile/tablet Back button closes the card instead of leaving the site
  if (!alreadyOpen) {
    try {
      history.pushState({ modalOpen: true }, "");
    } catch (e) {}
  }
}

function closeAllModals() {
  hideModalsUI();

  // Remove the extra history entry when closed using the ✕ button, backdrop tap, or Escape key
  if (history.state && history.state.modalOpen) {
    history.back();
  }
}

// Listen for mobile/tablet Back button press
window.addEventListener("popstate", () => {
  hideModalsUI();
});
document.addEventListener("DOMContentLoaded", () => {
  // Populate Hero, Chapter Covers, Yes & Not Yet Images
  applyImage(document.getElementById("hero-portrait"), MEDIA_CONFIG.hero);
  MEDIA_CONFIG.covers.forEach((url, i) => {
    applyImage(document.getElementById(`cover-${i + 1}`), url);
  });
  applyImage(document.getElementById("yes-modal-img"), MEDIA_CONFIG.yesModal);
  applyImage(
    document.getElementById("notyet-modal-img"),
    MEDIA_CONFIG.notYetModal,
  );

  // Curtain Opening -> Unlocks Smooth Scrolling + Starts Romantic Music
  const curtain = document.getElementById("curtain-overlay");
  document.getElementById("openHeartBtn").addEventListener("click", () => {
    curtain.classList.add("opening");
    RomanticAudio.start();
    setTimeout(() => {
      document.documentElement.classList.remove("curtain-locked");
      document.body.classList.remove("curtain-locked");
      curtain.classList.add("hidden");
    }, 1150);
  });

  // Music Toggle
  document.getElementById("musicToggleBtn").addEventListener("click", () => {
    RomanticAudio.toggle();
  });

  // Chapter Cards -> Open Respective Modals
  document.querySelectorAll(".chapter-card").forEach((card) => {
    const trigger = () => openModal(card.dataset.modal);
    card.addEventListener("click", trigger);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        trigger();
      }
    });
  });

  // Close Buttons, Backdrop Click & Escape Key
  document.querySelectorAll(".modal-close").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });
  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });

  // Strictly Fixed Proposal Buttons
  document.getElementById("yesBtn").addEventListener("click", () => {
    openModal("modal-yes");
    Fireworks.launchShow();
  });

  document.getElementById("notYetBtn").addEventListener("click", () => {
    openModal("modal-notyet");
  });

  document
    .getElementById("replayFireworksBtn")
    .addEventListener("click", () => {
      Fireworks.launchShow();
    });

  document.getElementById("switchToYesBtn").addEventListener("click", () => {
    openModal("modal-yes");
    Fireworks.launchShow();
  });

  document
    .getElementById("closePatienceBtn")
    .addEventListener("click", closeAllModals);

  // Boot Animations & Chapters
  initHeartsBackground();
  initDriftingPetals();
  initCardTilt();
  initChapter1();
  initChapter2();
  initChapter3();
  initChapter4();
  initChapter5();
});
