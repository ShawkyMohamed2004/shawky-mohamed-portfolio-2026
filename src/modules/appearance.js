import modernImg from '../assets/images/personal/shawky-gradient-bg.webp';
import splitImg from '../assets/images/personal/shawky-event-conference.webp';
import narrativeImg from '../assets/images/personal/shawky-formal-suit.webp';
import { Theme } from './theme.js';
import { Cursor } from './cursor.js';

const LAYOUT_IMAGES = {
  modern: modernImg,
  split: splitImg,
  narrative: narrativeImg,
};

export const AppearanceSwitcher = {
  init() {
    this.wrapper = document.getElementById('appearanceSwitcher');
    this.toggle = document.getElementById('appearanceToggle');
    this.modal = document.getElementById('appearanceModal');
    if (!this.wrapper || !this.toggle || !this.modal) return;

    this.layoutBtns = document.querySelectorAll('.layout-btn');
    this.colorBtns = document.querySelectorAll('.color-btn');
    this.cursorBtns = document.querySelectorAll('.cursor-btn');
    this.profileImg = document.querySelector('.profile-img');

    this.toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleModal();
    });

    this.layoutBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const layout = e.currentTarget.dataset.layout;
        if (layout) this.switchLayout(layout, true);
      });
    });

    this.colorBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const color = e.currentTarget.dataset.color;
        if (color) this.switchColor(color);
      });
    });

    this.cursorBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const cursorStyle = e.currentTarget.dataset.cursor;
        if (cursorStyle) this.switchCursor(cursorStyle);
      });
    });

    const savedLayout = localStorage.getItem('layout') || 'modern';
    const savedColor = localStorage.getItem('accentColor') || '#00d4ff';
    const savedCursor = localStorage.getItem('cursorStyle') || 'ring';

    this.switchLayout(savedLayout, false);
    this.switchColor(savedColor);
    this.switchCursor(savedCursor);

    // Close on any click or touch tap outside the modal/toggle
    const handleOutside = (e) => {
      if (!this.modal.classList.contains('active')) return;
      if (!e.target.closest('#appearanceModal') && !e.target.closest('#appearanceToggle')) {
        this.closeModal();
      }
    };

    document.addEventListener('pointerdown', handleOutside, true);
    document.addEventListener('touchstart', handleOutside, { passive: true, capture: true });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal.classList.contains('active')) {
        this.closeModal();
        this.toggle.focus();
      }
    });
  },

  toggleModal() {
    const isOpen = this.modal.classList.toggle('active');
    this.toggle.setAttribute('aria-expanded', String(isOpen));
  },

  closeModal() {
    this.modal.classList.remove('active');
    this.toggle.setAttribute('aria-expanded', 'false');
  },

  switchLayout(layout, animate = true) {
    const valid = LAYOUT_IMAGES[layout] ? layout : 'modern';
    document.documentElement.setAttribute('data-layout', valid);
    localStorage.setItem('layout', valid);

    this.layoutBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.layout === valid);
    });

    if (this.profileImg && LAYOUT_IMAGES[valid]) {
      if (!animate) {
        this.profileImg.src = LAYOUT_IMAGES[valid];
      } else {
        this.profileImg.style.opacity = '0';
        this.profileImg.style.transform = 'scale(0.96)';
        setTimeout(() => {
          this.profileImg.src = LAYOUT_IMAGES[valid];
          requestAnimationFrame(() => {
            this.profileImg.style.opacity = '1';
            this.profileImg.style.transform = 'scale(1)';
          });
        }, 200);
      }
    }
  },

  switchColor(color) {
    Theme.setAccentColor(color);
    this.colorBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.color === color);
    });
  },

  switchCursor(cursorStyle) {
    Cursor.setStyle(cursorStyle);
    this.cursorBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cursor === cursorStyle);
    });
  },
};
