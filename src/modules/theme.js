export const Theme = {
  state: {
    theme: localStorage.getItem('theme') || 'dark',
    accentColor: localStorage.getItem('accentColor') || '#00d4ff',
  },

  init() {
    this.toggle = document.getElementById('themeToggle');
    this.setTheme(this.state.theme);
    this.applyAccentTokens(this.state.accentColor);

    if (this.toggle) {
      this.toggle.addEventListener('click', () => this.switchTheme());
    }
  },

  setTheme(theme) {
    this.state.theme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', this.state.theme);
    localStorage.setItem('theme', this.state.theme);
    this.applyAccentTokens(this.state.accentColor);
    if (this.toggle) {
      this.toggle.setAttribute(
        'aria-label',
        this.state.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      );
    }
  },

  switchTheme() {
    this.setTheme(this.state.theme === 'dark' ? 'light' : 'dark');
  },

  setAccentColor(color) {
    this.state.accentColor = color;
    localStorage.setItem('accentColor', color);
    this.applyAccentTokens(color);
  },

  /**
   * Computes readable accent tokens for both dark & light themes so
   * text on accent backgrounds and accent text on page backgrounds
   * always satisfy WCAG AA contrast.
   */
  applyAccentTokens(rawColor) {
    const isLight = this.state.theme === 'light';
    const isWhite = rawColor.toLowerCase() === '#ffffff';

    // Monochrome white preset becomes deep slate in light mode
    const effective = isLight && isWhite ? '#18181b' : rawColor;

    // Darken bright/neon colors slightly in light mode for crisp text contrast
    const rgb = this.hexToRgb(effective);
    const hsl = this.rgbToHsl(rgb.r, rgb.g, rgb.b);

    let readableHex = effective;
    if (isLight && !isWhite) {
      const adjustedL = Math.min(hsl.l, 38);
      const adjRgb = this.hslToRgb(hsl.h, Math.min(hsl.s, 90), adjustedL);
      readableHex = this.rgbToHex(adjRgb.r, adjRgb.g, adjRgb.b);
    }

    const activeRgb = this.hexToRgb(readableHex);
    const secondary = this.getSecondaryColor(readableHex);
    const contrastText = this.getContrastText(activeRgb);

    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--accent-color', readableHex);
    rootStyle.setProperty('--accent-secondary', secondary);
    rootStyle.setProperty('--accent-rgb', `${activeRgb.r}, ${activeRgb.g}, ${activeRgb.b}`);
    rootStyle.setProperty(
      '--accent-glow',
      `rgba(${activeRgb.r}, ${activeRgb.g}, ${activeRgb.b}, ${isLight ? 0.22 : 0.4})`
    );
    rootStyle.setProperty('--on-accent', contrastText);

    this.updateLogoColors(readableHex, secondary);
  },

  updateLogoColors(primary, secondary) {
    document.querySelectorAll('.gradient-start').forEach((el) => {
      el.style.stopColor = primary;
    });
    document.querySelectorAll('.gradient-end').forEach((el) => {
      el.style.stopColor = secondary;
    });
  },

  getContrastText({ r, g, b }) {
    // Relative luminance (WCAG 2.1)
    const toLinear = (c) => {
      const s = c / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    const luminance = 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
    return luminance > 0.36 ? '#0a0a0f' : '#ffffff';
  },

  getSecondaryColor(hex) {
    const rgb = this.hexToRgb(hex);
    const hsl = this.rgbToHsl(rgb.r, rgb.g, rgb.b);
    hsl.h = (hsl.h + 30) % 360;
    const newRgb = this.hslToRgb(hsl.h, hsl.s, hsl.l);
    return this.rgbToHex(newRgb.r, newRgb.g, newRgb.b);
  },

  hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : { r: 0, g: 212, b: 255 };
  },

  rgbToHsl(r, g, b) {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r:
          h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
          break;
        case g:
          h = ((b - r) / d + 2) / 6;
          break;
        case b:
          h = ((r - g) / d + 4) / 6;
          break;
      }
    }

    return { h: h * 360, s: s * 100, l: l * 100 };
  },

  hslToRgb(h, s, l) {
    h /= 360;
    s /= 100;
    l /= 100;
    let r;
    let g;
    let b;

    if (s === 0) {
      r = g = b = l;
    } else {
      const hue2rgb = (p, q, t) => {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1 / 6) return p + (q - p) * 6 * t;
        if (t < 1 / 2) return q;
        if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
        return p;
      };
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      r = hue2rgb(p, q, h + 1 / 3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1 / 3);
    }

    return {
      r: Math.round(r * 255),
      g: Math.round(g * 255),
      b: Math.round(b * 255),
    };
  },

  rgbToHex(r, g, b) {
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  },
};

