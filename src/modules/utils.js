export function isDesktopCursorSupported() {
  return (
    window.innerWidth >= 1024 &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches
  );
}

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Safely create a DOM element without raw HTML interpolation.
 */
export function createEl(tag, { className, text, attrs, children } = {}) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined && text !== null) el.textContent = String(text);
  if (attrs) {
    for (const [key, value] of Object.entries(attrs)) {
      if (value !== undefined && value !== null) {
        el.setAttribute(key, String(value));
      }
    }
  }
  if (children) {
    for (const child of children) {
      if (child) el.appendChild(child);
    }
  }
  return el;
}
