import { prefersReducedMotion } from './utils.js';

export const StatsCounter = {
  init() {
    this.stats = document.querySelectorAll('.stat-number');
    this.animated = false;
    if (!this.stats.length || prefersReducedMotion()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && !this.animated) {
          this.animated = true;
          this.animateStats();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    this.stats.forEach((stat) => observer.observe(stat));
  },

  animateStats() {
    this.stats.forEach((stat) => {
      const originalText = stat.textContent.trim();
      const hasPlus = originalText.includes('+');
      const target = parseInt(originalText.replace(/[^0-9]/g, ''), 10);
      if (Number.isNaN(target)) return;

      const duration = 600;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = Math.round(target * eased);
        stat.textContent = `${val}${hasPlus ? '+' : ''}`;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          stat.textContent = `${target}${hasPlus ? '+' : ''}`;
        }
      };

      requestAnimationFrame(step);
    });
  },
};

