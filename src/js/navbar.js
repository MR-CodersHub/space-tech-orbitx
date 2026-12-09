/* ==========================================================================
   OrbitX — Shared Reusable Navbar, Dark/Light Mode & RTL Toggle
   ========================================================================== */

(function initOrbitXNavbar() {
  const isInPages = window.location.pathname.replace(/\\/g, '/').includes('/pages/');
  const rootPrefix = isInPages ? '../' : '';
  const pagesPrefix = isInPages ? '' : 'pages/';
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';

  // Apply saved or system Theme immediately
  const savedTheme = localStorage.getItem('orbitx-theme');
  const systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (systemDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', initialTheme);

  // Apply saved RTL/LTR direction immediately
  const savedDir = localStorage.getItem('orbitx-dir') || 'ltr';
  document.documentElement.setAttribute('dir', savedDir);

  function renderNavbar() {
    const mount = document.getElementById('site-navbar');
    if (!mount) return;

    const links = [
      { label: 'Home', href: `${rootPrefix}index.html`, match: ['index.html', ''] },
      { label: 'Orbital Mesh', href: `${pagesPrefix}home-2.html`, match: ['home-2.html'] },
      { label: 'About', href: `${pagesPrefix}about.html`, match: ['about.html'] },
      { label: 'Services', href: `${pagesPrefix}services.html`, match: ['services.html', 'service-details.html'] },
      { label: 'Pricing', href: `${pagesPrefix}pricing.html`, match: ['pricing.html'] },
      { label: 'Blog', href: `${pagesPrefix}blog.html`, match: ['blog.html', 'blog-details.html'] },
      { label: 'FAQ', href: `${pagesPrefix}FAQ.html`, match: ['FAQ.html'] },
      { label: 'Contact', href: `${pagesPrefix}contact.html`, match: ['contact.html'] },
    ];

    const navItemsHtml = links
      .map((item) => {
        const isActive = item.match.includes(currentFile) ? 'class="active"' : '';
        return `<a href="${item.href}" ${isActive}>${item.label}</a>`;
      })
      .join('');

    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const currentDir = document.documentElement.getAttribute('dir') || 'ltr';

    mount.innerHTML = `
      <header class="site-header">
        <div class="container nav-inner">
          <a href="${rootPrefix}index.html" class="brand-logo" aria-label="OrbitX Home">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M20 4C11.163 4 4 11.163 4 20s7.163 16 16 16c7.4 0 13.62-5.02 15.45-11.84" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
              <path d="M20 10c-5.523 0-10 4.477-10 10s4.477 10 10 10c4.4 0 8.13-2.84 9.47-6.78" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
              <circle cx="20" cy="20" r="3.6" fill="currentColor"/>
              <circle cx="33" cy="11" r="2.2" fill="currentColor"/>
            </svg>
            <span>ORBITX</span>
          </a>

          <nav class="nav-links" aria-label="Primary Navigation">
            ${navItemsHtml}
          </nav>

          <div class="nav-controls">
            <button id="theme-toggle-btn" class="nav-pill-btn" type="button" aria-label="Toggle dark or light mode">
              ${currentTheme === 'dark' ? 'LIGHT' : 'DARK'}
            </button>
            <button id="rtl-toggle-btn" class="nav-pill-btn" type="button" aria-label="Toggle RTL or LTR layout">
              ${currentDir === 'rtl' ? 'LTR' : 'RTL'}
            </button>
            <button class="nav-toggle" type="button" aria-label="Toggle navigation menu" aria-expanded="false">
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>
    `;

    // Wire Mobile Drawer
    const navToggle = mount.querySelector('.nav-toggle');
    const navLinks = mount.querySelector('.nav-links');
    if (navToggle && navLinks) {
      navToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
      });
      navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          navLinks.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Wire Theme Toggle
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const active = document.documentElement.getAttribute('data-theme');
        const next = active === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('orbitx-theme', next);
        themeBtn.textContent = next === 'dark' ? 'LIGHT' : 'DARK';
      });
    }

    // Wire RTL Toggle
    const rtlBtn = document.getElementById('rtl-toggle-btn');
    if (rtlBtn) {
      rtlBtn.addEventListener('click', () => {
        const active = document.documentElement.getAttribute('dir') || 'ltr';
        const next = active === 'rtl' ? 'ltr' : 'rtl';
        document.documentElement.setAttribute('dir', next);
        localStorage.setItem('orbitx-dir', next);
        rtlBtn.textContent = next === 'rtl' ? 'LTR' : 'RTL';
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderNavbar);
  } else {
    renderNavbar();
  }
})();
