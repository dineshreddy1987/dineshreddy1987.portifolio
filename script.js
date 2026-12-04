// Portfolio Interactions for Tiyyagura Dinesh Reddy

(function () {
  const htmlEl = document.documentElement;
  const themeSwitcher = document.getElementById('themeSwitcher');
  const themeMenuBtn = document.getElementById('themeMenuBtn');
  const themeMenu = document.getElementById('themeMenu');
  const activeThemeLabel = document.getElementById('activeThemeLabel');
  const themeOptions = document.querySelectorAll('.theme-option');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinksContainer = document.getElementById('navLinks');
  const navLinks = document.querySelectorAll('.nav-link');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const copyButtons = document.querySelectorAll('.copy-btn[data-copy]');
  const contactForm = document.getElementById('contactForm');
  const toastEl = document.getElementById('toast');
  const yearEl = document.getElementById('currentYear');

  // Modal Elements
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalBadge = document.getElementById('modalBadge');
  const modalTitle = document.getElementById('modalTitle');
  const modalSummary = document.getElementById('modalSummary');
  const modalList = document.getElementById('modalList');
  const modalStack = document.getElementById('modalStack');
  const viewProjectBtns = document.querySelectorAll('.view-project-btn');

  // Footer Year
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Theme Initialization & Multi-Theme Switcher
  const THEME_LABELS = {
    'studio-light': 'Studio Light',
    'midnight-indigo': 'Midnight Indigo',
    'obsidian-teal': 'Obsidian Teal',
    'warm-sand': 'Warm Sand'
  };

  function applyTheme(themeKey) {
    const validTheme = THEME_LABELS[themeKey] ? themeKey : 'studio-light';
    htmlEl.setAttribute('data-theme', validTheme);
    if (activeThemeLabel) {
      activeThemeLabel.textContent = THEME_LABELS[validTheme];
    }
    themeOptions.forEach((opt) => {
      const isSelected = opt.dataset.themeValue === validTheme;
      opt.classList.toggle('active', isSelected);
      opt.setAttribute('aria-selected', String(isSelected));
    });
    localStorage.setItem('portfolio-palette', validTheme);
  }

  const savedPalette = localStorage.getItem('portfolio-palette');
  applyTheme(savedPalette || 'studio-light');

  function closeThemeMenu() {
    if (!themeMenu || !themeMenuBtn) return;
    themeMenu.hidden = true;
    themeMenuBtn.setAttribute('aria-expanded', 'false');
  }

  if (themeMenuBtn && themeMenu) {
    themeMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = themeMenu.hidden;
      themeMenu.hidden = !willOpen;
      themeMenuBtn.setAttribute('aria-expanded', String(willOpen));
    });

    themeOptions.forEach((opt) => {
      opt.addEventListener('click', () => {
        applyTheme(opt.dataset.themeValue);
        closeThemeMenu();
      });
    });

    document.addEventListener('click', (e) => {
      if (themeSwitcher && !themeSwitcher.contains(e.target)) {
        closeThemeMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !themeMenu.hidden) {
        closeThemeMenu();
      }
    });
  }

  // Mobile Menu Toggle
  if (mobileMenuBtn && navLinksContainer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = navLinksContainer.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Project Category Filtering
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      projectCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !matches);
      });
    });
  });

  // Project Details Data (Strictly grounded in resume)
  const PROJECT_DETAILS = {
    'tourist-safety': {
      badge: 'Full-Stack & AI',
      badgeClass: 'badge-cyan',
      title: 'Smart Tourist Safety Monitoring & Incident Response',
      summary:
        'A tourist safety application designed to identify emergency situations in real time and coordinate automated incident response.',
      bullets: [
        'Developed a tourist safety application designed to identify emergency situations and support incident response.',
        'Contributed to audio event detection and speech recognition features for recognising signs of an emergency.',
        'Worked on location-based monitoring to track tourist safety.',
        'Incorporated automated emergency notifications into the incident response workflow.'
      ],
      stack: ['React', 'Node.js', 'Express.js', 'Python', 'MongoDB']
    },
    onboarding: {
      badge: 'ServiceNow Application',
      badgeClass: 'badge-amber',
      title: 'Employee Onboarding & Offboarding Management',
      summary:
        'An enterprise workflow application built on ServiceNow to standardize employee lifecycle transitions across departments.',
      bullets: [
        'Developed an application to manage employee onboarding, offboarding, and department-level tasks.',
        'Automated approvals, task assignments, and status updates using Flow Designer and Business Rules.',
        'Used reports and dashboards to monitor employee onboarding and offboarding activities.'
      ],
      stack: ['ServiceNow', 'Flow Designer', 'Business Rules', 'Reports & Dashboards']
    },
    'flight-booking': {
      badge: 'Python & OOP',
      badgeClass: 'badge-teal',
      title: 'Flight Ticket Booking System',
      summary:
        'A console-based flight reservation application built around Object-Oriented Programming and persistent file storage.',
      bullets: [
        'Developed a console-based application for flight search, ticket booking, and cancellation.',
        'Implemented user authentication and seat management.',
        'Applied file handling to store and manage booking information.'
      ],
      stack: ['Python', 'Object-Oriented Programming (OOP)', 'File Handling']
    },
    'expense-tracker': {
      badge: 'Training Project',
      badgeClass: 'badge-teal',
      title: 'Expense Tracker Application',
      summary:
        'Built during Python Programming and Data Structures Training using OOP principles and file-based data management.',
      bullets: [
        'Applied Python fundamentals, data structures, OOP, and file handling.',
        'Built an Expense Tracker application using file-based data management.'
      ],
      stack: ['Python', 'Data Structures', 'OOP', 'File Handling']
    }
  };

  function openProjectModal(projectId) {
    const data = PROJECT_DETAILS[projectId];
    if (!data || !modal) return;

    modalBadge.textContent = data.badge;
    modalBadge.className = `project-badge ${data.badgeClass}`;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;

    modalList.innerHTML = '';
    data.bullets.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalList.appendChild(li);
    });

    modalStack.innerHTML = '';
    data.stack.forEach((tech) => {
      const span = document.createElement('span');
      span.textContent = tech;
      modalStack.appendChild(span);
    });

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  viewProjectBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.dataset.project);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) {
      closeProjectModal();
    }
  });

  // Toast Helper
  let toastTimer;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2400);
  }

  // Copy to Clipboard
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
      } catch {
        showToast(`Ready to copy: ${text}`);
      }
    });
  });

  // Contact Form -> Compose Mailto
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const message = document.getElementById('senderMessage').value.trim();

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      );
      window.location.href = `mailto:dineshreddytiyyagura2005@gmail.com?subject=${subject}&body=${body}`;
      showToast('Opening your email client...');
    });
  }

  // Section-by-Section Navigation (Home-only at start, click to open sections)
  const sections = document.querySelectorAll('main > section[id]');
  const validSectionIds = new Set(Array.from(sections).map((s) => s.id));
  const revealEls = document.querySelectorAll('.reveal');

  function showSection(sectionId, pushHash = true) {
    const targetId = validSectionIds.has(sectionId) ? sectionId : 'hero';

    sections.forEach((section) => {
      const isTarget = section.id === targetId;
      section.classList.toggle('is-active', isTarget);
      if (isTarget) {
        section.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
      }
    });

    navLinks.forEach((link) => {
      const linkTarget = (link.getAttribute('href') || '').replace('#', '');
      link.classList.toggle('active', linkTarget === targetId);
    });

    if (navLinksContainer && mobileMenuBtn) {
      navLinksContainer.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }

    if (pushHash) {
      const targetHash = targetId === 'hero' ? '#hero' : `#${targetId}`;
      if (window.location.hash !== targetHash) {
        history.pushState(null, '', targetHash);
      }
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // Intercept all internal section anchor clicks
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const targetId = href === '#top' ? 'hero' : href.slice(1);
      if (validSectionIds.has(targetId)) {
        e.preventDefault();
        showSection(targetId, true);
      }
    });
  });

  // Handle browser back/forward hash navigation
  window.addEventListener('hashchange', () => {
    const hashId = window.location.hash.replace('#', '');
    showSection(validSectionIds.has(hashId) ? hashId : 'hero', false);
  });

  // Initialize: show Home ('hero') by default, or the requested hash if valid
  const initialHash = window.location.hash.replace('#', '');
  showSection(validSectionIds.has(initialHash) ? initialHash : 'hero', false);
})();
