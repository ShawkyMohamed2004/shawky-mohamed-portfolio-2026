import { Toast } from './toast.js';

export const CVDownload = {
  cvPath: './cv/Shawky-Mohamed-Resume.pdf',

  init() {
    const buttons = document.querySelectorAll('#downloadCV, #downloadCV2');
    buttons.forEach((button) => {
      button.setAttribute('href', this.cvPath);
      button.setAttribute('download', 'Shawky-Mohamed-Resume.pdf');
      button.addEventListener('click', (e) => {
        // Ensure smooth download feedback while allowing native download attribute
        Toast.show('success', 'Downloading Shawky Mohamed Resume (PDF)...', 3000);
        if (!button.getAttribute('href') || button.getAttribute('href') === '#') {
          e.preventDefault();
          const link = document.createElement('a');
          link.href = this.cvPath;
          link.download = 'Shawky-Mohamed-Resume.pdf';
          document.body.appendChild(link);
          link.click();
          link.remove();
        }
      });
    });
  },
};

