(() => {
  "use strict";

  /* =========================================================
     CONSTANTS & ROMANTIC COPY
     ========================================================= */
  const IMG_W = 681;
  const IMG_H = 1024;
  const PHOTO_SRC = "assets/photo.jpg";

  const WHISPERS = [
    "Every piece brings you closer into focus...",
    "That gentle warmth in your eyes...",
    "The quiet grace you carry effortlessly...",
    "Even the smallest detail feels like magic...",
    "My favorite sight in the whole world...",
    "Almost there—my heart is already racing...",
    "One step closer to what I want to ask you...",
    "Every memory with you fits right into place...",
    "You complete the whole picture of my heart."
  ];

  const SHY_LINES = [
    "Wait—did your finger slip? 👀",
    "Error 404: 'No' option not found 😂",
    "Stop chasing me, click the shiny one 🥺👉👈",
    "Fine... YES, ALWAYS! 💖"
  ];

  const JIGSAW_REACTIONS = [
    "Cutie alert! 🥺",
    "10/10 Grace ✨",
    "Heart skipped a beat 💓",
    "Too pretty!! 😍",
    "Zero flaws detected 💖",
    "My favorite person 🏆"
  ];

  const CUBE_REACTIONS = [
    "Wave unlocked! 🌊",
    "That smile though 😭✨",
    "Cuteness overload 🚨",
    "Sunlight is jealous ☀️",
    "Pure magic 💖"
  ];

  /* =========================================================
     DOM REFERENCES
     ========================================================= */
  const apologyStage = document.getElementById("apologyStage");
  const introStage = document.getElementById("introStage");
  const puzzleStage = document.getElementById("puzzleStage");
  const cubeStage = document.getElementById("cubeStage");
  const confessionStage = document.getElementById("confessionStage");

  const apologyCard = document.getElementById("apologyCard");
  const compass3D = document.getElementById("compass3D");
  const compassNeedle = document.getElementById("compassNeedle");
  const promiseCards = Array.from(document.querySelectorAll(".promise-card"));
  const weatherBadge = document.getElementById("weatherBadge");
  const peacePercent = document.getElementById("peacePercent");
  const peaceFill = document.getElementById("peaceFill");
  const commitChips = Array.from(document.querySelectorAll(".commit-chip"));
  const customExpectationForm = document.getElementById("customExpectationForm");
  const customExpectationInput = document.getElementById("customExpectationInput");
  const lockedPromisesList = document.getElementById("lockedPromisesList");
  const treatyStatus = document.getElementById("treatyStatus");
  const forgiveBtn = document.getElementById("forgiveBtn");
  const madBtn = document.getElementById("madBtn");

  const finalNoteForm = document.getElementById("finalNoteForm");
  const finalNoteInput = document.getElementById("finalNoteInput");
  const finalNoteStatus = document.getElementById("finalNoteStatus");

  const tierTabs = Array.from(document.querySelectorAll(".tier-tab"));
  const tierConvinceText = document.getElementById("tierConvinceText");
  const tierPunishText = document.getElementById("tierPunishText");
  const punishmentForm = document.getElementById("punishmentForm");
  const customPunishmentInput = document.getElementById("customPunishmentInput");
  const lockedPunishmentsList = document.getElementById("lockedPunishmentsList");

  const balloonLayer = document.getElementById("balloonLayer");
  const mountainFar = document.querySelector(".mountain-layer--far");
  const mountainMid = document.querySelector(".mountain-layer--mid");
  const mountainNear = document.querySelector(".mountain-layer--near");

  const reactionLayer = document.getElementById("reactionLayer");
  const transitionVeil = document.getElementById("transitionVeil");
  const veilEyebrow = document.getElementById("veilEyebrow");
  const veilTitle = document.getElementById("veilTitle");

  const envelopeCard = document.getElementById("envelopeCard");
  const portraitShowcase = document.getElementById("portraitShowcase");

  const chapterNav = document.getElementById("chapterNav");
  const chapterPills = Array.from(document.querySelectorAll(".chapter-pill"));

  const startBtn = document.getElementById("startBtn");
  const puzzleBoard = document.getElementById("puzzleBoard");
  const slotsLayer = document.getElementById("slotsLayer");
  const placedLayer = document.getElementById("placedLayer");
  const piecesTray = document.getElementById("piecesTray");

  const progressFill = document.getElementById("progressFill");
  const progressText = document.getElementById("progressText");
  const whisperQuote = document.getElementById("whisperQuote");

  const peekBtn = document.getElementById("peekBtn");
  const gridToggleBtn = document.getElementById("gridToggleBtn");
  const autoSolveBtn = document.getElementById("autoSolveBtn");

  const cubeGrid = document.getElementById("cubeGrid");
  const cubeProgressFill = document.getElementById("cubeProgressFill");
  const cubeProgressText = document.getElementById("cubeProgressText");
  const cubeWhisper = document.getElementById("cubeWhisper");
  const reshuffleCubesBtn = document.getElementById("reshuffleCubesBtn");
  const autoCubeWaveBtn = document.getElementById("autoCubeWaveBtn");
  const toConfessionBtn = document.getElementById("toConfessionBtn");

  const primaryPortraitImg = document.getElementById("primaryPortraitImg");
  const secondaryPortraitImg = document.getElementById("secondaryPortraitImg");
  const secondaryCardBtn = document.getElementById("secondaryCardBtn");

  const secretChips = Array.from(document.querySelectorAll(".secret-chip"));
  const secretRevealBox = document.getElementById("secretRevealBox");
  const proposalActions = document.getElementById("proposalActions");
  const yesBtn = document.getElementById("yesBtn");
  const shyBtn = document.getElementById("shyBtn");
  const keepsakeBanner = document.getElementById("keepsakeBanner");
  const keepsakeDate = document.getElementById("keepsakeDate");
  const loveBurstBtn = document.getElementById("loveBurstBtn");
  const hugCounter = document.getElementById("hugCounter");
  const replayBtn = document.getElementById("replayBtn");

  const audioToggle = document.getElementById("audioToggle");
  const ambientCanvas = document.getElementById("ambientCanvas");
  const celebrationCanvas = document.getElementById("celebrationCanvas");

  /* =========================================================
     STATE
     ========================================================= */
  let gridSize = 3;
  let pieces = [];
  let placedCount = 0;
  let selectedPieceId = null;
  let isAutoSolving = false;
  let shyClicks = 0;
  let hugCount = 0;
  let isTransitioning = false;

  /* =========================================================
     PERSISTENT Q&A RESPONSE LOGGER (ZERO LOST SUBMISSIONS)
     ========================================================= */
  const ResponseVault = (() => {
    const STORAGE_KEY = "dpka_qa_responses_v1";
    const PENDING_KEY = "dpka_qa_pending_v1";
    const cfg = window.APP_CONFIG || {};
    const CLOUD_ENDPOINT = (cfg.CLOUD_ENDPOINT || "").trim();
    const SESSION_ID = `S-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

    function readList(key) {
      try {
        const raw = localStorage.getItem(key);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    }

    function writeList(key, list) {
      try {
        localStorage.setItem(key, JSON.stringify(list));
      } catch {
        // Ignore storage quota errors gracefully
      }
    }

    async function postRecord(record) {
      const promises = [];

      // 1. Local Python server (server.py -> responses.txt) when not on file://
      if (location.protocol !== "file:") {
        promises.push(
          fetch("/api/responses", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(record)
          }).then((res) => res.ok)
        );
      }

      // 2. Cloud Google Apps Script endpoint (works on GitHub Pages)
      if (CLOUD_ENDPOINT) {
        promises.push(
          fetch(CLOUD_ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(record)
          }).then((res) => res.ok)
        );
      }

      if (!promises.length) return false;
      const results = await Promise.allSettled(promises);
      return results.some((r) => r.status === "fulfilled" && r.value === true);
    }

    async function flushPending() {
      const pending = readList(PENDING_KEY);
      if (!pending.length) return;
      const remaining = [];
      for (const rec of pending) {
        const ok = await postRecord(rec);
        if (!ok) remaining.push(rec);
      }
      writeList(PENDING_KEY, remaining);
    }

    function record(stage, question, answer) {
      const entry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        timestamp: new Date().toISOString(),
        sessionId: SESSION_ID,
        stage,
        question,
        answer
      };

      const all = readList(STORAGE_KEY);
      all.push(entry);
      writeList(STORAGE_KEY, all);

      const pending = readList(PENDING_KEY);
      pending.push(entry);
      writeList(PENDING_KEY, pending);

      flushPending();
      return entry;
    }

    return { record, flushPending };
  })();

  /* =========================================================
     CUTE REACTION POPUPS & 3D TILT PARALLAX HELPERS
     ========================================================= */
  function spawnReaction(text, x, y) {
    if (!reactionLayer) return;
    const pill = document.createElement("div");
    pill.className = "reaction-pill";
    pill.textContent = text;
    pill.style.left = `${Math.max(70, Math.min(window.innerWidth - 70, x))}px`;
    pill.style.top = `${Math.max(60, Math.min(window.innerHeight - 60, y))}px`;
    reactionLayer.appendChild(pill);
    setTimeout(() => pill.remove(), 1550);
  }

  function attachTiltParallax(el, maxDeg = 8) {
    if (!el) return;
    el.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(1000px) rotateX(${(-ny * maxDeg).toFixed(2)}deg) rotateY(${(nx * maxDeg).toFixed(2)}deg)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  }

  /* =========================================================
     WEB AUDIO ROMANTIC MUSIC-BOX SYNTH (NO EXTERNAL FILES)
     ========================================================= */
  const MusicBox = (() => {
    let ctx = null;
    let isPlaying = false;
    let loopTimer = null;
    let stepIndex = 0;

    // Gentle romantic arpeggio in D major / B minor (Hz)
    const melody = [
      587.33, 739.99, 880.0, 1174.66, 880.0, 739.99,
      493.88, 739.99, 987.77, 1174.66, 987.77, 739.99,
      392.0, 587.33, 783.99, 987.77, 783.99, 587.33,
      440.0, 659.25, 880.0, 1108.73, 880.0, 659.25
    ];

    function ensureContext() {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        ctx = new AudioCtx();
      }
      if (ctx.state === "suspended") {
        ctx.resume();
      }
      return ctx;
    }

    function playNote(freq, duration = 1.4, volume = 0.045) {
      const ac = ensureContext();
      if (!ac) return;
      const now = ac.currentTime;

      const osc = ac.createOscillator();
      const subOsc = ac.createOscillator();
      const gain = ac.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      subOsc.type = "triangle";
      subOsc.frequency.setValueAtTime(freq * 2, now);

      const subGain = ac.createGain();
      subGain.gain.setValueAtTime(0.15, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      subOsc.connect(subGain);
      subGain.connect(gain);
      gain.connect(ac.destination);

      osc.start(now);
      subOsc.start(now);
      osc.stop(now + duration + 0.05);
      subOsc.stop(now + duration + 0.05);
    }

    function playChime() {
      if (!isPlaying) return;
      playNote(1174.66, 0.9, 0.055);
      setTimeout(() => playNote(1479.98, 1.1, 0.045), 90);
    }

    function playFanfare() {
      if (!isPlaying) return;
      const chord = [587.33, 739.99, 880.0, 1174.66, 1479.98];
      chord.forEach((f, i) => {
        setTimeout(() => playNote(f, 2.2, 0.05), i * 110);
      });
    }

    function start() {
      if (isPlaying) return;
      ensureContext();
      isPlaying = true;
      updateUI();
      tick();
      loopTimer = setInterval(tick, 620);
    }

    function tick() {
      if (!isPlaying) return;
      playNote(melody[stepIndex % melody.length], 1.5, 0.038);
      stepIndex += 1;
    }

    function stop() {
      isPlaying = false;
      clearInterval(loopTimer);
      loopTimer = null;
      updateUI();
    }

    function toggle() {
      if (isPlaying) stop();
      else start();
    }

    function updateUI() {
      const label = audioToggle.querySelector(".audio-label");
      audioToggle.classList.toggle("is-playing", isPlaying);
      label.textContent = isPlaying ? "Melody: On" : "Melody: Off";
    }

    return { start, stop, toggle, playChime, playFanfare };
  })();

  audioToggle.addEventListener("click", () => MusicBox.toggle());

  /* =========================================================
     CANVAS 1: TWINKLING STARS, ROMANTIC BOKEH & ROSE PETALS
     ========================================================= */
  const AmbientFX = (() => {
    const ctx = ambientCanvas.getContext("2d");
    let w = 0;
    let h = 0;
    const particles = [];
    const stars = [];
    const COUNT = 64;
    const STAR_COUNT = 75;

    function resize() {
      w = ambientCanvas.width = window.innerWidth;
      h = ambientCanvas.height = window.innerHeight;
      stars.length = 0;
      for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * (h * 0.78),
          r: 0.6 + Math.random() * 1.4,
          phase: Math.random() * Math.PI * 2,
          speed: 0.015 + Math.random() * 0.03
        });
      }
    }

    function makeParticle(randomY = false) {
      const roll = Math.random();
      const kind = roll < 0.25 ? "petal" : roll < 0.36 ? "bokeh" : "dust";
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : h + 25,
        r:
          kind === "bokeh"
            ? 14 + Math.random() * 20
            : kind === "petal"
              ? 4.2 + Math.random() * 4.2
              : 1.3 + Math.random() * 2.2,
        vy: kind === "bokeh" ? -(0.12 + Math.random() * 0.25) : -(0.24 + Math.random() * 0.52),
        vx: (Math.random() - 0.5) * 0.36,
        phase: Math.random() * Math.PI * 2,
        alpha: kind === "bokeh" ? 0.05 + Math.random() * 0.07 : 0.24 + Math.random() * 0.55,
        kind,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.02
      };
    }

    function init() {
      resize();
      particles.length = 0;
      for (let i = 0; i < COUNT; i++) {
        particles.push(makeParticle(true));
      }
      window.addEventListener("resize", resize);
      requestAnimationFrame(loop);
    }

    function loop() {
      ctx.clearRect(0, 0, w, h);

      // Twinkling romantic starfield
      for (let i = 0; i < stars.length; i++) {
        const st = stars[i];
        st.phase += st.speed;
        const a = 0.2 + 0.55 * (0.5 + 0.5 * Math.sin(st.phase));
        ctx.fillStyle = `rgba(255, 246, 222, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += 0.018;
        p.x += p.vx + Math.sin(p.phase) * 0.28;
        p.y += p.vy;
        p.rot += p.vRot;

        if (p.y < -40 || p.x < -40 || p.x > w + 40) {
          particles[i] = makeParticle(false);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        if (p.kind === "petal") {
          ctx.fillStyle = `rgba(224, 62, 107, ${p.alpha * 0.68})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.15, p.r * 0.6, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === "bokeh") {
          const grad = ctx.createRadialGradient(0, 0, 1, 0, 0, p.r);
          grad.addColorStop(0, `rgba(243, 215, 150, ${p.alpha})`);
          grad.addColorStop(1, "rgba(224, 62, 107, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(243, 215, 150, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      requestAnimationFrame(loop);
    }

    return { init };
  })();

  /* =========================================================
     CANVAS 2: SPARKLE BURSTS, FIREWORKS & HEART SHOWER
     ========================================================= */
  const CelebrationFX = (() => {
    const ctx = celebrationCanvas.getContext("2d");
    let w = 0;
    let h = 0;
    const sparks = [];
    let running = false;
    let continuousTimer = null;

    function resize() {
      w = celebrationCanvas.width = window.innerWidth;
      h = celebrationCanvas.height = window.innerHeight;
    }

    function ensureRunning() {
      if (running) return;
      running = true;
      requestAnimationFrame(loop);
    }

    function burst(x, y, count = 26, includeHearts = false) {
      const colors = ["#fff4d4", "#f3d796", "#e03e6b", "#ff8fab", "#d9aa52"];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.35;
        const speed = 1.6 + Math.random() * 5.2;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          life: 1,
          decay: 0.012 + Math.random() * 0.016,
          size: 2.2 + Math.random() * 3.4,
          color: colors[Math.floor(Math.random() * colors.length)],
          heart: includeHearts && Math.random() < 0.38
        });
      }
      ensureRunning();
    }

    function trailDot(x, y) {
      const colors = ["#fff4d4", "#f3d796", "#ff8fab"];
      sparks.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 0.8,
        vy: -0.4 - Math.random() * 0.7,
        life: 0.85,
        decay: 0.035,
        size: 1.8 + Math.random() * 1.8,
        color: colors[Math.floor(Math.random() * colors.length)],
        heart: Math.random() < 0.25
      });
      ensureRunning();
    }

    function drawHeart(x, y, s, color, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s / 10, s / 10);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, 3);
      ctx.bezierCurveTo(0, -1, -6, -1, -6, 3);
      ctx.bezierCurveTo(-6, 7, 0, 10, 0, 12);
      ctx.bezierCurveTo(0, 10, 6, 7, 6, 3);
      ctx.bezierCurveTo(6, -1, 0, -1, 0, 3);
      ctx.fill();
      ctx.restore();
    }

    function loop() {
      ctx.clearRect(0, 0, w, h);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.085;
        s.vx *= 0.985;
        s.life -= s.decay;

        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        if (s.heart) {
          drawHeart(s.x, s.y, s.size * 2.2, s.color, s.life);
        } else {
          ctx.save();
          ctx.globalAlpha = s.life;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      if (sparks.length > 0) {
        requestAnimationFrame(loop);
      } else {
        running = false;
      }
    }

    function launchGrandFireworks(durationMs = 5000) {
      clearInterval(continuousTimer);
      const fireOne = () => {
        const rx = w * (0.18 + Math.random() * 0.64);
        const ry = h * (0.16 + Math.random() * 0.44);
        burst(rx, ry, 42, true);
      };
      fireOne();
      continuousTimer = setInterval(fireOne, 480);
      setTimeout(() => {
        clearInterval(continuousTimer);
        continuousTimer = null;
      }, durationMs);
    }

    function init() {
      resize();
      window.addEventListener("resize", resize);
      let lastTrail = 0;
      window.addEventListener("pointermove", (e) => {
        const now = performance.now();
        if (now - lastTrail > 36) {
          lastTrail = now;
          trailDot(e.clientX, e.clientY);
        }
      });
    }

    return { init, burst, trailDot, launchGrandFireworks };
  })();

  /* =========================================================
     JIGSAW PATH GEOMETRY (EXACT SYMMETRIC BÉZIER INTERLOCK)
     ========================================================= */
  function buildEdgeSegment(x0, y0, x1, y1, tabSign, tabDepth) {
    if (tabSign === 0) {
      return `L ${x1.toFixed(2)} ${y1.toFixed(2)}`;
    }
    const dx = x1 - x0;
    const dy = y1 - y0;
    const len = Math.hypot(dx, dy);
    const ux = dx / len;
    const uy = dy / len;
    // Left-hand outward normal in SVG y-down coords
    const nx = uy;
    const ny = -ux;
    const d = tabSign * tabDepth;

    const pt = (t, n) => {
      const px = x0 + dx * t + nx * n;
      const py = y0 + dy * t + ny * n;
      return `${px.toFixed(2)} ${py.toFixed(2)}`;
    };

    return [
      `L ${pt(0.35, 0)}`,
      `C ${pt(0.42, 0)}, ${pt(0.36, 0.32 * d)}, ${pt(0.36, 0.58 * d)}`,
      `C ${pt(0.36, 0.88 * d)}, ${pt(0.42, 1.0 * d)}, ${pt(0.5, 1.0 * d)}`,
      `C ${pt(0.58, 1.0 * d)}, ${pt(0.64, 0.88 * d)}, ${pt(0.64, 0.58 * d)}`,
      `C ${pt(0.64, 0.32 * d)}, ${pt(0.58, 0)}, ${pt(0.65, 0)}`,
      `L ${x1.toFixed(2)} ${y1.toFixed(2)}`
    ].join(" ");
  }

  function buildPiecePath(pad, cw, ch, edges, tabDepth) {
    const x0 = pad;
    const y0 = pad;
    const x1 = pad + cw;
    const y1 = pad + ch;

    return [
      `M ${x0.toFixed(2)} ${y0.toFixed(2)}`,
      buildEdgeSegment(x0, y0, x1, y0, edges.top, tabDepth),
      buildEdgeSegment(x1, y0, x1, y1, edges.right, tabDepth),
      buildEdgeSegment(x1, y1, x0, y1, edges.bottom, tabDepth),
      buildEdgeSegment(x0, y1, x0, y0, edges.left, tabDepth),
      "Z"
    ].join(" ");
  }

  /* =========================================================
     PUZZLE GENERATION & RENDERING
     ========================================================= */
  function createPuzzle(size) {
    gridSize = size;
    placedCount = 0;
    selectedPieceId = null;
    isAutoSolving = false;
    pieces = [];

    slotsLayer.innerHTML = "";
    placedLayer.innerHTML = "";
    piecesTray.innerHTML = "";
    piecesTray.classList.toggle("is-4x4", size === 4);
    puzzleBoard.classList.remove("is-solved");

    const cw = IMG_W / size;
    const ch = IMG_H / size;
    const tabDepth = Math.min(cw, ch) * 0.23;
    const pad = tabDepth * 1.35;
    const vw = cw + pad * 2;
    const vh = ch + pad * 2;

    // Generate deterministic interlocking tab signs
    const hEdges = Array.from({ length: size + 1 }, (_, r) =>
      Array.from({ length: size }, (_, c) =>
        r === 0 || r === size ? 0 : (r + c) % 2 === 0 ? 1 : -1
      )
    );
    const vEdges = Array.from({ length: size }, (_, r) =>
      Array.from({ length: size + 1 }, (_, c) =>
        c === 0 || c === size ? 0 : (r + c) % 2 === 0 ? -1 : 1
      )
    );

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const id = `piece-${size}-${r}-${c}`;
        const edges = {
          top: -hEdges[r][c],
          right: vEdges[r][c + 1],
          bottom: hEdges[r + 1][c],
          left: -vEdges[r][c]
        };

        const pathD = buildPiecePath(pad, cw, ch, edges, tabDepth);

        const posStyle = {
          left: `${((c * cw - pad) / IMG_W) * 100}%`,
          top: `${((r * ch - pad) / IMG_H) * 100}%`,
          width: `${(vw / IMG_W) * 100}%`,
          height: `${(vh / IMG_H) * 100}%`
        };

        // 1. Target slot on the board
        const slotEl = document.createElement("div");
        slotEl.className = "slot-target";
        slotEl.dataset.pieceId = id;
        Object.assign(slotEl.style, posStyle);
        slotEl.innerHTML = `
          <svg viewBox="0 0 ${vw.toFixed(2)} ${vh.toFixed(2)}">
            <path class="slot-outline" d="${pathD}" />
          </svg>
        `;
        slotEl.addEventListener("click", () => handleSlotClick(id));
        slotsLayer.appendChild(slotEl);

        // 2. Tray draggable piece
        const pieceEl = document.createElement("div");
        pieceEl.className = "puzzle-piece tray-slot-piece";
        pieceEl.dataset.pieceId = id;
        const tilt = (Math.random() * 14 - 7).toFixed(1);
        const floatDelay = (Math.random() * 2.5).toFixed(2);
        pieceEl.style.setProperty("--tilt", `${tilt}deg`);
        pieceEl.style.setProperty("--float-delay", `-${floatDelay}s`);
        pieceEl.style.aspectRatio = `${vw} / ${vh}`;

        const clipId = `clip-${id}`;
        pieceEl.innerHTML = `
          <svg viewBox="0 0 ${vw.toFixed(2)} ${vh.toFixed(2)}">
            <defs>
              <clipPath id="${clipId}">
                <path d="${pathD}" />
              </clipPath>
            </defs>
            <g clip-path="url(#${clipId})">
              <image
                href="${PHOTO_SRC}"
                x="${(pad - c * cw).toFixed(2)}"
                y="${(pad - r * ch).toFixed(2)}"
                width="${IMG_W}"
                height="${IMG_H}"
                preserveAspectRatio="none"
              />
            </g>
            <path
              class="piece-outline"
              d="${pathD}"
              fill="none"
              stroke="rgba(243, 215, 150, 0.72)"
              stroke-width="2.6"
              stroke-linejoin="round"
            />
          </svg>
        `;

        const pieceData = {
          id,
          r,
          c,
          vw,
          vh,
          imgX: (pad - c * cw).toFixed(2),
          imgY: (pad - r * ch).toFixed(2),
          pathD,
          posStyle,
          placed: false,
          slotEl,
          trayEl: pieceEl
        };

        attachPieceInteractions(pieceData);
        pieces.push(pieceData);
      }
    }

    // Shuffle pieces into tray
    const shuffled = [...pieces].sort(() => Math.random() - 0.5);
    shuffled.forEach((p) => piecesTray.appendChild(p.trayEl));

    updateProgress();
    whisperQuote.textContent =
      "Drag a piece onto the frame—or tap a piece and tap its glowing spot.";
  }

  /* =========================================================
     POINTER DRAG, MAGNETIC SNAP, CLICK & DOUBLE-CLICK FLIGHT
     ========================================================= */
  function attachPieceInteractions(piece) {
    const el = piece.trayEl;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let offsetX = 0;
    let offsetY = 0;
    let movedDistance = 0;
    let lastTapTime = 0;

    el.addEventListener("pointerdown", (e) => {
      if (piece.placed || isAutoSolving) return;
      e.preventDefault();

      const now = Date.now();
      if (now - lastTapTime < 280) {
        flyPieceHome(piece);
        lastTapTime = 0;
        return;
      }
      lastTapTime = now;

      el.setPointerCapture(e.pointerId);
      dragging = true;
      movedDistance = 0;
      startX = e.clientX;
      startY = e.clientY;

      const slotRect = piece.slotEl.getBoundingClientRect();
      const targetW = slotRect.width;
      const targetH = slotRect.height;

      // Keep placeholder space in tray so layout stays calm
      const placeholder = document.createElement("div");
      placeholder.className = "tray-placeholder";
      placeholder.style.width = `${el.offsetWidth}px`;
      placeholder.style.height = `${el.offsetHeight}px`;
      placeholder.style.visibility = "hidden";
      el._placeholder = placeholder;
      el.parentNode.insertBefore(placeholder, el);

      document.body.appendChild(el);
      el.classList.remove("tray-slot-piece");
      el.classList.add("is-dragging");
      el.style.width = `${targetW}px`;
      el.style.height = `${targetH}px`;

      offsetX = targetW / 2;
      offsetY = targetH / 2;
      el.style.left = `${e.clientX - offsetX}px`;
      el.style.top = `${e.clientY - offsetY}px`;
    });

    el.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      movedDistance = Math.hypot(e.clientX - startX, e.clientY - startY);

      el.style.left = `${e.clientX - offsetX}px`;
      el.style.top = `${e.clientY - offsetY}px`;

      const inRange = isNearSlot(el, piece.slotEl);
      piece.slotEl.classList.toggle("is-magnet", inRange);
    });

    const finishPointer = (e) => {
      if (!dragging) return;
      dragging = false;
      piece.slotEl.classList.remove("is-magnet");

      if (el.hasPointerCapture(e.pointerId)) {
        el.releasePointerCapture(e.pointerId);
      }

      if (movedDistance < 8) {
        restoreToTray(piece);
        toggleSelectPiece(piece);
        return;
      }

      if (isNearSlot(el, piece.slotEl)) {
        lockPieceInSlot(piece);
      } else {
        restoreToTray(piece);
      }
    };

    el.addEventListener("pointerup", finishPointer);
    el.addEventListener("pointercancel", finishPointer);
  }

  function isNearSlot(pieceEl, slotEl) {
    const pRect = pieceEl.getBoundingClientRect();
    const sRect = slotEl.getBoundingClientRect();
    const px = pRect.left + pRect.width / 2;
    const py = pRect.top + pRect.height / 2;
    const sx = sRect.left + sRect.width / 2;
    const sy = sRect.top + sRect.height / 2;
    const threshold = Math.max(sRect.width * 0.52, 46);
    return Math.hypot(px - sx, py - sy) <= threshold;
  }

  function restoreToTray(piece) {
    const el = piece.trayEl;
    el.classList.remove("is-dragging");
    el.classList.add("tray-slot-piece");
    el.style.left = "";
    el.style.top = "";
    el.style.width = "";
    el.style.height = "";

    if (el._placeholder && el._placeholder.parentNode) {
      el._placeholder.parentNode.replaceChild(el, el._placeholder);
      el._placeholder = null;
    } else if (!piecesTray.contains(el)) {
      piecesTray.appendChild(el);
    }
  }

  function toggleSelectPiece(piece) {
    pieces.forEach((p) => {
      p.trayEl.classList.remove("is-selected");
      p.slotEl.classList.remove("is-hinted");
    });

    if (selectedPieceId === piece.id) {
      selectedPieceId = null;
      return;
    }

    selectedPieceId = piece.id;
    piece.trayEl.classList.add("is-selected");
    piece.slotEl.classList.add("is-hinted");
  }

  function handleSlotClick(slotPieceId) {
    if (!selectedPieceId || isAutoSolving) return;
    if (selectedPieceId === slotPieceId) {
      const piece = pieces.find((p) => p.id === slotPieceId);
      if (piece && !piece.placed) {
        flyPieceHome(piece);
      }
    }
  }

  function flyPieceHome(piece) {
    if (piece.placed) return;
    const el = piece.trayEl;
    const startRect = el.getBoundingClientRect();
    const targetRect = piece.slotEl.getBoundingClientRect();

    const placeholder = document.createElement("div");
    placeholder.style.width = `${startRect.width}px`;
    placeholder.style.height = `${startRect.height}px`;
    placeholder.style.visibility = "hidden";
    el._placeholder = placeholder;
    if (el.parentNode) {
      el.parentNode.insertBefore(placeholder, el);
    }

    document.body.appendChild(el);
    el.classList.remove("tray-slot-piece", "is-selected");
    el.classList.add("is-flying");
    el.style.left = `${startRect.left}px`;
    el.style.top = `${startRect.top}px`;
    el.style.width = `${startRect.width}px`;
    el.style.height = `${startRect.height}px`;

    // Force layout before animating to slot
    el.getBoundingClientRect();

    el.style.left = `${targetRect.left}px`;
    el.style.top = `${targetRect.top}px`;
    el.style.width = `${targetRect.width}px`;
    el.style.height = `${targetRect.height}px`;
    el.style.transform = "rotate(0deg) scale(1)";

    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      lockPieceInSlot(piece);
    };
    el.addEventListener("transitionend", done, { once: true });
    setTimeout(done, 660);
  }

  function lockPieceInSlot(piece) {
    if (piece.placed) return;
    piece.placed = true;
    selectedPieceId = null;

    if (piece.trayEl._placeholder && piece.trayEl._placeholder.parentNode) {
      piece.trayEl._placeholder.remove();
    }
    piece.trayEl.remove();

    piece.slotEl.classList.remove("is-magnet", "is-hinted");
    piece.slotEl.classList.add("is-filled");

    const placedEl = document.createElement("div");
    placedEl.className = "placed-piece";
    Object.assign(placedEl.style, piece.posStyle);
    const clipId = `placed-clip-${piece.id}`;
    placedEl.innerHTML = `
      <svg viewBox="0 0 ${piece.vw.toFixed(2)} ${piece.vh.toFixed(2)}">
        <defs>
          <clipPath id="${clipId}">
            <path d="${piece.pathD}" />
          </clipPath>
        </defs>
        <g clip-path="url(#${clipId})">
          <image
            href="${PHOTO_SRC}"
            x="${piece.imgX}"
            y="${piece.imgY}"
            width="${IMG_W}"
            height="${IMG_H}"
            preserveAspectRatio="none"
          />
        </g>
        <path
          class="piece-outline"
          d="${piece.pathD}"
          fill="none"
          stroke="rgba(243, 215, 150, 0.55)"
          stroke-width="2"
          stroke-linejoin="round"
        />
      </svg>
    `;
    placedLayer.appendChild(placedEl);

    const rect = piece.slotEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    CelebrationFX.burst(cx, cy, 28, true);
    MusicBox.playChime();

    placedCount += 1;
    if (!isAutoSolving || placedCount % 2 === 1) {
      const msg = JIGSAW_REACTIONS[(placedCount - 1) % JIGSAW_REACTIONS.length];
      spawnReaction(msg, cx, cy - 12);
    }
    updateProgress();

    if (placedCount === pieces.length) {
      handlePuzzleSolved();
    }
  }

  function updateProgress() {
    const total = pieces.length;
    const pct = total ? (placedCount / total) * 100 : 0;
    progressFill.style.width = `${pct}%`;
    progressText.textContent = `${placedCount} / ${total} Pieces Placed`;

    if (placedCount > 0) {
      const idx = Math.min(placedCount - 1, WHISPERS.length - 1);
      whisperQuote.textContent = `“${WHISPERS[idx]}”`;
    }
  }

  function handlePuzzleSolved() {
    puzzleBoard.classList.add("is-solved");
    whisperQuote.textContent = "“Memory I complete! Taking you to the next surprise...”";
    CelebrationFX.launchGrandFireworks(4200);
    MusicBox.playFanfare();

    setTimeout(() => {
      CubeWavePuzzle.init();
      goToStage(cubeStage, {
        eyebrow: "Memory I Unlocked ✨",
        title: "Next: The Sunlit Cube Wave"
      });
    }, 1750);
  }

  /* =========================================================
     ACT 2B: 3D CUBE WAVE MOSAIC PUZZLE (8×13 = 104 CUBES)
     ========================================================= */
  const CubeWavePuzzle = (() => {
    const COLS = 8;
    const ROWS = 13;
    const TOTAL = COLS * ROWS;

    const CUBE_WHISPERS = [
      "Look at that sunlit smile beginning to appear...",
      "Every tiny cube holds a piece of your glow...",
      "Send another ripple—almost every cube is aligned!",
      "All 104 cubes aligned! Glide your cursor to feel the wave ✨"
    ];

    let cubes = [];
    let built = false;
    let rafId = null;
    let isBrushing = false;
    let isAutoWaving = false;
    let solvedCelebrated = false;

    const pointer = {
      active: false,
      x: 0,
      y: 0,
      tx: 0,
      ty: 0
    };

    const lerp = (a, b, t) => a + (b - a) * t;

    function buildGrid() {
      cubeGrid.innerHTML = "";
      cubes = [];
      const frag = document.createDocumentFragment();

      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const wrapEl = document.createElement("div");
          wrapEl.className = "cube-wrap";

          const cubeEl = document.createElement("div");
          cubeEl.className = "cube";

          ["front", "back", "right", "left", "top", "bottom"].forEach((face) => {
            const faceEl = document.createElement("div");
            faceEl.className = `cube-face cube-face--${face}`;
            if (face === "front") {
              faceEl.style.setProperty("--col", c);
              faceEl.style.setProperty("--row", r);
            }
            cubeEl.appendChild(faceEl);
          });

          wrapEl.appendChild(cubeEl);
          frag.appendChild(wrapEl);

          cubes.push({
            r,
            c,
            wrapEl,
            cubeEl,
            aligned: true,
            baseRotX: 0,
            baseRotY: 0,
            curRotX: 0,
            curRotY: 0,
            curScale: 1,
            curZ: 0,
            pulseAmp: 0
          });
        }
      }

      cubeGrid.appendChild(frag);
      built = true;
    }

    function scramble() {
      isAutoWaving = false;
      solvedCelebrated = false;
      cubeGrid.classList.remove("is-all-aligned");
      toConfessionBtn.hidden = true;

      const orientations = [
        { rx: 0, ry: 180 },
        { rx: 180, ry: 0 },
        { rx: 0, ry: 90 },
        { rx: 0, ry: -90 },
        { rx: 90, ry: 0 }
      ];

      cubes.forEach((cube) => {
        // Keep ~35% aligned around center/random as warm hints; turn ~65%
        const distCenter = Math.hypot(cube.c - (COLS - 1) / 2, cube.r - (ROWS - 1) / 2);
        const shouldTurn = distCenter > 1.6 && Math.random() < 0.72;

        if (shouldTurn) {
          const pick = orientations[Math.floor(Math.random() * orientations.length)];
          cube.aligned = false;
          cube.baseRotX = pick.rx;
          cube.baseRotY = pick.ry;
        } else {
          cube.aligned = true;
          cube.baseRotX = 0;
          cube.baseRotY = 0;
        }
      });

      updateCubeProgress();
    }

    function updateCubeProgress() {
      const alignedCount = cubes.filter((c) => c.aligned).length;
      const pct = (alignedCount / TOTAL) * 100;
      cubeProgressFill.style.width = `${pct}%`;
      cubeProgressText.textContent = `${alignedCount} / ${TOTAL} Cubes Aligned`;

      if (alignedCount === TOTAL) {
        cubeWhisper.textContent = CUBE_WHISPERS[3];
        if (!solvedCelebrated) {
          solvedCelebrated = true;
          onAllAligned();
        }
      } else if (pct > 75) {
        cubeWhisper.textContent = CUBE_WHISPERS[2];
      } else if (pct > 45) {
        cubeWhisper.textContent = CUBE_WHISPERS[1];
      } else {
        cubeWhisper.textContent =
          "Glide your cursor to create a wave—click or drag across turned cubes to align them.";
      }
    }

    function alignBrushAt(clientX, clientY, radiusCells = 1.65) {
      const rect = cubeGrid.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const cellW = rect.width / COLS;
      const cellH = rect.height / ROWS;
      const targetCol = (clientX - rect.left) / cellW - 0.5;
      const targetRow = (clientY - rect.top) / cellH - 0.5;

      let flippedAny = false;
      cubes.forEach((cube) => {
        const d = Math.hypot(cube.c - targetCol, cube.r - targetRow);
        if (d <= radiusCells && !cube.aligned) {
          flippedAny = true;
          setTimeout(() => {
            if (!cube.aligned) {
              cube.aligned = true;
              cube.baseRotX = 0;
              cube.baseRotY = 0;
              cube.pulseAmp = 1;
              updateCubeProgress();
            }
          }, d * 55);
        }
      });

      if (flippedAny) {
        CelebrationFX.burst(clientX, clientY, 16, true);
        MusicBox.playChime();
        if (Math.random() < 0.45) {
          const msg = CUBE_REACTIONS[Math.floor(Math.random() * CUBE_REACTIONS.length)];
          spawnReaction(msg, clientX, clientY - 18);
        }
      }
    }

    function onAllAligned() {
      cubeGrid.classList.add("is-all-aligned");
      toConfessionBtn.hidden = false;
      cubeWhisper.textContent =
        "“104 / 104! Both memories unlocked—opening my heart for you...”";
      CelebrationFX.launchGrandFireworks(4800);
      MusicBox.playFanfare();

      // Synchronized radial victory wave across all 104 cubes
      const centerC = (COLS - 1) / 2;
      const centerR = (ROWS - 1) / 2;
      cubes.forEach((cube) => {
        const dist = Math.hypot(cube.c - centerC, cube.r - centerR);
        setTimeout(() => {
          cube.pulseAmp = 1.65;
        }, dist * 65);
      });

      // Automatically transition to the Grand Confession Finale
      setTimeout(() => {
        if (currentStage === cubeStage) {
          goToStage(confessionStage, {
            eyebrow: "All Memories Complete 💖",
            title: "And Now... My Heart"
          });
        }
      }, 2400);
    }

    function autoWaveComplete() {
      if (isAutoWaving) return;
      isAutoWaving = true;
      cubes.forEach((cube) => {
        const waveOrder = cube.r * 0.7 + cube.c;
        setTimeout(() => {
          cube.aligned = true;
          cube.baseRotX = 0;
          cube.baseRotY = 0;
          cube.pulseAmp = 1.1;
          updateCubeProgress();
        }, waveOrder * 65);
      });
      setTimeout(() => {
        isAutoWaving = false;
      }, (ROWS * 0.7 + COLS) * 65 + 200);
    }

    function updatePointerFromEvent(e) {
      const rect = cubeGrid.getBoundingClientRect();
      pointer.tx = e.clientX - rect.left;
      pointer.ty = e.clientY - rect.top;
      if (!pointer.active) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
        pointer.active = true;
      }
    }

    function attachEvents() {
      cubeGrid.addEventListener("pointerenter", updatePointerFromEvent);
      cubeGrid.addEventListener("pointermove", (e) => {
        updatePointerFromEvent(e);
        if (isBrushing) {
          alignBrushAt(e.clientX, e.clientY, 1.55);
        }
      });
      cubeGrid.addEventListener("pointerdown", (e) => {
        isBrushing = true;
        updatePointerFromEvent(e);
        alignBrushAt(e.clientX, e.clientY, 1.75);
      });
      window.addEventListener("pointerup", () => {
        isBrushing = false;
      });
      cubeGrid.addEventListener("pointerleave", () => {
        pointer.active = false;
      });
    }

    function animate() {
      if (cubeStage.hidden) {
        rafId = null;
        return;
      }

      const rect = cubeGrid.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const now = performance.now();
        pointer.x = lerp(pointer.x, pointer.tx, 0.22);
        pointer.y = lerp(pointer.y, pointer.ty, 0.22);

        const waveRadius = Math.max(rect.width * 0.4, 110);

        for (let i = 0; i < cubes.length; i++) {
          const cube = cubes[i];
          const cx = ((cube.c + 0.5) / COLS) * rect.width;
          const cy = ((cube.r + 0.5) / ROWS) * rect.height;

          let targetScale = 1;
          let targetZ = 0;
          let tiltX = 0;
          let tiltY = 0;
          let wave = 0;

          if (!cube.aligned) {
            // Subtle idle shimmer tilt on unaligned cubes so the mosaic feels alive
            tiltX = Math.sin(now * 0.0022 + cube.r * 0.5 + cube.c * 0.4) * 6;
            tiltY = Math.cos(now * 0.0019 + cube.c * 0.5) * 6;
          }

          if (pointer.active) {
            const dx = pointer.x - cx;
            const dy = pointer.y - cy;
            const dist = Math.hypot(dx, dy);

            if (dist < waveRadius) {
              const t = 1 - dist / waveRadius;
              // Smooth cosine bell wave so cubes directly under cursor swell dramatically
              wave = 0.5 * (1 - Math.cos(Math.PI * t));
              targetScale = 1 + wave * 0.74;
              targetZ = wave * 58;
              tiltX = (-dy / waveRadius) * 28 * wave;
              tiltY = (dx / waveRadius) * 28 * wave;
            }
          }

          if (cube.pulseAmp > 0.01) {
            targetScale += cube.pulseAmp * 0.36;
            targetZ += cube.pulseAmp * 42;
            cube.pulseAmp *= 0.88;
          } else {
            cube.pulseAmp = 0;
          }

          cube.curScale = lerp(cube.curScale, targetScale, 0.18);
          cube.curZ = lerp(cube.curZ, targetZ, 0.18);
          cube.curRotX = lerp(cube.curRotX, cube.baseRotX + tiltX, 0.16);
          cube.curRotY = lerp(cube.curRotY, cube.baseRotY + tiltY, 0.16);

          const zOrder = 1 + Math.round(Math.max(wave, cube.pulseAmp) * 60);
          cube.wrapEl.style.zIndex = String(zOrder);
          cube.wrapEl.classList.toggle("is-waving", wave > 0.14);

          cube.cubeEl.style.transform =
            `translateZ(${cube.curZ.toFixed(2)}px) ` +
            `scale(${cube.curScale.toFixed(3)}) ` +
            `rotateX(${cube.curRotX.toFixed(2)}deg) ` +
            `rotateY(${cube.curRotY.toFixed(2)}deg)`;
        }
      }

      rafId = requestAnimationFrame(animate);
    }

    function startLoop() {
      if (!rafId) {
        rafId = requestAnimationFrame(animate);
      }
    }

    function init() {
      if (!built) {
        buildGrid();
        attachEvents();
        scramble();
      }
      startLoop();
    }

    return { init, scramble, autoWaveComplete, startLoop };
  })();

  /* =========================================================
     STAGE TRANSITIONS & CONTROLS
     ========================================================= */
  let currentStage = apologyStage;

  /* =========================================================
     FLOATING 3D HEART-SHAPED APOLOGY BALLOONS SCREENSAVER
     ========================================================= */
  const SorryBalloons = (() => {
    const MESSAGES = [
      "Heartfelt\nSorry 💛",
      "Really\nSorry 🥺",
      "Heartfelt\nSorry ✨",
      "Really\nSorry 🕊️",
      "Special\nSorry ✦"
    ];
    let spawnTimer = null;
    let balloonSeq = 0;

    function spawnOne(initialDelay = 0) {
      if (!balloonLayer || currentStage !== apologyStage) return;
      balloonSeq += 1;
      const el = document.createElement("div");

      const laneRoll = Math.random();
      const leftPct =
        window.innerWidth > 900
          ? laneRoll < 0.42
            ? 3 + Math.random() * 18
            : laneRoll < 0.84
              ? 78 + Math.random() * 16
              : 24 + Math.random() * 52
          : 6 + Math.random() * 78;

      const dur = 11 + Math.random() * 6;
      const drift = (Math.random() * 90 - 45).toFixed(0);
      const isGold = Math.random() < 0.45;
      const msg = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
      const gradId = `heartGrad-${balloonSeq}`;

      el.className = `sorry-balloon ${isGold ? "is-gold" : "is-rose"}`;
      el.style.left = `${leftPct.toFixed(1)}vw`;
      el.style.setProperty("--dur", `${dur.toFixed(1)}s`);
      el.style.setProperty("--drift", `${drift}px`);
      if (initialDelay > 0) {
        el.style.animationDelay = `${initialDelay}s`;
      }

      const stops = isGold
        ? `<stop offset="0%" stop-color="#fff4d4" /><stop offset="55%" stop-color="#d49f43" /><stop offset="100%" stop-color="#7c5112" />`
        : `<stop offset="0%" stop-color="#ff85a9" /><stop offset="55%" stop-color="#c92a54" /><stop offset="100%" stop-color="#6b0f29" />`;

      const wrap = document.createElement("div");
      wrap.className = "heart-balloon-wrap";
      wrap.innerHTML = `
        <svg class="heart-balloon-svg" viewBox="0 0 140 130" aria-hidden="true">
          <defs>
            <radialGradient id="${gradId}" cx="34%" cy="28%" r="72%">
              ${stops}
            </radialGradient>
          </defs>
          <path
            d="M70 121 C70 121 12 83 12 42 C12 20 29 6 48 6 C60 6 66 13 70 21 C74 13 80 6 92 6 C111 6 128 20 128 42 C128 83 70 121 70 121 Z"
            fill="url(#${gradId})"
            stroke="rgba(255, 246, 222, 0.5)"
            stroke-width="2"
          />
          <path
            d="M28 36 C28 24 38 16 48 16"
            fill="none"
            stroke="rgba(255, 255, 255, 0.45)"
            stroke-width="3.5"
            stroke-linecap="round"
          />
        </svg>
        <span class="heart-balloon-label">${msg.replace("\n", "<br />")}</span>
      `;

      const str = document.createElement("div");
      str.className = "balloon-string";

      el.appendChild(wrap);
      el.appendChild(str);

      el.addEventListener("click", () => {
        const r = el.getBoundingClientRect();
        CelebrationFX.burst(r.left + r.width / 2, r.top + r.height / 2, 22, true);
        MusicBox.playChime();
        spawnReaction("Truly sorry from my heart 🕊️💛", r.left + r.width / 2, r.top);
        el.remove();
      });

      balloonLayer.appendChild(el);
      setTimeout(() => {
        el.remove();
      }, (dur + initialDelay) * 1000 + 250);
    }

    function start() {
      for (let i = 0; i < 4; i++) {
        spawnOne(i * 0.7);
      }
      clearInterval(spawnTimer);
      spawnTimer = setInterval(() => {
        if (currentStage === apologyStage && !document.hidden) {
          spawnOne(0);
        }
      }, 2200);
    }

    return { start };
  })();

  /* =========================================================
     ACT 0: 3D ADVENTURE CONVINCING & PEACE TREATY LOGIC
     ========================================================= */
  const ApologyExpedition = (() => {
    let peaceLevel = 20;
    let madClicks = 0;
    let activeTier = "small";

    const PROBLEM_TIERS = {
      small: {
        label: "🌱 Small Problem",
        convince:
          "Drop the casual jokes right away, listen calmly without defending myself, and apologize sincerely within the hour.",
        punish:
          "I take 100% responsibility first, bring your favorite snack/treat, and don't change the topic until you're genuinely smiling."
      },
      medium: {
        label: "🌧️ Medium Problem",
        convince:
          "Put my phone completely away, give you my undivided time, hear every side of how you felt, and resolve it before the day ends.",
        punish:
          "Write you a genuine heartfelt apology note, plan our next outing exactly the way you want, and follow every check-in rule strictly."
      },
      big: {
        label: "⛈️ Big Problem",
        convince:
          "Zero ego, zero defensiveness—show up with real patience, own every mistake openly, and prove change through consistent actions over days, not just words.",
        punish:
          "A full week of putting your schedule & plans first, asking your permission/thoughts before any decision, and doing whatever meaningful gesture helps rebuild trust."
      },
      extreme: {
        label: "🌋 Extreme Problem",
        convince:
          "Never walk away or hold a grudge. Give you space if you need it while staying gently accountable every day—because losing us is never an option.",
        punish:
          "Full ego-drop + complete transparency + patiently earning back your trust step by step, plus whatever strict punishment you assign below."
      }
    };

    const MAD_RESPONSES = [
      "I hear you—I'll prove it with real time and effort, not just words.",
      "Take a breath with me; let's solve this today with zero ego between us.",
      "I look after you, you look after me—whenever you're ready, let's take the next step together."
    ];

    function renderTier(tierKey) {
      activeTier = tierKey;
      const data = PROBLEM_TIERS[tierKey];
      tierTabs.forEach((tab) => {
        const active = tab.dataset.tier === tierKey;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      });
      tierConvinceText.textContent = data.convince;
      tierPunishText.textContent = data.punish;
    }

    function updateMeter(delta) {
      peaceLevel = Math.min(100, Math.max(20, peaceLevel + delta));
      peaceFill.style.width = `${peaceLevel}%`;
      peacePercent.textContent = `Understanding: ${peaceLevel}%`;

      if (peaceLevel >= 90) {
        weatherBadge.textContent = "☀️ Clear Skies · Ready Together";
      } else if (peaceLevel >= 65) {
        weatherBadge.textContent = "⛅ Clouds Clearing Between Us";
      } else if (peaceLevel >= 40) {
        weatherBadge.textContent = "🌦️ Listening & Learning";
      } else {
        weatherBadge.textContent = "⛈️ Working Through the Storm";
      }
    }

    function launchExpedition() {
      ResponseVault.record(
        "Act 0 · Apology",
        "Final Apology Decision",
        "Convinced — Clicked: I Hear You… Let's Build This Together"
      );
      const rect = forgiveBtn.getBoundingClientRect();
      CelebrationFX.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 48, true);
      CelebrationFX.launchGrandFireworks(3200);
      MusicBox.start();
      chapterNav.hidden = false;
      goToStage(introStage, {
        eyebrow: "Peace Restored 🕊️",
        title: "Our Adventure Awaits..."
      });
    }

    function init() {
      renderTier("small");

      tierTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          renderTier(tab.dataset.tier);
          updateMeter(5);
        });
      });

      punishmentForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = customPunishmentInput.value.trim();
        if (!val) return;
        const tierLabel = PROBLEM_TIERS[activeTier].label;
        const pill = document.createElement("span");
        pill.className = "punishment-pill";
        pill.textContent = `${tierLabel}: ${val}`;
        lockedPunishmentsList.hidden = false;
        lockedPunishmentsList.appendChild(pill);
        customPunishmentInput.value = "";
        updateMeter(12);
        ResponseVault.record(
          "Act 0 · Problem Tiers",
          `Custom Punishment / Action for ${tierLabel}`,
          val
        );
        const r = punishmentForm.getBoundingClientRect();
        CelebrationFX.burst(r.left + r.width / 2, r.top + r.height / 2, 22, true);
        spawnReaction("Punishment accepted ⚖️💛", r.left + r.width / 2, r.top - 10);
      });

      // 3D Compass needle tracks cursor
      window.addEventListener("pointermove", (e) => {
        if (currentStage !== apologyStage || !compass3D || !compassNeedle) return;
        const r = compass3D.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const angle = (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI + 90;
        compassNeedle.style.transform = `rotate(${angle.toFixed(1)}deg)`;
      });

      compass3D.addEventListener("click", () => {
        const spin = 360 + Math.floor(Math.random() * 360);
        compassNeedle.style.transform = `rotate(${spin}deg)`;
        const r = compass3D.getBoundingClientRect();
        CelebrationFX.burst(r.left + r.width / 2, r.top + r.height / 2, 20, true);
        spawnReaction("True North = Us 🧭✨", r.left + r.width / 2, r.top - 10);
      });

      // 3D Flip-Cards of Genuine Commitments
      promiseCards.forEach((card) => {
        card.addEventListener("click", () => {
          const flipped = card.classList.toggle("is-flipped");
          card.setAttribute("aria-pressed", String(flipped));
          if (flipped && !card.dataset.counted) {
            card.dataset.counted = "1";
            updateMeter(12);
            const r = card.getBoundingClientRect();
            CelebrationFX.burst(r.left + r.width / 2, r.top + r.height / 2, 18, true);
            spawnReaction("Meant from the heart ✨", r.left + r.width / 2, r.top - 8);
          }
        });
      });

      // Commitment Chips
      commitChips.forEach((chip) => {
        chip.addEventListener("click", () => {
          if (chip.classList.contains("is-locked")) {
            treatyStatus.textContent = chip.dataset.note;
            return;
          }
          chip.classList.add("is-locked");
          updateMeter(10);
          treatyStatus.textContent = chip.dataset.note;
          ResponseVault.record(
            "Act 0 · Commitments",
            "Selected Commitment",
            chip.textContent.trim()
          );
          const r = chip.getBoundingClientRect();
          CelebrationFX.burst(r.left + r.width / 2, r.top + r.height / 2, 16, true);
          spawnReaction("Locked in for you ✦", r.left + r.width / 2, r.top - 10);
        });
      });

      // Custom Expectation Form ("Tell me what you want me to do")
      customExpectationForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = customExpectationInput.value.trim();
        if (!text) return;
        updateMeter(15);
        treatyStatus.textContent = `Promise locked in for you: “${text}”`;
        const pill = document.createElement("span");
        pill.className = "punishment-pill";
        pill.textContent = `✦ ${text}`;
        lockedPromisesList.hidden = false;
        lockedPromisesList.appendChild(pill);
        customExpectationInput.value = "";
        ResponseVault.record(
          "Act 0 · Expectations",
          "Tell me anything else you want me to do for you",
          text
        );
        const r = customExpectationForm.getBoundingClientRect();
        CelebrationFX.burst(r.left + r.width / 2, r.top + r.height / 2, 24, true);
        spawnReaction("I will do this for you 💛", r.left + r.width / 2, r.top - 12);
      });

      // Shrinks smaller on each click and disappears after 3 clicks
      madBtn.addEventListener("click", () => {
        madClicks += 1;
        const msg = MAD_RESPONSES[Math.min(madClicks - 1, MAD_RESPONSES.length - 1)];
        treatyStatus.textContent = msg;
        ResponseVault.record(
          "Act 0 · Apology",
          "Apology Mood Check",
          `Clicked: I still need a moment (click #${madClicks})`
        );
        const r = madBtn.getBoundingClientRect();
        spawnReaction("I'm listening, truly 🕊️", r.left + r.width / 2, r.top - 12);

        if (madClicks === 1) {
          madBtn.style.transform = "scale(0.8)";
          forgiveBtn.style.setProperty("--yes-scale", "1.06");
        } else if (madClicks === 2) {
          madBtn.style.transform = "scale(0.55)";
          madBtn.style.opacity = "0.75";
          forgiveBtn.style.setProperty("--yes-scale", "1.12");
        } else {
          madBtn.style.transform = "scale(0.2)";
          madBtn.style.opacity = "0";
          madBtn.style.pointerEvents = "none";
          forgiveBtn.style.setProperty("--yes-scale", "1.16");
          setTimeout(() => {
            madBtn.hidden = true;
          }, 320);
        }
      });

      forgiveBtn.addEventListener("click", launchExpedition);
      updateMeter(0);
    }

    return { init };
  })();

  function swapStagesDOM(fromEl, targetEl) {
    fromEl.hidden = true;
    fromEl.classList.remove("stage--leaving");

    targetEl.hidden = false;
    if (targetEl === cubeStage) {
      CubeWavePuzzle.init();
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        targetEl.classList.add("stage--active");
      });
    });
  }

  function goToStage(targetEl, veilInfo = null) {
    if (targetEl === currentStage || isTransitioning) return;
    const fromEl = currentStage;
    currentStage = targetEl;

    chapterPills.forEach((pill) => {
      pill.classList.toggle("is-current", pill.dataset.target === targetEl.id);
    });

    if (veilInfo && transitionVeil) {
      isTransitioning = true;
      veilEyebrow.textContent = veilInfo.eyebrow;
      veilTitle.textContent = veilInfo.title;
      transitionVeil.classList.add("is-visible");

      fromEl.classList.add("stage--leaving");
      fromEl.classList.remove("stage--active");

      setTimeout(() => {
        swapStagesDOM(fromEl, targetEl);
      }, 650);

      setTimeout(() => {
        transitionVeil.classList.remove("is-visible");
        isTransitioning = false;
      }, 1550);
      return;
    }

    fromEl.classList.add("stage--leaving");
    fromEl.classList.remove("stage--active");

    setTimeout(() => {
      swapStagesDOM(fromEl, targetEl);
    }, 620);
  }

  chapterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const target = document.getElementById(pill.dataset.target);
      if (!target) return;
      if (target === puzzleStage && pieces.length === 0) {
        createPuzzle(gridSize);
      }
      goToStage(target);
    });
  });

  startBtn.addEventListener("click", () => {
    const rect = startBtn.getBoundingClientRect();
    CelebrationFX.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 42, true);
    MusicBox.start();
    chapterNav.hidden = false;
    createPuzzle(gridSize);
    goToStage(puzzleStage, {
      eyebrow: "Chapter I",
      title: "Piece By Piece..."
    });
  });

  reshuffleCubesBtn.addEventListener("click", () => {
    CubeWavePuzzle.scramble();
  });

  autoCubeWaveBtn.addEventListener("click", () => {
    CubeWavePuzzle.autoWaveComplete();
  });

  toConfessionBtn.addEventListener("click", () => {
    goToStage(confessionStage, {
      eyebrow: "Chapter III",
      title: "For You Alone 💖"
    });
  });

  peekBtn.addEventListener("click", () => {
    puzzleBoard.classList.toggle("is-peeking");
    const peeking = puzzleBoard.classList.contains("is-peeking");
    peekBtn.innerHTML = peeking
      ? "<span>🙈</span> Hide Peek"
      : "<span>👁</span> Peek";
    if (peeking) {
      const r = peekBtn.getBoundingClientRect();
      spawnReaction("Hey! Peeking is cute cheating 🙈", r.left + r.width / 2, r.top - 12);
    }
  });

  gridToggleBtn.addEventListener("click", () => {
    if (isAutoSolving) return;
    const nextSize = gridSize === 3 ? 4 : 3;
    gridToggleBtn.innerHTML = `<span>❖</span> Mode: ${nextSize}×${nextSize}`;
    createPuzzle(nextSize);
  });

  autoSolveBtn.addEventListener("click", () => {
    if (isAutoSolving) return;
    isAutoSolving = true;
    const remaining = pieces.filter((p) => !p.placed);
    remaining.forEach((p, idx) => {
      setTimeout(() => {
        flyPieceHome(p);
      }, idx * 170);
    });
  });

  /* =========================================================
     ACT 3: CONFESSION FINALE INTERACTIONS
     ========================================================= */
  secretChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const wasOpen = chip.classList.contains("is-open");
      secretChips.forEach((c) => c.classList.remove("is-open"));
      if (wasOpen) {
        secretRevealBox.hidden = true;
        return;
      }
      chip.classList.add("is-open");
      secretRevealBox.textContent = chip.dataset.secret;
      secretRevealBox.hidden = false;
      const r = chip.getBoundingClientRect();
      CelebrationFX.burst(r.left + r.width / 2, r.top + r.height / 2, 12, true);
    });
  });

  function acceptProposal() {
    ResponseVault.record(
      "Act 3 · Proposal",
      "Will you be mine and explore every chapter of life with me?",
      "YES, Always & Forever! 💍✨"
    );
    const rect = yesBtn.getBoundingClientRect();
    CelebrationFX.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 56, true);
    CelebrationFX.launchGrandFireworks(7200);
    MusicBox.playFanfare();
    spawnReaction("Best Answer Ever!! 💍💖", rect.left + rect.width / 2, rect.top - 16);

    proposalActions.hidden = true;
    keepsakeBanner.hidden = false;
    const now = new Date();
    keepsakeDate.textContent = `Sealed on ${now.toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric"
    })}`;
  }

  yesBtn.addEventListener("click", acceptProposal);

  if (finalNoteForm) {
    finalNoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const note = finalNoteInput.value.trim();
      if (!note) return;
      ResponseVault.record(
        "Act 3 · Final Note",
        "Write a final message or note for me",
        note
      );
      finalNoteStatus.textContent = `Saved your note: “${note}” 💌`;
      finalNoteInput.value = "";
      const r = finalNoteForm.getBoundingClientRect();
      CelebrationFX.burst(r.left + r.width / 2, r.top + r.height / 2, 26, true);
      spawnReaction("Message saved forever 💌", r.left + r.width / 2, r.top - 12);
    });
  }

  function dodgeShyButton() {
    shyClicks += 1;
    if (shyClicks >= 4) {
      shyBtn.textContent = SHY_LINES[3];
      acceptProposal();
      return;
    }

    const xOffset = (Math.random() * 140 - 70).toFixed(0);
    const yOffset = (Math.random() * 70 - 35).toFixed(0);
    shyBtn.style.transform = `translate(${xOffset}px, ${yOffset}px) scale(${(1 - shyClicks * 0.08).toFixed(2)})`;
    shyBtn.textContent = SHY_LINES[shyClicks - 1];

    // Grow the YES button bigger & more irresistible each time!
    const yesScale = Math.min(1 + shyClicks * 0.12, 1.38);
    yesBtn.style.setProperty("--yes-scale", String(yesScale));

    const r = shyBtn.getBoundingClientRect();
    spawnReaction("Nope, try the glowing one! 👉💖", r.left + r.width / 2, r.top - 10);
  }

  shyBtn.addEventListener("mouseenter", dodgeShyButton);
  shyBtn.addEventListener("click", dodgeShyButton);

  loveBurstBtn.addEventListener("click", () => {
    hugCount += 1;
    hugCounter.textContent = hugCount >= 10 ? `${hugCount} ∞` : String(hugCount);
    const r = loveBurstBtn.getBoundingClientRect();
    CelebrationFX.burst(r.left + r.width / 2, r.top + r.height / 2, 36, true);
    CelebrationFX.launchGrandFireworks(3200);
    MusicBox.playChime();
    const celebrateMessages = [
      "Celebrating this moment together ✨💖",
      "Always choosing us, every single day 🌟",
      "Extra sparkle shower unlocked ✨",
      "Our adventure begins! 🧭💍"
    ];
    spawnReaction(celebrateMessages[(hugCount - 1) % celebrateMessages.length], r.left + r.width / 2, r.top - 16);
  });

  secondaryCardBtn.addEventListener("click", () => {
    const tempSrc = primaryPortraitImg.src;
    primaryPortraitImg.src = secondaryPortraitImg.src;
    secondaryPortraitImg.src = tempSrc;
    const r = secondaryCardBtn.getBoundingClientRect();
    CelebrationFX.burst(r.left + r.width / 2, r.top + r.height / 2, 18, true);
    spawnReaction("Both look gorgeous 😍✨", r.left + r.width / 2, r.top - 12);
  });

  replayBtn.addEventListener("click", () => {
    proposalActions.hidden = false;
    keepsakeBanner.hidden = true;
    secretRevealBox.hidden = true;
    secretChips.forEach((c) => c.classList.remove("is-open"));

    shyClicks = 0;
    hugCount = 0;
    hugCounter.textContent = "0";
    yesBtn.style.setProperty("--yes-scale", "1");
    shyBtn.style.transform = "";
    shyBtn.style.opacity = "";
    shyBtn.textContent = "Let me think... 🙈";

    createPuzzle(gridSize);
    CubeWavePuzzle.scramble();
    goToStage(puzzleStage, {
      eyebrow: "One More Time ✨",
      title: "Replaying Our Story..."
    });
  });

  /* =========================================================
     3D MOUNTAIN HORIZON PARALLAX
     ========================================================= */
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    if (mountainFar) mountainFar.style.transform = `translate3d(${(-nx * 14).toFixed(1)}px, ${(-ny * 6).toFixed(1)}px, 0)`;
    if (mountainMid) mountainMid.style.transform = `translate3d(${(-nx * 26).toFixed(1)}px, ${(-ny * 10).toFixed(1)}px, 0)`;
    if (mountainNear) mountainNear.style.transform = `translate3d(${(-nx * 40).toFixed(1)}px, ${(-ny * 14).toFixed(1)}px, 0)`;
  });

  /* =========================================================
     BOOT
     ========================================================= */
  AmbientFX.init();
  CelebrationFX.init();
  SorryBalloons.start();
  ApologyExpedition.init();
  ResponseVault.flushPending();
  window.addEventListener("online", ResponseVault.flushPending);
  attachTiltParallax(apologyCard, 6);
  attachTiltParallax(envelopeCard, 7);
  attachTiltParallax(portraitShowcase, 8);
})();

