export const BackToTop = {
  init() {
    this.button = document.getElementById('backToTop');
    if (!this.button) return;

    window.addEventListener('scroll', () => this.onScroll(), { passive: true });
    this.button.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    this.onScroll();
  },

  onScroll() {
    this.button.classList.toggle('show', window.scrollY > 500);
  },
};

