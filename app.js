(() => {
  'use strict';

  /* =========================================================================
   * Theme Palettes
   * ========================================================================= */
  const THEMES = {
    classic: {
      skyTop: '#040c10',
      skyMid: '#081a21',
      skyBottom: '#10282e',
      auroraA: 'rgba(42, 138, 112, 0.14)',
      auroraB: 'rgba(244, 213, 141, 0.10)',
      snowHillTop: '#d9e7ec',
      snowHillBottom: '#8ba4b0',
      pineDark: [12, 46, 36],
      pineLight: [31, 98, 72],
      snowTip: 'rgba(235, 245, 248, 0.58)',
      garland: '#f6d68a',
      garlandGlow: 'rgba(246, 214, 138, 0.55)',
      starCore: '#fff9e6',
      starGlow: 'rgba(255, 221, 132, 0.85)',
      groundGlow: 'rgba(244, 204, 116, 0.24)',
      ornaments: ['#d63c4b', '#f4d58d', '#f5eee0', '#2e8b6a', '#e07a5f'],
      lights: ['#ffe59c', '#fff4d2', '#ff8e72', '#ffd166'],
      fireworks: ['#f4d58d', '#ff7b7b', '#fff5d6', '#67d5b5'],
    },
    nordic: {
      skyTop: '#040b15',
      skyMid: '#0a1c31',
      skyBottom: '#13304d',
      auroraA: 'rgba(92, 184, 228, 0.16)',
      auroraB: 'rgba(182, 232, 245, 0.11)',
      snowHillTop: '#e3f0f8',
      snowHillBottom: '#8aa7bf',
      pineDark: [18, 49, 64],
      pineLight: [45, 96, 116],
      snowTip: 'rgba(242, 250, 255, 0.82)',
      garland: '#dcefff',
      garlandGlow: 'rgba(176, 224, 255, 0.62)',
      starCore: '#ffffff',
      starGlow: 'rgba(185, 230, 255, 0.88)',
      groundGlow: 'rgba(170, 220, 255, 0.24)',
      ornaments: ['#eaf6ff', '#8ecae6', '#f4d58d', '#5899c4', '#ffffff'],
      lights: ['#e8f6ff', '#bfe6ff', '#fff4d6', '#94d2f5'],
      fireworks: ['#dcefff', '#9ad1f5', '#f4d58d', '#ffffff'],
    },
    emerald: {
      skyTop: '#030c08',
      skyMid: '#081f16',
      skyBottom: '#113325',
      auroraA: 'rgba(67, 181, 129, 0.17)',
      auroraB: 'rgba(242, 196, 108, 0.12)',
      snowHillTop: '#dbeae4',
      snowHillBottom: '#7fa194',
      pineDark: [9, 44, 29],
      pineLight: [34, 114, 77],
      snowTip: 'rgba(232, 246, 239, 0.50)',
      garland: '#f5c76b',
      garlandGlow: 'rgba(245, 199, 107, 0.60)',
      starCore: '#fff7dd',
      starGlow: 'rgba(245, 199, 107, 0.88)',
      groundGlow: 'rgba(242, 194, 102, 0.26)',
      ornaments: ['#f2c879', '#d97b43', '#49a87a', '#f7eed9', '#c95c3c'],
      lights: ['#ffd980', '#fff0c2', '#f7a95c', '#99e2b4'],
      fireworks: ['#f2c879', '#52c48c', '#ffad69', '#fff4d2'],
    },
  };

  /* =========================================================================
   * Curated Vietnamese Christmas Wishes & Gifts
   * ========================================================================= */
  const DEFAULT_WISHES = [
    {
      sender: 'Ông Già Noel',
      message: 'Chúc bạn một mùa Giáng Sinh bình an, trái tim luôn ấm áp giữa đêm đông tuyết trắng!',
    },
    {
      sender: 'Ngôi Sao Bắc Đẩu',
      message: 'Mong mọi dự định của bạn trong năm mới đều tỏa sáng rực rỡ và trọn vẹn yêu thương.',
    },
    {
      sender: 'Rừng Thông Đêm Đông',
      message: 'Giáng Sinh an lành! Chúc gia đình luôn mạnh khỏe, sum vầy và đầy ắp tiếng cười.',
    },
  ];

  const GIFT_BLESSINGS = [
    {
      title: 'Hộp Quà Bình An',
      badge: 'Món Quà Số 01',
      quote: '“Mong rằng mỗi buổi sáng mùa đông của bạn đều bắt đầu bằng sự bình yên, một tách trà ấm và nụ cười nhẹ nhàng.”',
      meta: 'Bình an trong tâm — Hạnh phúc quanh năm',
      boxColor: '#b83241',
      boxDark: '#851f2b',
      ribbon: '#f4d58d',
    },
    {
      title: 'Hộp Quà May Mắn',
      badge: 'Món Quà Số 02',
      quote: '“Như ánh sao trên đỉnh cây thông dẫn lối, chúc mọi cơ hội tốt đẹp nhất sẽ gõ cửa cuộc sống của bạn trong năm mới.”',
      meta: 'Vạn sự hanh thông — Rực rỡ thành công',
      boxColor: '#1f6b53',
      boxDark: '#134636',
      ribbon: '#f4d58d',
    },
    {
      title: 'Hộp Quà Yêu Thương',
      badge: 'Món Quà Số 03',
      quote: '“Món quà quý giá nhất mùa Giáng Sinh không nằm trong giấy gói, mà là những người luôn ở bên lắng nghe và sẻ chia cùng bạn.”',
      meta: 'Ấm áp sum vầy — Trọn vẹn chân thành',
      boxColor: '#234a6b',
      boxDark: '#163149',
      ribbon: '#e6f2fa',
    },
    {
      title: 'Hộp Quà Rực Rỡ',
      badge: 'Món Quà Số 04',
      quote: '“Chúc những ước mơ bạn gửi gắm đêm nay sẽ sớm hóa thành hiện thực tuyệt đẹp như pháo hoa trên bầu trời Giáng Sinh.”',
      meta: 'Merry Christmas & Happy New Year!',
      boxColor: '#c98a38',
      boxDark: '#8f5e1e',
      ribbon: '#c83e4d',
    },
  ];

  /* =========================================================================
   * Web Audio Celesta / Music Box Synthesizer
   * ========================================================================= */
  class ChristmasMusicBox {
    constructor() {
      this.ctx = null;
      this.isPlaying = false;
      this.timerId = null;
      this.noteIndex = 0;
      this.pulse = 0;

      // MIDI note helper -> frequency in Hz
      const f = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

      // Medley: "We Wish You a Merry Christmas" + "Jingle Bells" (freq, beats)
      this.melody = [
        // We Wish You a Merry Christmas
        [f(62), 0.75], [f(67), 0.75], [f(67), 0.375], [f(69), 0.375], [f(67), 0.375], [f(66), 0.375],
        [f(64), 0.75], [f(64), 0.75], [f(64), 0.75],
        [f(69), 0.75], [f(69), 0.375], [f(71), 0.375], [f(69), 0.375], [f(67), 0.375],
        [f(66), 0.75], [f(62), 0.75], [f(62), 0.75],
        [f(71), 0.75], [f(71), 0.375], [f(72), 0.375], [f(71), 0.375], [f(69), 0.375],
        [f(67), 0.75], [f(64), 0.75], [f(62), 0.375], [f(62), 0.375],
        [f(64), 0.75], [f(69), 0.75], [f(66), 0.75], [f(67), 1.5],
        [0, 0.75],
        // Jingle Bells chorus
        [f(64), 0.5], [f(64), 0.5], [f(64), 1.0],
        [f(64), 0.5], [f(64), 0.5], [f(64), 1.0],
        [f(64), 0.5], [f(67), 0.5], [f(60), 0.75], [f(62), 0.25], [f(64), 1.5],
        [0, 0.5],
        [f(65), 0.5], [f(65), 0.5], [f(65), 0.75], [f(65), 0.25],
        [f(65), 0.5], [f(64), 0.5], [f(64), 0.5], [f(64), 0.25], [f(64), 0.25],
        [f(64), 0.5], [f(62), 0.5], [f(62), 0.5], [f(64), 0.5],
        [f(62), 1.0], [f(67), 1.0],
        [f(64), 0.5], [f(64), 0.5], [f(64), 1.0],
        [f(64), 0.5], [f(64), 0.5], [f(64), 1.0],
        [f(64), 0.5], [f(67), 0.5], [f(60), 0.75], [f(62), 0.25], [f(64), 1.5],
        [0, 0.5],
        [f(65), 0.5], [f(65), 0.5], [f(65), 0.75], [f(65), 0.25],
        [f(65), 0.5], [f(64), 0.5], [f(64), 0.5], [f(64), 0.25], [f(64), 0.25],
        [f(67), 0.5], [f(67), 0.5], [f(65), 0.5], [f(62), 0.5], [f(60), 1.8],
        [0, 0.8],
      ];
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return this.ctx;
    }

    playChime(freq, duration = 0.9, volume = 0.11) {
      const ctx = this.ensureContext();
      if (!ctx || !freq) return;

      const now = ctx.currentTime;
      const oscMain = ctx.createOscillator();
      const oscOver = ctx.createOscillator();
      const gain = ctx.createGain();
      const overGain = ctx.createGain();

      oscMain.type = 'sine';
      oscMain.frequency.setValueAtTime(freq, now);

      oscOver.type = 'triangle';
      oscOver.frequency.setValueAtTime(freq * 2, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      overGain.gain.setValueAtTime(0.0001, now);
      overGain.gain.exponentialRampToValueAtTime(volume * 0.22, now + 0.01);
      overGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.45);

      oscMain.connect(gain);
      oscOver.connect(overGain);
      overGain.connect(gain);
      gain.connect(ctx.destination);

      oscMain.start(now);
      oscOver.start(now);
      oscMain.stop(now + duration + 0.05);
      oscOver.stop(now + duration + 0.05);
    }

    playSparkleChime() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 1174.66];
      const pick = notes[Math.floor(Math.random() * notes.length)];
      this.playChime(pick, 0.75, 0.07);
    }

    playCelebrationChord() {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        setTimeout(() => this.playChime(freq, 1.3, 0.08), idx * 75);
      });
    }

    toggle() {
      if (this.isPlaying) {
        this.stop();
        return false;
      }
      this.start();
      return true;
    }

    start() {
      if (!this.ensureContext()) return;
      this.isPlaying = true;
      this.scheduleNext();
    }

    stop() {
      this.isPlaying = false;
      if (this.timerId) {
        clearTimeout(this.timerId);
        this.timerId = null;
      }
    }

    scheduleNext() {
      if (!this.isPlaying) return;
      const [freq, beats] = this.melody[this.noteIndex];
      const ms = beats * 520;
      if (freq > 0) {
        this.playChime(freq, Math.max(0.7, beats * 0.9), 0.095);
        // Gentle warm bass harmony every 4th note
        if (this.noteIndex % 4 === 0) {
          this.playChime(freq * 0.5, 1.2, 0.035);
        }
        this.pulse = 1;
      }
      this.noteIndex = (this.noteIndex + 1) % this.melody.length;
      this.timerId = setTimeout(() => this.scheduleNext(), ms);
    }
  }

  /* =========================================================================
   * Main Scene Controller
   * ========================================================================= */
  const canvas = document.getElementById('christmas-canvas');
  const ctx = canvas.getContext('2d');
  const musicBox = new ChristmasMusicBox();

  const state = {
    themeKey: 'classic',
    width: window.innerWidth,
    height: window.innerHeight,
    dpr: Math.min(window.devicePixelRatio || 1, 2),
    rotation: 0,
    angularVelocity: 0.0026,
    isDragging: false,
    dragStartX: 0,
    lastPointerX: 0,
    pointerMoved: false,
    mouseX: 0.5,
    mouseY: 0.5,
    heavySnow: true,
    time: 0,
    hintHidden: false,
    hoveredGiftIndex: -1,
    hoveredWishIndex: -1,
  };

  // Tree geometry collections
  let stars = [];
  let foliage = [];
  let garlandPoints = [];
  let ornaments = [];
  let fairyLights = [];
  let snowflakes = [];
  let wishLanterns = [];
  let risingLanterns = [];
  let sparkles = [];
  let fireworks = [];
  let smokePuffs = [];
  let giftHitboxes = [];
  let lanternHitboxes = [];

  /* =========================================================================
   * Persistence & URL Greeting Sharing
   * ========================================================================= */
  function loadSavedWishes() {
    try {
      const raw = localStorage.getItem('merichismate_wishes_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.slice(-14);
        }
      }
    } catch (_) {
      // Ignore storage failures in restricted contexts
    }
    return [...DEFAULT_WISHES];
  }

  function saveWishes(list) {
    try {
      localStorage.setItem('merichismate_wishes_v1', JSON.stringify(list.slice(-14)));
    } catch (_) {
      // Ignore storage failures
    }
  }

  let savedWishes = loadSavedWishes();

  function applyUrlGreeting() {
    const params = new URLSearchParams(window.location.search);
    const to = (params.get('to') || '').trim().slice(0, 48);
    const from = (params.get('from') || '').trim().slice(0, 36);
    const msg = (params.get('msg') || '').trim().slice(0, 200);

    if (to) {
      document.getElementById('hero-title').textContent = `Giáng Sinh An Lành, ${to}`;
    }
    if (msg) {
      const sub = from ? `${msg} — ${from}` : msg;
      document.getElementById('hero-subtitle').textContent = sub;
      const alreadyExists = savedWishes.some((w) => w.message === msg && w.sender === (from || 'Người gửi thiệp'));
      if (!alreadyExists) {
        savedWishes.push({ sender: from || 'Người gửi thiệp', message: msg });
      }
    }
  }

  /* =========================================================================
   * Scene Generation (3D Christmas Tree & Winter World)
   * ========================================================================= */
  function buildStars() {
    stars = [];
    const count = Math.min(180, Math.floor((state.width * state.height) / 9000));
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random(),
        y: Math.random() * 0.68,
        r: 0.55 + Math.random() * 1.45,
        phase: Math.random() * Math.PI * 2,
        speed: 0.7 + Math.random() * 2.2,
      });
    }
  }

  function buildTree() {
    foliage = [];
    garlandPoints = [];
    ornaments = [];
    fairyLights = [];

    // 1. Layered pine bough tufts (normalized y: 0 = apex, 1 = base)
    const tiers = 13;
    for (let t = 0; t < tiers; t++) {
      const tierStart = t / tiers;
      const tierEnd = Math.min(1, (t + 1.15) / tiers);
      const countInTier = Math.floor(38 + t * 22);

      for (let i = 0; i < countInTier; i++) {
        const localU = Math.random();
        const y = tierStart + localU * (tierEnd - tierStart);
        // Natural tiered bough flare
        const boughFlare = 1 + 0.16 * Math.pow(localU, 1.4);
        const maxR = (0.045 + Math.pow(y, 0.92) * 0.96) * boughFlare;
        // Concentrate towards outer silhouette while keeping rich interior
        const radial = maxR * (0.35 + 0.65 * Math.sqrt(Math.random()));
        const angle = Math.random() * Math.PI * 2;
        const droop = 0.015 + localU * 0.024;

        foliage.push({
          angle,
          radius: radial,
          y: y + droop * (radial / Math.max(0.08, maxR)),
          size: 0.68 + Math.random() * 0.85,
          shade: Math.random(),
          snowDusted: radial > maxR * 0.78 && Math.random() < 0.42,
        });
      }
    }

    // 2. Dual golden spiral garland ribbons
    const turns = 5.4;
    const totalGarlandPts = 320;
    for (let strand = 0; strand < 2; strand++) {
      const phaseOffset = strand * Math.PI;
      for (let i = 0; i < totalGarlandPts; i++) {
        const p = i / (totalGarlandPts - 1);
        const y = 0.05 + p * 0.91;
        const r = (0.05 + Math.pow(y, 0.93) * 0.99) * 1.03;
        const angle = p * Math.PI * 2 * turns + phaseOffset;
        garlandPoints.push({
          strand,
          angle,
          radius: r,
          y: y + Math.sin(p * Math.PI * 12) * 0.008,
          phase: i * 0.18 + strand * 2,
          size: 1.4 + (1 - p) * 0.6 + (i % 5 === 0 ? 1.1 : 0),
        });
      }
    }

    // 3. Glass Bauble Ornaments
    const ornamentCount = 68;
    for (let i = 0; i < ornamentCount; i++) {
      const p = (i + 0.5) / ornamentCount;
      const y = 0.11 + Math.pow(p, 0.82) * 0.83;
      const maxR = 0.05 + Math.pow(y, 0.92) * 0.97;
      const angle = i * 2.39996 + (Math.random() - 0.5) * 0.25; // Golden angle distribution
      ornaments.push({
        angle,
        radius: maxR * (0.94 + Math.random() * 0.11),
        y,
        size: 4.8 + Math.random() * 3.8,
        colorIndex: i % 5,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // 4. Twinkling Fairy Lights
    const lightCount = 150;
    for (let i = 0; i < lightCount; i++) {
      const y = 0.04 + Math.pow(Math.random(), 0.72) * 0.92;
      const maxR = 0.05 + Math.pow(y, 0.92) * 1.02;
      fairyLights.push({
        angle: Math.random() * Math.PI * 2,
        radius: maxR * (0.72 + Math.random() * 0.34),
        y,
        colorIndex: i % 4,
        phase: Math.random() * Math.PI * 2,
        speed: 1.5 + Math.random() * 2.8,
        size: 1.7 + Math.random() * 1.9,
      });
    }

    // 5. Wish Lanterns mapped onto the tree
    rebuildWishLanterns();
  }

  function rebuildWishLanterns() {
    wishLanterns = savedWishes.map((wish, idx) => {
      const frac = (idx + 0.8) / (savedWishes.length + 0.8);
      const y = 0.2 + frac * 0.66;
      const maxR = 0.05 + Math.pow(y, 0.92) * 1.04;
      return {
        sender: wish.sender,
        message: wish.message,
        angle: idx * 2.15 + 0.4,
        radius: maxR * 1.07,
        y,
        phase: idx * 1.3,
      };
    });
  }

  function buildSnowflakes() {
    snowflakes = [];
    const isMobile = state.width < 640;
    const count = isMobile ? (state.heavySnow ? 125 : 55) : (state.heavySnow ? 210 : 85);
    for (let i = 0; i < count; i++) {
      const depth = Math.random(); // 0 = far, 1 = close bokeh
      snowflakes.push({
        x: Math.random() * state.width,
        y: Math.random() * state.height,
        depth,
        r: 1.0 + Math.pow(depth, 1.8) * (isMobile ? 3.4 : 4.4),
        vy: 0.45 + depth * 1.65,
        vx: -0.25 + Math.random() * 0.5,
        swayAmp: 0.3 + depth * 0.9,
        swayFreq: 0.4 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.24 + depth * 0.62,
      });
    }
  }

  function measureSafeBounds() {
    const h = state.height;
    const w = state.width;
    const compact = w < 760;
    const topBar = document.querySelector('.top-bar');
    const hintEl = document.getElementById('interaction-hint');
    const dockEl = document.querySelector('.control-dock');

    let safeTop = compact ? h * 0.23 : h * 0.14;
    if (compact && topBar) {
      const rect = topBar.getBoundingClientRect();
      if (rect.height > 0) {
        safeTop = Math.max(rect.bottom + 26, h * 0.20);
      }
    }

    let safeBottom = h - (compact ? 145 : 108);
    const bottomAnchor = (hintEl && hintEl.offsetParent !== null) ? hintEl : dockEl;
    if (bottomAnchor) {
      const rect = bottomAnchor.getBoundingClientRect();
      if (rect.top > 0) {
        safeBottom = rect.top - (compact ? 30 : 34);
      }
    }

    state.safeTop = safeTop;
    state.safeBottom = Math.max(safeTop + 170, safeBottom);
  }

  function getTreeMetrics() {
    const w = state.width;
    const h = state.height;
    const compact = w < 760;
    const topBound = state.safeTop ?? (compact ? h * 0.24 : h * 0.17);
    const bottomBound = state.safeBottom ?? (h - (compact ? 148 : 112));
    const availableH = Math.max(170, bottomBound - topBound);

    const maxByWidth = (w * (compact ? 0.84 : 0.60)) / (2 * 0.38);
    const maxCap = compact ? 430 : 540;
    const treeHeight = Math.min(availableH * (compact ? 0.92 : 0.88), maxByWidth, maxCap);
    const treeBaseRadius = treeHeight * 0.37;
    const centerX = w * 0.5;
    const apexY = topBound + (availableH - treeHeight) * (compact ? 0.42 : 0.46);
    const baseY = apexY + treeHeight;
    return { centerX, apexY, baseY, treeHeight, treeBaseRadius };
  }

  /* =========================================================================
   * Particle Effects (Sparkles & Fireworks)
   * ========================================================================= */
  function spawnSparkles(x, y, count = 26) {
    const palette = THEMES[state.themeKey].fireworks;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.0 + Math.random() * 4.2;
      sparkles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        life: 1,
        decay: 0.014 + Math.random() * 0.02,
        size: 1.6 + Math.random() * 2.6,
        color: palette[Math.floor(Math.random() * palette.length)],
      });
    }
  }

  function launchFirework(targetX, targetY) {
    const palette = THEMES[state.themeKey].fireworks;
    const color = palette[Math.floor(Math.random() * palette.length)];
    const x = targetX ?? state.width * (0.18 + Math.random() * 0.64);
    const y = targetY ?? state.height * (0.14 + Math.random() * 0.28);

    const count = 52;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
      const speed = 1.6 + Math.random() * 4.4;
      fireworks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: 0.011 + Math.random() * 0.012,
        size: 1.5 + Math.random() * 2.2,
        color: i % 4 === 0 ? '#fffaf0' : color,
      });
    }
  }

  function launchFireworkVolley() {
    const positions = [
      [state.width * 0.24, state.height * 0.22],
      [state.width * 0.76, state.height * 0.20],
      [state.width * 0.50, state.height * 0.15],
      [state.width * 0.34, state.height * 0.28],
      [state.width * 0.66, state.height * 0.26],
    ];
    positions.forEach(([fx, fy], idx) => {
      setTimeout(() => {
        launchFirework(fx, fy);
        musicBox.playSparkleChime();
      }, idx * 240);
    });
  }

  function launchRisingLantern(sender, message) {
    const metrics = getTreeMetrics();
    const targetYFrac = 0.26 + Math.random() * 0.52;
    const targetR = (0.05 + Math.pow(targetYFrac, 0.92) * 1.04) * 1.07;
    const targetAngle = -state.rotation + (Math.random() - 0.5) * 0.9; // Front-facing side

    risingLanterns.push({
      sender,
      message,
      startX: metrics.centerX + (Math.random() - 0.5) * 120,
      startY: state.height - 90,
      targetYFrac,
      targetR,
      targetAngle,
      progress: 0,
    });
  }

  /* =========================================================================
   * Drawing Helpers
   * ========================================================================= */
  function drawSkyAndAurora(theme) {
    const grad = ctx.createLinearGradient(0, 0, 0, state.height);
    grad.addColorStop(0, theme.skyTop);
    grad.addColorStop(0.58, theme.skyMid);
    grad.addColorStop(1, theme.skyBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, state.width, state.height);

    // Subtle organic aurora ribbons
    ctx.save();
    for (let band = 0; band < 2; band++) {
      const baseY = state.height * (0.16 + band * 0.08);
      const waveGrad = ctx.createLinearGradient(0, baseY - 70, 0, baseY + 110);
      waveGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
      waveGrad.addColorStop(0.5, band === 0 ? theme.auroraA : theme.auroraB);
      waveGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = waveGrad;
      ctx.beginPath();
      ctx.moveTo(0, baseY + 120);
      for (let x = 0; x <= state.width; x += 36) {
        const nx = x / state.width;
        const y =
          baseY +
          Math.sin(nx * 4.2 + state.time * 0.25 + band * 1.7) * 34 +
          Math.cos(nx * 7.5 - state.time * 0.18) * 16;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(state.width, baseY + 140);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Twinkling stars
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(state.time * s.speed + s.phase));
      ctx.fillStyle = `rgba(255, 249, 232, ${twinkle * 0.85})`;
      ctx.beginPath();
      ctx.arc(s.x * state.width, s.y * state.height, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawLandscapeAndCabin(theme, metrics) {
    const w = state.width;
    const h = state.height;
    const horizonY = metrics.baseY + 26;

    // Distant alpine ridge silhouette
    ctx.save();
    ctx.fillStyle = 'rgba(7, 22, 28, 0.72)';
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, horizonY - 22);
    ctx.quadraticCurveTo(w * 0.18, horizonY - 82, w * 0.36, horizonY - 26);
    ctx.quadraticCurveTo(w * 0.56, horizonY - 68, w * 0.74, horizonY - 30);
    ctx.quadraticCurveTo(w * 0.89, horizonY - 84, w, horizonY - 26);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Cozy distant winter cabin on the right slope
    if (w >= 560) {
      const cabinScale = w < 620 ? 0.68 : 1;
      const cx = w * (w < 620 ? 0.86 : 0.81);
      const cy = horizonY - 10 * cabinScale;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(cabinScale, cabinScale);
      // Cabin silhouette
      ctx.fillStyle = '#0c1b22';
      ctx.fillRect(-20, -16, 40, 22);
      // Snow-covered pitched roof
      ctx.beginPath();
      ctx.moveTo(-26, -14);
      ctx.lineTo(0, -32);
      ctx.lineTo(26, -14);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(226, 240, 246, 0.75)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-25, -14);
      ctx.lineTo(0, -32);
      ctx.lineTo(25, -14);
      ctx.stroke();

      // Chimney & rising warm smoke
      ctx.fillStyle = '#0c1b22';
      ctx.fillRect(9, -31, 6, 12);
      ctx.restore();

      if (Math.random() < 0.045) {
        smokePuffs.push({ x: cx + 12 * cabinScale, y: cy - 34 * cabinScale, r: 2.0 * cabinScale, alpha: 0.28 });
      }
      for (let i = smokePuffs.length - 1; i >= 0; i--) {
        const p = smokePuffs[i];
        p.y -= 0.28;
        p.x += Math.sin(state.time + p.y * 0.06) * 0.18 + 0.1;
        p.r += 0.055;
        p.alpha -= 0.0022;
        if (p.alpha <= 0) {
          smokePuffs.splice(i, 1);
        } else {
          ctx.fillStyle = `rgba(220, 232, 238, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Warm glowing cabin windows
      const flicker = 0.86 + 0.14 * Math.sin(state.time * 4.5);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(cabinScale, cabinScale);
      ctx.fillStyle = `rgba(255, 206, 120, ${flicker})`;
      ctx.shadowColor = 'rgba(255, 194, 92, 0.85)';
      ctx.shadowBlur = 10;
      ctx.fillRect(-12, -10, 7, 7);
      ctx.fillRect(4, -10, 7, 7);
      ctx.shadowBlur = 0;
      ctx.restore();
    }

    // Main snowy ground hill
    const snowGrad = ctx.createLinearGradient(0, horizonY - 24, 0, h);
    snowGrad.addColorStop(0, theme.snowHillTop);
    snowGrad.addColorStop(0.45, theme.snowHillBottom);
    snowGrad.addColorStop(1, '#314957');

    ctx.fillStyle = snowGrad;
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, horizonY + 14);
    ctx.quadraticCurveTo(w * 0.26, horizonY - 22, w * 0.5, horizonY - 6);
    ctx.quadraticCurveTo(w * 0.76, horizonY + 12, w, horizonY - 12);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Warm reflected tree-light pool on the snow
    const glowGrad = ctx.createRadialGradient(
      metrics.centerX,
      metrics.baseY + 26,
      10,
      metrics.centerX,
      metrics.baseY + 26,
      metrics.treeBaseRadius * 1.65
    );
    glowGrad.addColorStop(0, theme.groundGlow);
    glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glowGrad;
    ctx.beginPath();
    ctx.ellipse(
      metrics.centerX,
      metrics.baseY + 28,
      metrics.treeBaseRadius * 1.65,
      metrics.treeBaseRadius * 0.36,
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Subtle soft shadow under trunk
    ctx.fillStyle = 'rgba(4, 15, 22, 0.42)';
    ctx.beginPath();
    ctx.ellipse(
      metrics.centerX,
      metrics.baseY + 26,
      metrics.treeBaseRadius * 0.62,
      metrics.treeBaseRadius * 0.14,
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.restore();
  }

  function drawTrunk(metrics) {
    const trunkW = Math.max(16, metrics.treeBaseRadius * 0.14);
    const trunkH = Math.max(24, metrics.treeHeight * 0.09);
    const x = metrics.centerX - trunkW * 0.5;
    const y = metrics.baseY - 10;

    const grad = ctx.createLinearGradient(x, y, x + trunkW, y);
    grad.addColorStop(0, '#2a180f');
    grad.addColorStop(0.45, '#593622');
    grad.addColorStop(1, '#22120a');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(x, y, trunkW, trunkH + 10, 5);
    ctx.fill();
  }

  function drawGiftBoxes(metrics) {
    giftHitboxes = [];
    const baseY = metrics.baseY + 24;
    const giftScale = Math.max(0.74, Math.min(1, state.width / 440));
    const maxSpread = Math.min(metrics.treeBaseRadius * 0.90, state.width * 0.38, 155);
    const offsets = [-maxSpread * 0.94, -maxSpread * 0.36, maxSpread * 0.38, maxSpread * 0.94];
    const sizes = [
      [34 * giftScale, 28 * giftScale],
      [42 * giftScale, 32 * giftScale],
      [38 * giftScale, 30 * giftScale],
      [32 * giftScale, 26 * giftScale],
    ];

    GIFT_BLESSINGS.forEach((gift, idx) => {
      const [bw, bh] = sizes[idx];
      const isHovered = state.hoveredGiftIndex === idx;
      const bounce = isHovered ? -5 : Math.sin(state.time * 1.8 + idx) * 1.1;
      const gx = metrics.centerX + offsets[idx] - bw / 2;
      const gy = baseY - bh + (idx === 1 || idx === 2 ? 7 * giftScale : 0) + bounce;

      giftHitboxes.push({ x: gx - 10, y: gy - 14, w: bw + 20, h: bh + 24, index: idx });

      ctx.save();
      // Soft ground shadow
      ctx.fillStyle = 'rgba(4, 15, 22, 0.34)';
      ctx.beginPath();
      ctx.ellipse(gx + bw / 2, gy + bh + 2, bw * 0.58, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Box body
      const boxGrad = ctx.createLinearGradient(gx, gy, gx + bw, gy + bh);
      boxGrad.addColorStop(0, gift.boxColor);
      boxGrad.addColorStop(1, gift.boxDark);
      ctx.fillStyle = boxGrad;
      ctx.beginPath();
      ctx.roundRect(gx, gy, bw, bh, 4);
      ctx.fill();

      // Lid
      ctx.fillStyle = gift.boxColor;
      ctx.beginPath();
      ctx.roundRect(gx - 2, gy - 4, bw + 4, 8, 3);
      ctx.fill();

      // Vertical & horizontal ribbon
      ctx.fillStyle = gift.ribbon;
      ctx.fillRect(gx + bw * 0.5 - 3, gy - 4, 6, bh + 4);
      ctx.fillRect(gx, gy + bh * 0.45, bw, 4);

      // Ribbon bow loops
      ctx.strokeStyle = gift.ribbon;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(gx + bw * 0.5 - 6, gy - 7, 5.5, 3.2, -0.35, 0, Math.PI * 2);
      ctx.ellipse(gx + bw * 0.5 + 6, gy - 7, 5.5, 3.2, 0.35, 0, Math.PI * 2);
      ctx.stroke();

      if (isHovered) {
        ctx.strokeStyle = 'rgba(255, 244, 206, 0.9)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(gx - 4, gy - 6, bw + 8, bh + 10, 6);
        ctx.stroke();
      }
      ctx.restore();
    });
  }

  function drawTopStar(theme, metrics) {
    const x = metrics.centerX;
    const y = metrics.apexY - 4;
    const pulse = 1 + 0.09 * Math.sin(state.time * 2.8) + musicBox.pulse * 0.14;
    const outerR = Math.max(18, metrics.treeHeight * 0.044) * pulse;
    const innerR = outerR * 0.42;

    ctx.save();
    ctx.translate(x, y);

    // Volumetric warm halo
    const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, outerR * 3.8);
    halo.addColorStop(0, theme.starGlow);
    halo.addColorStop(0.4, 'rgba(244, 213, 141, 0.18)');
    halo.addColorStop(1, 'rgba(244, 213, 141, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, outerR * 3.8, 0, Math.PI * 2);
    ctx.fill();

    // Subtle rotating light rays
    ctx.save();
    ctx.rotate(state.time * 0.22);
    ctx.strokeStyle = 'rgba(255, 246, 214, 0.28)';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8;
      const rayLen = outerR * (i % 2 === 0 ? 2.5 : 1.7);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * rayLen, Math.sin(a) * rayLen);
      ctx.stroke();
    }
    ctx.restore();

    // 5-pointed faceted Bethlehem Star
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (Math.PI * i) / 5;
      const r = i % 2 === 0 ? outerR : innerR;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();

    const starGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, outerR);
    starGrad.addColorStop(0, '#ffffff');
    starGrad.addColorStop(0.55, theme.starCore);
    starGrad.addColorStop(1, '#e6b85c');
    ctx.fillStyle = starGrad;
    ctx.shadowColor = theme.starGlow;
    ctx.shadowBlur = 22;
    ctx.fill();
    ctx.restore();
  }

  function drawChristmasTree(theme, metrics) {
    const fov = 720;
    const renderItems = [];
    lanternHitboxes = [];

    const project = (angle, radiusNorm, yNorm) => {
      const a = angle + state.rotation;
      const rPx = radiusNorm * metrics.treeBaseRadius;
      const x3d = Math.cos(a) * rPx;
      const z3d = Math.sin(a) * rPx;
      const scale = fov / (fov + z3d + 160);
      const sx = metrics.centerX + x3d * scale;
      const sy = metrics.apexY + yNorm * metrics.treeHeight + z3d * 0.085;
      return { sx, sy, z: z3d, scale };
    };

    // 1. Pine foliage tufts
    for (let i = 0; i < foliage.length; i++) {
      const f = foliage[i];
      const p = project(f.angle, f.radius, f.y);
      renderItems.push({ type: 'foliage', z: p.z, sx: p.sx, sy: p.sy, scale: p.scale, item: f });
    }

    // 2. Spiral garland beads
    for (let i = 0; i < garlandPoints.length; i++) {
      const g = garlandPoints[i];
      const p = project(g.angle, g.radius, g.y);
      renderItems.push({ type: 'garland', z: p.z - 2, sx: p.sx, sy: p.sy, scale: p.scale, item: g });
    }

    // 3. Glass ornaments
    for (let i = 0; i < ornaments.length; i++) {
      const o = ornaments[i];
      const p = project(o.angle, o.radius, o.y);
      renderItems.push({ type: 'ornament', z: p.z - 4, sx: p.sx, sy: p.sy, scale: p.scale, item: o });
    }

    // 4. Twinkling fairy lights
    for (let i = 0; i < fairyLights.length; i++) {
      const l = fairyLights[i];
      const p = project(l.angle, l.radius, l.y);
      renderItems.push({ type: 'light', z: p.z - 6, sx: p.sx, sy: p.sy, scale: p.scale, item: l });
    }

    // 5. Interactive wish lanterns
    for (let i = 0; i < wishLanterns.length; i++) {
      const w = wishLanterns[i];
      const p = project(w.angle, w.radius, w.y);
      renderItems.push({ type: 'lantern', z: p.z - 10, sx: p.sx, sy: p.sy, scale: p.scale, item: w, idx: i });
    }

    // Depth sort: back (largest z) to front (smallest z)
    renderItems.sort((a, b) => b.z - a.z);

    const [dR, dG, dB] = theme.pineDark;
    const [lR, lG, lB] = theme.pineLight;
    const maxR = Math.max(1, metrics.treeBaseRadius);

    for (let i = 0; i < renderItems.length; i++) {
      const node = renderItems[i];
      const depthFactor = Math.max(0, Math.min(1, (maxR - node.z) / (2 * maxR)));

      if (node.type === 'foliage') {
        const f = node.item;
        const lit = 0.22 + depthFactor * 0.62 + f.shade * 0.2;
        const r = Math.round(dR + (lR - dR) * lit);
        const g = Math.round(dG + (lG - dG) * lit);
        const b = Math.round(dB + (lB - dB) * lit);
        const tuftW = (8.5 + f.y * 8.5) * f.size * node.scale;
        const tuftH = (5.2 + f.y * 4.5) * f.size * node.scale;

        ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
        ctx.beginPath();
        ctx.moveTo(node.sx, node.sy - tuftH * 0.6);
        ctx.lineTo(node.sx + tuftW * 0.72, node.sy + tuftH * 0.55);
        ctx.lineTo(node.sx, node.sy + tuftH * 0.22);
        ctx.lineTo(node.sx - tuftW * 0.72, node.sy + tuftH * 0.55);
        ctx.closePath();
        ctx.fill();

        if (f.snowDusted && depthFactor > 0.35) {
          ctx.fillStyle = theme.snowTip;
          ctx.beginPath();
          ctx.ellipse(node.sx, node.sy - tuftH * 0.2, tuftW * 0.36, tuftH * 0.22, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (node.type === 'garland') {
        const g = node.item;
        const shimmer = 0.55 + 0.45 * Math.sin(state.time * 3.1 + g.phase);
        const alpha = (0.25 + depthFactor * 0.75) * shimmer;
        const rad = g.size * node.scale;
        ctx.fillStyle = theme.garland;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(node.sx, node.sy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      } else if (node.type === 'ornament') {
        const o = node.item;
        const pulse = 1 + musicBox.pulse * 0.08 * Math.sin(o.phase + state.time * 4);
        const rad = o.size * node.scale * pulse;
        const color = theme.ornaments[o.colorIndex % theme.ornaments.length];

        // Bauble sphere
        ctx.globalAlpha = 0.45 + depthFactor * 0.55;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(node.sx, node.sy, rad, 0, Math.PI * 2);
        ctx.fill();

        // Specular highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.62)';
        ctx.beginPath();
        ctx.arc(node.sx - rad * 0.3, node.sy - rad * 0.3, rad * 0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      } else if (node.type === 'light') {
        const l = node.item;
        const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(state.time * l.speed + l.phase));
        const boost = 1 + musicBox.pulse * 0.35;
        const rad = l.size * node.scale * boost;
        const color = theme.lights[l.colorIndex % theme.lights.length];
        const alpha = (0.28 + depthFactor * 0.72) * twinkle;

        // Soft warm bokeh halo
        const glow = ctx.createRadialGradient(node.sx, node.sy, 0.2, node.sx, node.sy, rad * 4.2);
        glow.addColorStop(0, color);
        glow.addColorStop(1, 'rgba(255, 240, 200, 0)');
        ctx.globalAlpha = alpha * 0.68;
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(node.sx, node.sy, rad * 4.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = alpha;
        ctx.fillStyle = '#fffef8';
        ctx.beginPath();
        ctx.arc(node.sx, node.sy, rad * 0.72, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      } else if (node.type === 'lantern') {
        const w = node.item;
        const isHovered = state.hoveredWishIndex === node.idx;
        const sway = Math.sin(state.time * 2.2 + w.phase) * 2.5;
        const lx = node.sx + sway;
        const ly = node.sy;
        const r = (isHovered ? 9.5 : 7.5) * node.scale;

        if (depthFactor > 0.32) {
          lanternHitboxes.push({ x: lx, y: ly, r: r + 10, index: node.idx });
        }

        // Golden lantern aura
        const aura = ctx.createRadialGradient(lx, ly, 1, lx, ly, r * 3.6);
        aura.addColorStop(0, 'rgba(255, 224, 130, 0.85)');
        aura.addColorStop(0.5, 'rgba(244, 190, 88, 0.25)');
        aura.addColorStop(1, 'rgba(244, 190, 88, 0)');
        ctx.globalAlpha = 0.4 + depthFactor * 0.6;
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(lx, ly, r * 3.6, 0, Math.PI * 2);
        ctx.fill();

        // Diamond charm lantern
        ctx.fillStyle = isHovered ? '#ffffff' : '#ffe8a3';
        ctx.strokeStyle = '#d99838';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(lx, ly - r * 1.15);
        ctx.lineTo(lx + r * 0.82, ly);
        ctx.lineTo(lx, ly + r * 1.15);
        ctx.lineTo(lx - r * 0.82, ly);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
  }

  function updateAndDrawRisingLanterns(metrics) {
    for (let i = risingLanterns.length - 1; i >= 0; i--) {
      const rl = risingLanterns[i];
      rl.progress += 0.015;
      const ease = 1 - Math.pow(1 - Math.min(1, rl.progress), 3);

      const targetA = rl.targetAngle + state.rotation;
      const targetX = metrics.centerX + Math.cos(targetA) * rl.targetR * metrics.treeBaseRadius;
      const targetY = metrics.apexY + rl.targetYFrac * metrics.treeHeight;

      const x = rl.startX + (targetX - rl.startX) * ease + Math.sin(ease * Math.PI * 2) * 26 * (1 - ease);
      const y = rl.startY + (targetY - rl.startY) * ease;

      if (Math.random() < 0.6) {
        sparkles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 1.1,
          vy: 0.4 + Math.random() * 0.8,
          life: 0.9,
          decay: 0.03,
          size: 1.6 + Math.random() * 1.6,
          color: '#ffe59c',
        });
      }

      const aura = ctx.createRadialGradient(x, y, 2, x, y, 30);
      aura.addColorStop(0, 'rgba(255, 240, 180, 0.95)');
      aura.addColorStop(1, 'rgba(255, 210, 100, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(x, y, 30, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fff9df';
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fill();

      if (rl.progress >= 1) {
        savedWishes.push({ sender: rl.sender, message: rl.message });
        saveWishes(savedWishes);
        wishLanterns.push({
          sender: rl.sender,
          message: rl.message,
          angle: rl.targetAngle,
          radius: rl.targetR,
          y: rl.targetYFrac,
          phase: Math.random() * Math.PI * 2,
        });
        spawnSparkles(targetX, targetY, 34);
        musicBox.playCelebrationChord();
        showWishToast(rl.sender, rl.message);
        risingLanterns.splice(i, 1);
      }
    }
  }

  function updateAndDrawParticles() {
    // Sparkles
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const p = sparkles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.04;
      p.life -= p.decay;
      if (p.life <= 0) {
        sparkles.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fill();
    }

    // Fireworks
    for (let i = fireworks.length - 1; i >= 0; i--) {
      const p = fireworks[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.985;
      p.vy = p.vy * 0.985 + 0.032;
      p.life -= p.decay;
      if (p.life <= 0) {
        fireworks.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function updateAndDrawSnow() {
    const wind = (state.mouseX - 0.5) * 1.1;
    for (let i = 0; i < snowflakes.length; i++) {
      const s = snowflakes[i];
      s.y += s.vy * (state.heavySnow ? 1.05 : 0.72);
      s.x += s.vx + wind * (0.3 + s.depth) + Math.sin(state.time * s.swayFreq + s.phase) * s.swayAmp;

      if (s.y > state.height + 10) {
        s.y = -10;
        s.x = Math.random() * state.width;
      }
      if (s.x > state.width + 12) s.x = -12;
      if (s.x < -12) s.x = state.width + 12;

      if (s.depth > 0.78) {
        // Soft foreground bokeh flake
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 1.4);
        g.addColorStop(0, `rgba(255, 255, 255, ${s.alpha * 0.75})`);
        g.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 1.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = `rgba(244, 250, 255, ${s.alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  /* =========================================================================
   * Main Animation Loop
   * ========================================================================= */
  function render() {
    state.time += 0.016;
    musicBox.pulse *= 0.91;

    if (!state.isDragging) {
      state.rotation += state.angularVelocity;
      // Gently relax rotational speed back to calm ambient spin
      state.angularVelocity += (0.0026 - state.angularVelocity) * 0.03;
    }

    const theme = THEMES[state.themeKey];
    const metrics = getTreeMetrics();

    drawSkyAndAurora(theme);
    drawLandscapeAndCabin(theme, metrics);
    drawTrunk(metrics);
    drawChristmasTree(theme, metrics);
    drawTopStar(theme, metrics);
    drawGiftBoxes(metrics);
    updateAndDrawRisingLanterns(metrics);
    updateAndDrawParticles();
    updateAndDrawSnow();

    requestAnimationFrame(render);
  }

  /* =========================================================================
   * Hit Testing & Canvas Pointer Interactions
   * ========================================================================= */
  function hitTestGifts(x, y) {
    for (let i = 0; i < giftHitboxes.length; i++) {
      const b = giftHitboxes[i];
      if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
        return b.index;
      }
    }
    return -1;
  }

  function hitTestLanterns(x, y) {
    for (let i = lanternHitboxes.length - 1; i >= 0; i--) {
      const l = lanternHitboxes[i];
      const dx = x - l.x;
      const dy = y - l.y;
      if (dx * dx + dy * dy <= l.r * l.r) {
        return l.index;
      }
    }
    return -1;
  }

  function isInsideTreeCone(x, y) {
    const m = getTreeMetrics();
    if (y < m.apexY - 24 || y > m.baseY + 10) return false;
    const frac = Math.max(0, (y - m.apexY) / m.treeHeight);
    const halfW = 24 + frac * m.treeBaseRadius * 1.15;
    return Math.abs(x - m.centerX) <= halfW;
  }

  canvas.addEventListener('pointerdown', (e) => {
    state.isDragging = true;
    state.dragStartX = e.clientX;
    state.lastPointerX = e.clientX;
    state.pointerMoved = false;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    state.mouseX = e.clientX / Math.max(1, state.width);
    state.mouseY = e.clientY / Math.max(1, state.height);

    if (state.isDragging) {
      const dx = e.clientX - state.lastPointerX;
      state.lastPointerX = e.clientX;
      if (Math.abs(e.clientX - state.dragStartX) > 6) {
        state.pointerMoved = true;
      }
      state.rotation += dx * 0.0085;
      state.angularVelocity = dx * 0.004;
      hideHintOnce();
      return;
    }

    const giftIdx = hitTestGifts(e.clientX, e.clientY);
    const lanternIdx = hitTestLanterns(e.clientX, e.clientY);
    state.hoveredGiftIndex = giftIdx;
    state.hoveredWishIndex = lanternIdx;
    canvas.style.cursor = giftIdx !== -1 || lanternIdx !== -1 ? 'pointer' : 'grab';
  });

  canvas.addEventListener('pointerup', (e) => {
    state.isDragging = false;
    if (canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }

    if (state.pointerMoved) return;

    const giftIdx = hitTestGifts(e.clientX, e.clientY);
    if (giftIdx !== -1) {
      openGiftModal(giftIdx);
      spawnSparkles(e.clientX, e.clientY, 32);
      musicBox.playCelebrationChord();
      hideHintOnce();
      return;
    }

    const lanternIdx = hitTestLanterns(e.clientX, e.clientY);
    if (lanternIdx !== -1) {
      const w = wishLanterns[lanternIdx];
      showWishToast(w.sender, w.message);
      spawnSparkles(e.clientX, e.clientY, 20);
      musicBox.playSparkleChime();
      hideHintOnce();
      return;
    }

    if (isInsideTreeCone(e.clientX, e.clientY)) {
      spawnSparkles(e.clientX, e.clientY, 28);
      musicBox.playSparkleChime();
      hideHintOnce();
    } else if (e.clientY < state.height * 0.45) {
      launchFirework(e.clientX, e.clientY);
      musicBox.playSparkleChime();
    }
  });

  function hideHintOnce() {
    if (state.hintHidden) return;
    state.hintHidden = true;
    const hint = document.getElementById('interaction-hint');
    if (hint) hint.style.opacity = '0.42';
  }

  /* =========================================================================
   * UI Wiring: Themes, Music, Snow, Fireworks, Wishes, Gifts, Countdown
   * ========================================================================= */
  // Theme Switcher
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  document.querySelectorAll('[data-theme-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const choice = btn.getAttribute('data-theme-choice');
      if (!THEMES[choice]) return;
      state.themeKey = choice;
      document.body.setAttribute('data-theme', choice);
      if (themeColorMeta) themeColorMeta.setAttribute('content', THEMES[choice].skyTop);
      document.querySelectorAll('[data-theme-choice]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const m = getTreeMetrics();
      spawnSparkles(m.centerX, m.apexY, 30);
    });
  });

  // Music Toggle
  const btnMusic = document.getElementById('btn-music');
  const musicLabel = document.getElementById('music-label');
  btnMusic.addEventListener('click', () => {
    const playing = musicBox.toggle();
    btnMusic.setAttribute('aria-pressed', String(playing));
    musicLabel.textContent = playing ? 'Tắt Nhạc' : 'Bật Nhạc';
  });

  // Snow Intensity Toggle
  const btnSnow = document.getElementById('btn-snow');
  const snowLabel = document.getElementById('snow-label');
  btnSnow.addEventListener('click', () => {
    state.heavySnow = !state.heavySnow;
    btnSnow.setAttribute('aria-pressed', String(state.heavySnow));
    snowLabel.textContent = state.heavySnow ? 'Tuyết Dày' : 'Tuyết Nhẹ';
    buildSnowflakes();
  });

  // Fireworks Button
  document.getElementById('btn-fireworks').addEventListener('click', () => {
    launchFireworkVolley();
  });

  // Wish Toast
  const wishToast = document.getElementById('wish-toast');
  const wishToastAuthor = document.getElementById('wish-toast-author');
  const wishToastBody = document.getElementById('wish-toast-body');
  let toastTimeout = null;

  function showWishToast(author, message) {
    wishToastAuthor.textContent = `Đèn ước của ${author}`;
    wishToastBody.textContent = message;
    wishToast.hidden = false;
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      wishToast.hidden = true;
    }, 8500);
  }

  document.getElementById('wish-toast-close').addEventListener('click', () => {
    wishToast.hidden = true;
  });

  // Wish Modal
  const wishModal = document.getElementById('wish-modal');
  const wishForm = document.getElementById('wish-form');
  const inputRecipient = document.getElementById('input-recipient');
  const inputSender = document.getElementById('input-sender');
  const inputMessage = document.getElementById('input-message');
  const copyFeedback = document.getElementById('copy-feedback');

  document.getElementById('btn-open-wish').addEventListener('click', () => {
    copyFeedback.textContent = '';
    wishModal.hidden = false;
    if (window.innerWidth >= 760) {
      inputSender.focus();
    }
  });

  document.getElementById('wish-modal-close').addEventListener('click', () => {
    wishModal.hidden = true;
  });

  wishModal.addEventListener('click', (e) => {
    if (e.target === wishModal) wishModal.hidden = true;
  });

  document.querySelectorAll('.preset-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      inputMessage.value = chip.getAttribute('data-preset') || '';
    });
  });

  wishForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const recipient = inputRecipient.value.trim();
    const sender = inputSender.value.trim() || 'Người bí ẩn';
    const message = inputMessage.value.trim();
    if (!message) return;

    if (recipient) {
      document.getElementById('hero-title').textContent = `Giáng Sinh An Lành, ${recipient}`;
    }
    document.getElementById('hero-subtitle').textContent = `${message} — ${sender}`;

    wishModal.hidden = true;
    measureSafeBounds();
    launchRisingLantern(sender, message);
    inputMessage.value = '';
  });

  document.getElementById('btn-copy-link').addEventListener('click', async () => {
    const url = new URL(window.location.href);
    const to = inputRecipient.value.trim();
    const from = inputSender.value.trim();
    const msg = inputMessage.value.trim();

    if (to) url.searchParams.set('to', to);
    else url.searchParams.delete('to');
    if (from) url.searchParams.set('from', from);
    else url.searchParams.delete('from');
    if (msg) url.searchParams.set('msg', msg);
    else url.searchParams.delete('msg');

    try {
      await navigator.clipboard.writeText(url.toString());
      copyFeedback.textContent = 'Đã sao chép đường link thiệp Giáng Sinh!';
    } catch (_) {
      copyFeedback.textContent = url.toString();
    }
  });

  // Gift Modal
  const giftModal = document.getElementById('gift-modal');
  const giftBadge = document.getElementById('gift-badge');
  const giftTitle = document.getElementById('gift-modal-title');
  const giftQuote = document.getElementById('gift-quote');
  const giftMeta = document.getElementById('gift-meta');

  function openGiftModal(idx) {
    const gift = GIFT_BLESSINGS[idx % GIFT_BLESSINGS.length];
    giftBadge.textContent = gift.badge;
    giftTitle.textContent = gift.title;
    giftQuote.textContent = gift.quote;
    giftMeta.textContent = gift.meta;
    giftModal.hidden = false;
  }

  document.getElementById('gift-modal-close').addEventListener('click', () => {
    giftModal.hidden = true;
  });

  giftModal.addEventListener('click', (e) => {
    if (e.target === giftModal) giftModal.hidden = true;
  });

  document.getElementById('gift-ok-btn').addEventListener('click', () => {
    giftModal.hidden = true;
    launchFireworkVolley();
  });

  // Escape key closes modals
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      wishModal.hidden = true;
      giftModal.hidden = true;
      wishToast.hidden = true;
    }
  });

  // Live Christmas Countdown
  function updateCountdown() {
    const now = new Date();
    let targetYear = now.getFullYear();
    const christmasStart = new Date(targetYear, 11, 25, 0, 0, 0);
    const christmasEnd = new Date(targetYear, 11, 26, 0, 0, 0);

    const label = document.getElementById('countdown-label');
    const pad = (n) => String(n).padStart(2, '0');

    if (now >= christmasStart && now < christmasEnd) {
      label.textContent = 'Chính Thức Giáng Sinh!';
      document.getElementById('cd-days').textContent = '25';
      document.getElementById('cd-hours').textContent = '12';
      document.getElementById('cd-mins').textContent = '00';
      document.getElementById('cd-secs').textContent = '00';
      return;
    }

    if (now >= christmasEnd) {
      targetYear += 1;
    }
    const target = new Date(targetYear, 11, 25, 0, 0, 0);
    const diff = Math.max(0, target.getTime() - now.getTime());

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    label.textContent = `Đếm ngược Giáng Sinh ${targetYear}`;
    document.getElementById('cd-days').textContent = pad(days);
    document.getElementById('cd-hours').textContent = pad(hours);
    document.getElementById('cd-mins').textContent = pad(mins);
    document.getElementById('cd-secs').textContent = pad(secs);
  }

  /* =========================================================================
   * Resize & Initialization
   * ========================================================================= */
  function resize() {
    const vv = window.visualViewport;
    state.width = vv ? Math.round(vv.width) : window.innerWidth;
    state.height = vv ? Math.round(vv.height) : window.innerHeight;
    state.dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(state.width * state.dpr);
    canvas.height = Math.floor(state.height * state.dpr);
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);

    measureSafeBounds();
    buildStars();
    buildSnowflakes();
  }

  window.addEventListener('resize', resize);
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', resize);
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => measureSafeBounds());
  }

  applyUrlGreeting();
  resize();
  buildTree();
  updateCountdown();
  requestAnimationFrame(measureSafeBounds);
  setInterval(updateCountdown, 1000);
  requestAnimationFrame(render);
})();
