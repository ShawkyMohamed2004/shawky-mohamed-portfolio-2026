import { isDesktopCursorSupported, prefersReducedMotion } from './utils.js';

export const TiltAndMagnetic = {
  init() {
    if (!isDesktopCursorSupported() || prefersReducedMotion()) return;

    // 3D Tilt Cards (excluding orbiting tech-icons whose transform is driven by OrbitIcons)
    document.querySelectorAll('[data-tilt]:not(.tech-icon)').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(16px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    // 3D Photo Tilt (About section)
    const photo = document.querySelector('[data-tilt-photo]');
    if (photo) {
      let bounds = null;
      photo.addEventListener('mouseenter', () => {
        bounds = photo.getBoundingClientRect();
        photo.style.transition = 'none';
      });
      photo.addEventListener('mousemove', (e) => {
        if (!bounds) return;
        const x = e.clientX - bounds.left;
        const y = e.clientY - bounds.top;
        const rotateX = ((y - bounds.height / 2) / (bounds.height / 2)) * -12;
        const rotateY = ((x - bounds.width / 2) / (bounds.width / 2)) * 12;
        photo.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
      });
      photo.addEventListener('mouseleave', () => {
        bounds = null;
        photo.style.transition = 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)';
        photo.style.transform = '';
      });
    }

    // Magnetic Buttons
    document.querySelectorAll('.btn-primary, .btn-secondary').forEach((button) => {
      button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const distance = Math.hypot(x, y);
        const maxDistance = 80;
        if (distance < maxDistance) {
          const strength = (maxDistance - distance) / maxDistance;
          button.style.transform = `translate(${x * strength * 0.25}px, ${y * strength * 0.25}px)`;
        }
      });
      button.addEventListener('mouseleave', () => {
        button.style.transform = '';
      });
    });
  },
};

