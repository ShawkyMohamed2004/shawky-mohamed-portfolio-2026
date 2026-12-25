import { prefersReducedMotion } from './utils.js';

export const TypingAnimation = {
  init() {
    this.element = document.getElementById('roleText');
    if (!this.element) return;

    this.roles = ['Flutter Developer', 'Mobile App Developer', 'Software Engineer'];
    this.currentIndex = 0;
    this.currentText = '';
    this.isDeleting = false;
    this.typeSpeed = 95;
    this.deleteSpeed = 48;
    this.pauseTime = 2000;

    if (prefersReducedMotion()) {
      this.element.textContent = this.roles[0];
      return;
    }

    this.type();
  },

  type() {
    const currentRole = this.roles[this.currentIndex];
    this.currentText = this.isDeleting
      ? currentRole.substring(0, this.currentText.length - 1)
      : currentRole.substring(0, this.currentText.length + 1);

    this.element.textContent = this.currentText;

    let timeout = this.isDeleting ? this.deleteSpeed : this.typeSpeed;
    if (!this.isDeleting && this.currentText === currentRole) {
      timeout = this.pauseTime;
      this.isDeleting = true;
    } else if (this.isDeleting && this.currentText === '') {
      this.isDeleting = false;
      this.currentIndex = (this.currentIndex + 1) % this.roles.length;
      timeout = 450;
    }

    setTimeout(() => this.type(), timeout);
  },
};

