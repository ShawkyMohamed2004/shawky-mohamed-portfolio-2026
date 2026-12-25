export const Navigation = {
  init() {
    this.nav = document.getElementById('nav');
    if (!this.nav) return;

    this.links = document.querySelectorAll('.nav-link');
    this.sections = document.querySelectorAll('.section');
    this.hamburger = document.getElementById('hamburger');
    this.mobileMenu = document.getElementById('mobileMenu');
    this.mobileLinks = document.querySelectorAll('.mobile-menu-link, .mobile-hire-me');

    this.links.forEach((link) => {
      link.addEventListener('click', (e) => this.smoothScroll(e));
    });

    if (this.hamburger && this.mobileMenu) {
      this.hamburger.addEventListener('click', () => this.toggleMobileMenu());

      this.mobileLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
          this.smoothScroll(e);
          this.closeMobileMenu();
        });
      });

      document.addEventListener('click', (e) => {
        if (
          this.mobileMenu.classList.contains('active') &&
          !e.target.closest('#mobileMenu') &&
          !e.target.closest('#hamburger')
        ) {
          this.closeMobileMenu();
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.mobileMenu.classList.contains('active')) {
          this.closeMobileMenu();
          this.hamburger.focus();
        }
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024 && this.mobileMenu.classList.contains('active')) {
          this.closeMobileMenu();
        }
      });
    }

    window.addEventListener('scroll', () => this.onScroll(), { passive: true });
    this.onScroll();
  },

  toggleMobileMenu() {
    if (this.mobileMenu.classList.contains('active')) {
      this.closeMobileMenu();
    } else {
      this.openMobileMenu();
    }
  },

  openMobileMenu() {
    this.mobileMenu.classList.add('active');
    this.hamburger.classList.add('active');
    this.hamburger.setAttribute('aria-expanded', 'true');
    this.mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  },

  closeMobileMenu() {
    if (!this.mobileMenu || !this.hamburger) return;
    this.mobileMenu.classList.remove('active');
    this.hamburger.classList.remove('active');
    this.hamburger.setAttribute('aria-expanded', 'false');
    this.mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  },

  smoothScroll(e) {
    const link = e.target.closest('a');
    if (!link) return;
    const targetId = link.getAttribute('href');
    if (!targetId || !targetId.startsWith('#')) return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    const offsetTop = target.offsetTop - 76;
    window.scrollTo({
      top: Math.max(0, offsetTop),
      behavior: 'smooth',
    });
  },

  onScroll() {
    if (window.scrollY > 40) {
      this.nav.classList.add('scrolled');
    } else {
      this.nav.classList.remove('scrolled');
    }

    let current = '';
    const scrollPos = window.scrollY + 140;

    this.sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute('id') || '';
      }
    });

    this.links.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  },
};

