import { prefersReducedMotion } from './utils.js';

/**
 * Atomic Orbital Choreography for the 7 Hero tech icons across all devices:
 * 1. Calm orbital revolution around the portrait (~34s per turn)
 * 2. 2-second steady pause after each full revolution
 * 3. Two-phase curved atomic cross-swap:
 *    - Phase A (Polar Flip): Top <-> Bottom & Left <-> Right
 *    - Phase B (Cross-Axis Flip): Side <-> Top/Bottom
 * 4. Smoothly resumes gentle orbital rotation
 */
export const OrbitIcons = {
  container: null,
  heroImage: null,
  icons: [],
  rafId: null,
  lastTime: 0,

  // Calm revolution (~34s per full 2π turn)
  angularSpeed: (Math.PI * 2) / 34,
  baseAngle: 0,
  targetTurnAngle: Math.PI * 2,

  // Current slot index (0..6) held by each icon[i]
  slots: [],
  state: 'ORBIT', // 'ORBIT' | 'HOLD' | 'SWAP_1' | 'PAUSE_MID' | 'SWAP_2'
  stateStart: 0,

  holdDuration: 2000,
  swap1Duration: 1100,
  midPauseDuration: 220,
  swap2Duration: 1100,

  fromPos: [],
  toPos: [],
  ctrlPos: [],

  init() {
    this.container = document.querySelector('.tech-icons');
    this.heroImage = document.querySelector('.hero-image');
    if (!this.container || !this.heroImage) return;

    this.icons = Array.from(this.container.querySelectorAll('.tech-icon'));
    const n = this.icons.length;
    if (!n) return;

    // 7 slots ordered clockwise starting from Top (-90deg)
    this.slots = Array.from({ length: n }, (_, i) => i);
    this.placeOrbitFrame();

    if (prefersReducedMotion()) return;

    this.lastTime = performance.now();
    const tick = (now) => {
      const dt = Math.min((now - this.lastTime) / 1000, 0.08);
      this.lastTime = now;

      if (!document.hidden) {
        this.update(now, dt);
      }
      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  },

  getRadii() {
    const rect = this.heroImage.getBoundingClientRect();
    const vw = window.innerWidth;
    const extraPad = vw < 640 ? 22 : vw < 1024 ? 30 : 40;
    return {
      rx: rect.width / 2 + extraPad,
      ry: rect.height / 2 + extraPad,
    };
  },

  getSlotXY(slotIdx, angleOffset, rx, ry) {
    const step = (Math.PI * 2) / this.icons.length;
    const angle = slotIdx * step - Math.PI / 2 + angleOffset;
    return {
      x: Math.cos(angle) * rx,
      y: Math.sin(angle) * ry,
    };
  },

  placeOrbitFrame() {
    const { rx, ry } = this.getRadii();
    if (!rx || !ry) return;

    this.icons.forEach((icon, i) => {
      const { x, y } = this.getSlotXY(this.slots[i], this.baseAngle, rx, ry);
      icon.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
    });
  },

  update(now, dt) {
    switch (this.state) {
      case 'ORBIT': {
        this.baseAngle += this.angularSpeed * dt;
        if (this.baseAngle >= this.targetTurnAngle) {
          this.baseAngle = this.targetTurnAngle;
          this.targetTurnAngle += Math.PI * 2;
          this.state = 'HOLD';
          this.stateStart = now;
        }
        this.placeOrbitFrame();
        break;
      }

      case 'HOLD': {
        this.placeOrbitFrame();
        if (now - this.stateStart >= this.holdDuration) {
          this.beginSwapPhase('SWAP_1', now);
        }
        break;
      }

      case 'SWAP_1': {
        const done = this.renderBezierSwap(now, this.swap1Duration);
        if (done) {
          this.setSwappingClass(false);
          this.state = 'PAUSE_MID';
          this.stateStart = now;
        }
        break;
      }

      case 'PAUSE_MID': {
        this.placeOrbitFrame();
        if (now - this.stateStart >= this.midPauseDuration) {
          this.beginSwapPhase('SWAP_2', now);
        }
        break;
      }

      case 'SWAP_2': {
        const done = this.renderBezierSwap(now, this.swap2Duration);
        if (done) {
          this.setSwappingClass(false);
          this.state = 'ORBIT';
        }
        break;
      }
    }
  },

  beginSwapPhase(phase, now) {
    this.state = phase;
    this.stateStart = now;
    this.setSwappingClass(true);

    const { rx, ry } = this.getRadii();
    const n = this.icons.length;

    // Snapshot starting coordinates for each icon before permuting slots
    this.fromPos = this.icons.map((_, i) => this.getSlotXY(this.slots[i], this.baseAngle, rx, ry));

    // Slot permutation maps:
    // SWAP_1: Polar flip (Top -> Bottom -> UpperLeft -> Top, Right <-> Left, LowerRight <-> LowerLeft)
    // SWAP_2: Cross-axis flip (Sides <-> Top/Bottom with randomized direction variation)
    const flip = Math.random() > 0.5;
    let slotMap;
    if (phase === 'SWAP_1') {
      slotMap = flip
        ? { 0: 3, 3: 6, 6: 0, 1: 5, 5: 1, 2: 4, 4: 2 }
        : { 0: 4, 4: 1, 1: 0, 2: 6, 6: 2, 3: 5, 5: 3 };
    } else {
      slotMap = flip
        ? { 1: 3, 3: 5, 5: 1, 0: 2, 2: 0, 6: 4, 4: 6 }
        : { 5: 0, 0: 2, 2: 5, 1: 4, 4: 1, 3: 6, 6: 3 };
    }

    this.slots = this.slots.map((s) => (slotMap[s] !== undefined ? slotMap[s] : s));
    this.toPos = this.icons.map((_, i) => this.getSlotXY(this.slots[i], this.baseAngle, rx, ry));

    // Curved atomic Bezier control points arching cleanly around the portrait
    const maxW = Math.max(0, window.innerWidth / 2 - 26);
    this.ctrlPos = this.fromPos.map((p0, i) => {
      const p1 = this.toPos[i];
      const mx = (p0.x + p1.x) / 2;
      const my = (p0.y + p1.y) / 2;
      const dx = p1.x - p0.x;
      const dy = p1.y - p0.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const dir = i % 2 === 0 ? 1 : -1;
      const bulge = Math.min(rx * 0.48, 72) * dir;
      return {
        x: Math.max(-maxW, Math.min(maxW, mx + nx * bulge)),
        y: my + ny * bulge,
      };
    });
  },

  renderBezierSwap(now, duration) {
    const rawT = Math.min((now - this.stateStart) / duration, 1);
    const t = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;
    const inv = 1 - t;
    const scaleBoost = 1 + Math.sin(rawT * Math.PI) * 0.14;

    this.icons.forEach((icon, i) => {
      const p0 = this.fromPos[i];
      const pc = this.ctrlPos[i];
      const p1 = this.toPos[i];
      const x = inv * inv * p0.x + 2 * inv * t * pc.x + t * t * p1.x;
      const y = inv * inv * p0.y + 2 * inv * t * pc.y + t * t * p1.y;
      icon.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scaleBoost.toFixed(3)})`;
    });

    return rawT >= 1;
  },

  setSwappingClass(active) {
    this.icons.forEach((icon) => icon.classList.toggle('is-swapping', active));
  },
};
