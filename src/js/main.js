/* ==========================================================================
   OrbitX — Main Interactive Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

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

  // 2. Scroll Reveal Observer
  const revealItems = document.querySelectorAll('.reveal');
  if (revealItems.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }

  // 3. Subtle Mouse Parallax on Hero Illustrations
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroCanvas = document.querySelector('.hero-canvas');
  const parallaxLayers = document.querySelectorAll('[data-parallax]');

  if (heroCanvas && parallaxLayers.length > 0 && !prefersReducedMotion) {
    heroCanvas.addEventListener('mousemove', (e) => {
      const rect = heroCanvas.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;

      parallaxLayers.forEach((layer) => {
        const depth = parseFloat(layer.getAttribute('data-parallax')) || 12;
        const moveX = relX * depth;
        const moveY = relY * depth;
        layer.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
      });
    });

    heroCanvas.addEventListener('mouseleave', () => {
      parallaxLayers.forEach((layer) => {
        layer.style.transform = '';
      });
    });
  }

  // 4. Mission Status Filter Tabs
  const filterButtons = document.querySelectorAll('[data-mission-filter]');
  const missionCards = document.querySelectorAll('[data-mission-status]');

  if (filterButtons.length > 0 && missionCards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-mission-filter');

        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        missionCards.forEach((card) => {
          const status = card.getAttribute('data-mission-status');
          if (filter === 'all' || filter === status) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // 5. Contact Form Submission Handler
  const contactForm = document.getElementById('orbitx-contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = contactForm.querySelector('#full-name');
      const sender = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'Partner';
      formStatus.textContent = `Transmission received, ${sender}. Our orbital systems team will respond within 24 hours.`;
      formStatus.style.display = 'block';
      contactForm.reset();
    });
  }
});
