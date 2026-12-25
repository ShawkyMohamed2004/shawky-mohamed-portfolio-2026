# Shawky Mohamed - Flutter Developer Portfolio

Modern, responsive portfolio showcasing mobile engineering work with Flutter, Dart, Firebase, Supabase, and Clean Architecture.

## Features

- **3 Distinct Portfolio Layouts** (`Modern / Centered`, `Split / Visual`, `Narrative / Timeline`), each with dedicated typography pairings and responsive visual structure.
- **Dark & Light Themes** with 8 WCAG-contrast-aware Accent Color presets.
- **Desktop Custom Cursor System** (`Ring` default, `Diamond`, `Crosshair`, `Cyber Arrow`, and `Off / System`), automatically disabled on mobile/touch devices.
- **Mobile-First Responsive Design** tested across `320px`–`1440px+`.
- **Single-Source Project Data** driving filterable cards, live stats, and an accessible modal dialog with focus trapping.
- **Vite Bundled & Optimized WebP Assets** (~95% image size reduction).

## Tech Stack

- **HTML5**, **Modular CSS3**, **ES Modules (JavaScript)**
- **Vite** (bundling, minification, cache busting)
- **EmailJS** (contact form delivery)
- **FontAwesome 6.5** & **Google Fonts** (`Space Grotesk`, `Plus Jakarta Sans`, `Sora`, `Inter`, `Outfit`, `DM Sans`)

## Project Structure

```text
portfolio-v2/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   ├── cv/
│   │   └── Shawky-Mohamed-Resume.pdf
│   ├── favicon.svg
│   ├── favicon.png
│   └── og-image.jpg
└── src/
    ├── main.js
    ├── data/
    │   └── projects.js
    ├── modules/
    │   ├── appearance.js
    │   ├── backToTop.js
    │   ├── contactForm.js
    │   ├── cursor.js
    │   ├── cvDownload.js
    │   ├── logoAnimation.js
    │   ├── navigation.js
    │   ├── projects.js
    │   ├── reveal.js
    │   ├── statsCounter.js
    │   ├── theme.js
    │   ├── tilt.js
    │   ├── toast.js
    │   └── typing.js
    ├── styles/
    │   ├── main.css
    │   ├── tokens.css
    │   ├── reset.css
    │   ├── typography.css
    │   ├── layout.css
    │   ├── animations.css
    │   ├── layouts.css
    │   ├── components/
    │   └── sections/
    └── assets/images/
```

## Quick Start

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Production build into dist/
npm run preview  # Preview production build locally
```

## Contact

- **Email:** eng.shawkymohamed@gmail.com
- **Phone / WhatsApp:** +20 128 566 0633
- **GitHub:** [ShawkyMohamed2004](https://github.com/ShawkyMohamed2004)
- **LinkedIn:** [shawky-mohamed-7804k](https://www.linkedin.com/in/shawky-mohamed-7804k)
