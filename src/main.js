import './styles/main.css';

import { Theme } from './modules/theme.js';
import { Cursor } from './modules/cursor.js';
import { AppearanceSwitcher } from './modules/appearance.js';
import { Navigation } from './modules/navigation.js';
import { TypingAnimation } from './modules/typing.js';
import { ScrollReveal } from './modules/reveal.js';
import { TiltAndMagnetic } from './modules/tilt.js';
import { StatsCounter } from './modules/statsCounter.js';
import { ProjectsSection } from './modules/projects.js';
import { ContactForm } from './modules/contactForm.js';
import { LogoAnimation } from './modules/logoAnimation.js';
import { CVDownload } from './modules/cvDownload.js';
import { BackToTop } from './modules/backToTop.js';
import { OrbitIcons } from './modules/orbit.js';

document.addEventListener('DOMContentLoaded', () => {
  Theme.init();
  Cursor.init();
  AppearanceSwitcher.init();
  Navigation.init();
  TypingAnimation.init();
  OrbitIcons.init();
  ScrollReveal.init();
  TiltAndMagnetic.init();
  StatsCounter.init();
  ProjectsSection.init();
  ContactForm.init();
  LogoAnimation.init();
  CVDownload.init();
  BackToTop.init();
});
