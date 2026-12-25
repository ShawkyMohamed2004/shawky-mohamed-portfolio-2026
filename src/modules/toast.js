import { createEl } from './utils.js';

const ICON_MAP = {
  success: 'fa-circle-check',
  error: 'fa-circle-exclamation',
  info: 'fa-circle-info',
};

let hideTimer = null;
let removeTimer = null;

export const Toast = {
  show(type, message, duration = 4000) {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();
    clearTimeout(hideTimer);
    clearTimeout(removeTimer);

    const icon = createEl('i', {
      className: `fas ${ICON_MAP[type] || ICON_MAP.info}`,
      attrs: { 'aria-hidden': 'true' },
    });
    const text = createEl('span', { text: message });

    const toast = createEl('div', {
      className: `toast-notification toast-${type}`,
      attrs: { role: 'status', 'aria-live': 'polite' },
      children: [icon, text],
    });

    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    hideTimer = setTimeout(() => {
      toast.classList.remove('show');
      removeTimer = setTimeout(() => toast.remove(), 300);
    }, duration);
  },
};

