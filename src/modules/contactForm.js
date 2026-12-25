import { Toast } from './toast.js';

export const ContactForm = {
  publicKey: 'r7UOn78Ds-u0eFKte',
  serviceId: 'service_nrvwdmo',
  templateId: 'template_qwz2o6j',
  initialized: false,

  init() {
    this.form = document.getElementById('contactForm');
    if (!this.form) return;
    this.form.addEventListener('submit', (e) => this.onSubmit(e));
  },

  ensureEmailJS() {
    if (!this.initialized && typeof window.emailjs !== 'undefined') {
      window.emailjs.init(this.publicKey);
      this.initialized = true;
    }
    return typeof window.emailjs !== 'undefined';
  },

  async onSubmit(e) {
    e.preventDefault();

    const submitBtn = this.form.querySelector('.btn-send-message');
    if (!submitBtn) return;

    const originalChildren = Array.from(submitBtn.childNodes);
    submitBtn.textContent = '';
    const spinner = document.createElement('i');
    spinner.className = 'fas fa-spinner fa-spin';
    spinner.setAttribute('aria-hidden', 'true');
    submitBtn.appendChild(spinner);
    submitBtn.appendChild(document.createTextNode(' Sending...'));
    submitBtn.disabled = true;

    const formData = new FormData(this.form);
    const timeString = new Date().toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });

    const data = {
      from_name: formData.get('name'),
      from_email: formData.get('email'),
      subject: formData.get('subject') || 'Portfolio Contact',
      message: formData.get('message'),
      time: timeString,
    };

    try {
      if (!this.ensureEmailJS()) {
        throw new Error('EmailJS SDK is not loaded');
      }
      await window.emailjs.send(this.serviceId, this.templateId, data);
      Toast.show('success', "Message sent successfully! I'll get back to you soon.");
      this.form.reset();
    } catch (error) {
      console.error('EmailJS Error:', error);
      Toast.show('error', 'Failed to send message. Please try WhatsApp instead.');
    } finally {
      submitBtn.textContent = '';
      originalChildren.forEach((node) => submitBtn.appendChild(node));
      submitBtn.disabled = false;
    }
  },
};

