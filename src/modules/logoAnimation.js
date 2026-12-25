export const LogoAnimation = {
  init() {
    this.logoContainer = document.querySelector('.nav-logo');
    if (!this.logoContainer) return;

    this.logoContainer.addEventListener('click', (e) => {
      const hero = document.querySelector('#hero');
      if (hero) {
        e.preventDefault();
        hero.scrollIntoView({ behavior: 'smooth' });
      }
    });
  },
};
