import { PROJECTS, PROJECTS_BY_ID } from '../data/projects.js';
import { createEl } from './utils.js';

export const ProjectsSection = {
  lastFocusedEl: null,

  init() {
    this.grid = document.getElementById('projectsGrid');
    this.filterBtns = document.querySelectorAll('.filter-btn');
    this.emptyState = document.getElementById('projectsEmpty');
    this.modal = document.getElementById('projectModal');
    this.modalContent = this.modal?.querySelector('.project-modal-content');
    this.statsElements = document.querySelectorAll('.projects-stat-number');

    if (!this.grid) return;

    this.renderCards();
    this.bindEvents();
    this.updateStats('all');
  },

  renderCards() {
    this.grid.textContent = '';

    PROJECTS.forEach((project) => {
      const imageChildren = [
        createEl('span', { className: 'project-category-badge', text: project.categoryLabel }),
      ];

      if (project.featured) {
        imageChildren.push(
          createEl('span', {
            className: 'project-featured-badge',
            children: [
              createEl('i', { className: 'fas fa-star', attrs: { 'aria-hidden': 'true' } }),
              document.createTextNode(' Featured'),
            ],
          })
        );
      }

      imageChildren.push(
        createEl('img', {
          className: 'project-img',
          attrs: {
            src: project.image,
            alt: project.imageAlt,
            width: 800,
            height: 450,
            loading: 'lazy',
            decoding: 'async',
          },
        }),
        createEl('button', {
          className: 'project-view-btn',
          attrs: {
            type: 'button',
            'aria-label': `Preview ${project.title} details`,
          },
          children: [
            createEl('i', { className: 'fas fa-eye', attrs: { 'aria-hidden': 'true' } }),
            createEl('span', { text: 'View' }),
          ],
        })
      );

      const imageWrap = createEl('div', {
        className: 'project-card-image',
        children: imageChildren,
      });

      const tagsWrap = createEl('div', {
        className: 'project-tech-tags',
        children: [
          ...project.cardTags.map((t) => createEl('span', { className: 'tech-tag', text: t })),
          project.extraTagsCount
            ? createEl('span', { className: 'tech-tag-more', text: `+${project.extraTagsCount}` })
            : null,
        ],
      });

      const linksChildren = [];
      if (project.github) {
        linksChildren.push(
          createEl('a', {
            className: 'project-link-icon',
            attrs: {
              href: project.github,
              target: '_blank',
              rel: 'noopener noreferrer',
              title: 'GitHub Repository',
              'aria-label': `${project.title} GitHub Repository`,
            },
            children: [createEl('i', { className: 'fab fa-github', attrs: { 'aria-hidden': 'true' } })],
          })
        );
      } else {
        linksChildren.push(
          createEl('span', {
            className: 'project-link-icon disabled',
            attrs: {
              title: 'Private Repository',
              'aria-label': 'Private Repository',
            },
            children: [createEl('i', { className: 'fab fa-github', attrs: { 'aria-hidden': 'true' } })],
          })
        );
      }

      if (project.live) {
        linksChildren.push(
          createEl('a', {
            className: 'project-link-icon live-demo-icon',
            attrs: {
              href: project.live,
              target: '_blank',
              rel: 'noopener noreferrer',
              title: 'Live Demo',
              'aria-label': `${project.title} Live Demo`,
            },
            children: [
              createEl('i', {
                className: 'fas fa-arrow-up-right-from-square',
                attrs: { 'aria-hidden': 'true' },
              }),
            ],
          })
        );
      }

      const footer = createEl('div', {
        className: 'project-card-footer',
        children: [
          createEl('div', { className: 'project-links-new', children: linksChildren }),
          createEl('button', {
            className: 'project-details-btn',
            attrs: {
              type: 'button',
              'data-project': project.id,
            },
            children: [
              createEl('i', { className: 'fas fa-eye', attrs: { 'aria-hidden': 'true' } }),
              document.createTextNode(' Details'),
            ],
          }),
        ],
      });

      const content = createEl('div', {
        className: 'project-card-content',
        children: [
          createEl('h3', { className: 'project-card-title', text: project.cardTitle }),
          createEl('p', { className: 'project-card-desc', text: project.cardDesc }),
          createEl('div', {
            className: 'project-tech-stack',
            children: [
              createEl('i', { className: 'fas fa-microchip', attrs: { 'aria-hidden': 'true' } }),
              createEl('span', { text: 'Technologies' }),
            ],
          }),
          tagsWrap,
          footer,
        ],
      });

      const card = createEl('article', {
        className: 'project-card-new',
        attrs: {
          'data-category': project.category,
          'data-featured': String(project.featured),
          'data-project': project.id,
        },
        children: [imageWrap, content],
      });

      this.grid.appendChild(card);
    });

    this.projectCards = this.grid.querySelectorAll('.project-card-new');
  },

  bindEvents() {
    this.filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => this.handleFilter(btn));
    });

    // Event delegation on cards grid (View button, Details button, or image click opens modal)
    this.grid.addEventListener('click', (e) => {
      // Allow external links (GitHub / Live Demo) to navigate normally
      if (e.target.closest('a.project-link-icon')) return;

      const trigger = e.target.closest('.project-details-btn, .project-view-btn, .project-card-image');
      if (!trigger) return;

      const card = trigger.closest('.project-card-new');
      if (card) {
        this.openModal(card.dataset.project, trigger);
      }
    });

    // Experience project links
    document.querySelectorAll('.exp-project-link').forEach((link) => {
      link.addEventListener('click', (e) => {
        const projectId = link.dataset.project;
        if (!projectId || !PROJECTS_BY_ID[projectId]) return;
        e.preventDefault();
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => this.openModal(projectId, link), 450);
      });
    });

    if (this.modal) {
      this.modal.querySelector('.project-modal-close')?.addEventListener('click', () => this.closeModal());
      this.modal.querySelector('.project-modal-overlay')?.addEventListener('click', () => this.closeModal());
    }

    document.addEventListener('keydown', (e) => {
      if (!this.modal?.classList.contains('active')) return;
      if (e.key === 'Escape') {
        this.closeModal();
      } else if (e.key === 'Tab') {
        this.trapFocus(e);
      }
    });
  },

  handleFilter(activeBtn) {
    this.filterBtns.forEach((btn) => {
      btn.classList.remove('active');
      btn.setAttribute('aria-pressed', 'false');
    });
    activeBtn.classList.add('active');
    activeBtn.setAttribute('aria-pressed', 'true');

    const filter = activeBtn.dataset.filter;
    let visibleCount = 0;

    this.projectCards.forEach((card) => {
      const shouldShow = filter === 'all' || card.dataset.category === filter;
      if (shouldShow) {
        card.style.display = 'flex';
        card.style.opacity = '0';
        card.style.transform = 'translateY(16px)';
        requestAnimationFrame(() => {
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, visibleCount * 70);
        });
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (this.emptyState) {
      this.emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
    }

    this.updateStats(filter);
  },

  updateStats(filter = 'all') {
    let projectCount = 0;
    const techCount = new Set();
    let liveCount = 0;
    let featuredCount = 0;

    PROJECTS.forEach((project) => {
      if (filter === 'all' || project.category === filter) {
        projectCount++;
        project.techStack.forEach((tech) => techCount.add(tech));
        if (project.live) liveCount++;
        if (project.featured) featuredCount++;
      }
    });

    if (this.statsElements.length >= 4) {
      this.animateStat(this.statsElements[0], projectCount);
      this.animateStat(this.statsElements[1], techCount.size);
      this.animateStat(this.statsElements[2], liveCount);
      this.animateStat(this.statsElements[3], featuredCount);
    }
  },

  animateStat(element, target) {
    const start = parseInt(element.textContent, 10) || 0;
    const duration = 450;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = String(Math.round(start + (target - start) * eased));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  },

  openModal(projectId, triggerEl = null) {
    const project = PROJECTS_BY_ID[projectId];
    if (!project || !this.modal) return;

    this.lastFocusedEl = triggerEl || document.activeElement;

    this.modal.querySelector('.project-modal-title').textContent = project.title;
    this.modal.querySelector('.modal-category-badge').textContent = project.categoryLabel;
    this.modal.querySelector('.project-modal-tagline').textContent = project.tagline;

    const featuredBadge = this.modal.querySelector('.modal-featured-badge');
    if (featuredBadge) {
      featuredBadge.style.display = project.featured ? 'inline-flex' : 'none';
    }

    const imageContainer = this.modal.querySelector('#modalImage');
    if (imageContainer) {
      imageContainer.textContent = '';
      if (project.image) {
        imageContainer.appendChild(
          createEl('img', {
            className: 'modal-project-img',
            attrs: {
              src: project.image,
              alt: project.imageAlt,
              decoding: 'async',
            },
          })
        );
      }
    }

    const overviewEl = this.modal.querySelector('#modalOverview');
    const problemEl = this.modal.querySelector('#modalProblem');
    const solutionEl = this.modal.querySelector('#modalSolution');
    const roleEl = this.modal.querySelector('#modalRole');

    if (overviewEl) overviewEl.textContent = project.overview;
    if (problemEl) problemEl.textContent = project.problem;
    if (solutionEl) solutionEl.textContent = project.solution;
    if (roleEl) roleEl.textContent = project.role;

    const techContainer = this.modal.querySelector('#modalTechStack');
    if (techContainer) {
      techContainer.textContent = '';
      project.techStack.forEach((tech) => {
        techContainer.appendChild(createEl('span', { className: 'tech-tag', text: tech }));
      });
    }

    const toolsContainer = this.modal.querySelector('#modalTools');
    if (toolsContainer) {
      toolsContainer.textContent = '';
      project.tools.forEach((tool) => {
        toolsContainer.appendChild(createEl('span', { className: 'tech-tag', text: tool }));
      });
    }

    const resultsContainer = this.modal.querySelector('#modalResults');
    if (resultsContainer) {
      resultsContainer.textContent = '';
      project.results.forEach((result) => {
        resultsContainer.appendChild(createEl('li', { text: result }));
      });
    }

    const githubBtn = this.modal.querySelector('#modalGithub');
    const liveBtn = this.modal.querySelector('#modalDemo');

    if (githubBtn) {
      githubBtn.href = project.github || '#';
      githubBtn.classList.toggle('disabled', !project.github);
      githubBtn.setAttribute('aria-disabled', String(!project.github));
    }

    if (liveBtn) {
      liveBtn.href = project.live || '#';
      liveBtn.classList.toggle('disabled', !project.live);
      liveBtn.setAttribute('aria-disabled', String(!project.live));
    }

    this.modal.classList.add('active');
    this.modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (this.modalContent) this.modalContent.scrollTop = 0;
    this.modal.querySelector('.project-modal-close')?.focus();
  },

  closeModal() {
    if (!this.modal) return;
    this.modal.classList.remove('active');
    this.modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (this.lastFocusedEl && typeof this.lastFocusedEl.focus === 'function') {
      this.lastFocusedEl.focus();
    }
  },

  trapFocus(e) {
    if (!this.modalContent) return;
    const focusables = this.modalContent.querySelectorAll(
      'a[href]:not(.disabled), button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  },
};

