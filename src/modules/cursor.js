import { isDesktopCursorSupported } from './utils.js';

export const Cursor = {
  cursor: null,
  dot: null,
  ring: null,
  isActive: false,
  initialized: false,
  cursorX: -100,
  cursorY: -100,
  style: localStorage.getItem('cursorStyle') || 'ring',
  lastTrailTime: 0,
  trailInterval: 10,
  trail: [],
  trailLimit: 24,
  boundHandlers: null,

  init() {
    this.cursor = document.getElementById('cursor');
    if (!this.cursor) return;

    this.dot = this.cursor.querySelector('.cursor-dot');
    this.ring = this.cursor.querySelector('.cursor-ring');
    if (!this.dot || !this.ring) return;

    this.initialized = true;
    this.setStyle(this.style);

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    pointerQuery.addEventListener('change', () => this.syncState());
    window.addEventListener('resize', () => this.syncState(), { passive: true });
  },

  setStyle(cursorStyle) {
    const allowed = ['ring', 'diamond', 'cross', 'triangle', 'none'];
    this.style = allowed.includes(cursorStyle) ? cursorStyle : 'ring';
    document.body.setAttribute('data-cursor', this.style);
    localStorage.setItem('cursorStyle', this.style);
    this.syncState();
  },

  syncState() {
    if (!this.initialized || !this.cursor || !this.dot || !this.ring) {
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    const shouldEnable = isDesktopCursorSupported() && this.style !== 'none';
    if (shouldEnable && !this.isActive) {
      this.enable();
    } else if (!shouldEnable && this.isActive) {
      this.disable();
    } else if (!shouldEnable) {
      document.documentElement.classList.remove('has-custom-cursor');
      this.cursor.style.display = 'none';
    }
  },

  enable() {
    if (!this.cursor || !this.dot || !this.ring) return;

    this.isActive = true;
    this.cursor.style.display = 'block';
    document.documentElement.classList.add('has-custom-cursor');

    if (!this.boundHandlers) {
      this.boundHandlers = {
        mousemove: (e) => this.onMouseMove(e),
        mouseenter: () => this.show(),
        mouseleave: () => this.hide(),
        mouseover: (e) => {
          const interactive = e.target.closest(
            'a, button, .project-card-new, .service-card-new, .skills-column, input, textarea'
          );
          document.body.classList.toggle('hovering', Boolean(interactive));
        },
      };
      document.addEventListener('mousemove', this.boundHandlers.mousemove, { passive: true });
      document.addEventListener('mouseenter', this.boundHandlers.mouseenter);
      document.addEventListener('mouseleave', this.boundHandlers.mouseleave);
      document.addEventListener('mouseover', this.boundHandlers.mouseover, { passive: true });
    }
  },

  disable() {
    this.isActive = false;
    document.documentElement.classList.remove('has-custom-cursor');
    document.body.classList.remove('hovering');
    if (this.cursor) {
      this.cursor.style.display = 'none';
      this.cursor.style.opacity = '0';
    }

    if (this.boundHandlers) {
      document.removeEventListener('mousemove', this.boundHandlers.mousemove);
      document.removeEventListener('mouseenter', this.boundHandlers.mouseenter);
      document.removeEventListener('mouseleave', this.boundHandlers.mouseleave);
      document.removeEventListener('mouseover', this.boundHandlers.mouseover);
      this.boundHandlers = null;
    }

    this.trail.forEach((p) => p.remove());
    this.trail = [];
  },

  onMouseMove(e) {
    if (!this.isActive) return;

    this.cursorX = e.clientX;
    this.cursorY = e.clientY;
    this.cursor.style.opacity = '1';

    // Direct 0ms positioning on the outer fixed wrapper — inner shapes scale/rotate around exact center
    this.cursor.style.transform = `translate3d(${this.cursorX}px, ${this.cursorY}px, 0)`;

    const now = performance.now();
    if (now - this.lastTrailTime > this.trailInterval) {
      this.addTrailParticle(this.cursorX, this.cursorY);
      this.lastTrailTime = now;
    }
  },

  addTrailParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'cursor-trail-dot';
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    document.body.appendChild(particle);

    this.trail.push(particle);
    if (this.trail.length > this.trailLimit) {
      const old = this.trail.shift();
      if (old) old.remove();
    }

    setTimeout(() => {
      particle.style.opacity = '0';
      particle.style.transform = 'translate(-50%, -50%) scale(0.25)';
    }, 90);

    setTimeout(() => {
      particle.remove();
      const idx = this.trail.indexOf(particle);
      if (idx > -1) this.trail.splice(idx, 1);
    }, 360);
  },

  show() {
    if (this.isActive && this.cursor) this.cursor.style.opacity = '1';
  },

  hide() {
    if (this.cursor) this.cursor.style.opacity = '0';
  },
};
