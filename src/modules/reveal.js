import { prefersReducedMotion, isDesktopCursorSupported } from './utils.js';

export const ScrollReveal = {
  init() {
    const targets = document.querySelectorAll(
      '.section-header, .about-photo-side, .about-text-side > *, ' +
        '.skills-column, .project-card-new, .exp-card, .timeline-item, ' +
        '.service-card-new, .contact-info-column, .contact-form-column'
    );

    if (!targets.length) return;

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.04,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('is-visible');
      } else {
        el.classList.add('reveal-item');
        observer.observe(el);
      }
    });

    // Subtle hero orb parallax on desktop only
    if (isDesktopCursorSupported()) {
      const heroOrbs = document.querySelectorAll('.hero-orb');
      const heroGrid = document.querySelector('.hero-grid');
      if (heroOrbs.length || heroGrid) {
        let ticking = false;
        window.addEventListener(
          'scroll',
          () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
              const scrolled = window.scrollY;
              if (scrolled < window.innerHeight * 1.2) {
                heroOrbs.forEach((orb, idx) => {
                  orb.style.transform = `translate3d(0, ${scrolled * (0.2 + idx * 0.08)}px, 0)`;
                });
                if (heroGrid) {
                  heroGrid.style.transform = `translate3d(0, ${scrolled * 0.15}px, 0)`;
                }
              }
              ticking = false;
            });
          },
          { passive: true }
        );
      }
    }
  },
};

