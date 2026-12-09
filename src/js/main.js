/* ==========================================================================
   OrbitX — Core UI Behaviors (Scroll Reveal, Parallax, Filters, Accordions)
   ========================================================================== */

window.bindOrbitXAccordions = function bindOrbitXAccordions(root = document) {
  const questions = root.querySelectorAll('.faq-question');
  questions.forEach((btn) => {
    if (btn.dataset.bound === 'true') return;
    btn.dataset.bound = 'true';

    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item ? item.querySelector('.faq-answer') : null;
      if (!item || !answer) return;

      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
      answer.style.maxHeight = isOpen ? `${answer.scrollHeight + 24}px` : '0px';
    });
  });
};

document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll Reveal Observer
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
      { threshold: 0.1 }
    );

    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }

  // 2. Subtle Mouse Parallax on Hero Illustrations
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
        layer.style.transform = `translate3d(${relX * depth}px, ${relY * depth}px, 0)`;
      });
    });

    heroCanvas.addEventListener('mouseleave', () => {
      parallaxLayers.forEach((layer) => {
        layer.style.transform = '';
      });
    });
  }

  // 3. Mission Status Filter Tabs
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
          card.style.display = filter === 'all' || filter === status ? 'flex' : 'none';
        });
      });
    });
  }

  // 4. Bind Static FAQ Accordions
  window.bindOrbitXAccordions(document);

  // 5. Coming Soon Countdown Timer
  const countdownEl = document.getElementById('launch-countdown');
  if (countdownEl) {
    const targetDate = new Date('2027-08-15T14:00:00Z').getTime();
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-mins');
    const secsEl = document.getElementById('cd-secs');

    function updateCountdown() {
      const diff = Math.max(0, targetDate - Date.now());
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);

      if (daysEl) daysEl.textContent = String(d).padStart(2, '0');
      if (hoursEl) hoursEl.textContent = String(h).padStart(2, '0');
      if (minsEl) minsEl.textContent = String(m).padStart(2, '0');
      if (secsEl) secsEl.textContent = String(s).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // 6. Animated Stat Counters on Scroll
  const statValues = document.querySelectorAll('.stat-value');
  if (statValues.length > 0 && !prefersReducedMotion && 'IntersectionObserver' in window) {
    const statObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const raw = el.textContent.trim();
          const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
          if (!match) {
            statObserver.unobserve(el);
            return;
          }

          const target = parseFloat(match[1]);
          const suffix = match[2] || '';
          const decimals = match[1].includes('.') ? match[1].split('.')[1].length : 0;
          const duration = 900;
          const start = performance.now();

          function tick(now) {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = (target * eased).toFixed(decimals);
            el.textContent = `${current}${suffix}`;
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              el.textContent = raw;
            }
          }

          requestAnimationFrame(tick);
          statObserver.unobserve(el);
        });
      },
      { threshold: 0.35 }
    );

    statValues.forEach((el) => statObserver.observe(el));
  }
});
