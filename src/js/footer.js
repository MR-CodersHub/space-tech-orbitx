/* ==========================================================================
   OrbitX — Shared Reusable Footer & Newsletter Dispatch
   ========================================================================== */

(function initOrbitXFooter() {
  const isInPages = window.location.pathname.replace(/\\/g, '/').includes('/pages/');
  const rootPrefix = isInPages ? '../' : '';
  const pagesPrefix = isInPages ? '' : 'pages/';

  function renderFooter() {
    const mount = document.getElementById('site-footer');
    if (!mount) return;

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a href="${rootPrefix}index.html" class="brand-logo" style="color: #ffffff;">
                <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M20 4C11.163 4 4 11.163 4 20s7.163 16 16 16c7.4 0 13.62-5.02 15.45-11.84" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
                  <path d="M20 10c-5.523 0-10 4.477-10 10s4.477 10 10 10c4.4 0 8.13-2.84 9.47-6.78" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
                  <circle cx="20" cy="20" r="3.6" fill="#FFFFFF"/>
                  <circle cx="33" cy="11" r="2.2" fill="#FFFFFF"/>
                </svg>
                <span>ORBITX</span>
              </a>
              <p>
                Space Technology &amp; Satellite Solutions. Engineering orbital constellations and global ground infrastructure.
              </p>
              <form id="newsletter-form" novalidate style="margin-top: 18px; max-width: 300px;">
                <label for="newsletter-email" style="display:block; font-family: var(--font-mono); font-size: 0.7rem; letter-spacing: 0.14em; text-transform: uppercase; color: #a8a8b2; margin-bottom: 8px;">
                  Mission Telemetry Dispatch
                </label>
                <div style="display: flex; gap: 6px;">
                  <input id="newsletter-email" type="email" placeholder="you@domain.com" required style="flex:1; padding: 9px 12px; font-size: 0.85rem; background: #1c1c24; color: #ffffff; border: 1.5px solid rgba(255,255,255,0.35); outline: none;" />
                  <button type="submit" style="padding: 9px 14px; font-family: var(--font-mono); font-size: 0.75rem; font-weight: 700; text-transform: uppercase; background: #ffffff; color: #0b0b0d; border: 1.5px solid #ffffff;">
                    Join
                  </button>
                </div>
                <div id="newsletter-feedback" style="margin-top: 8px; font-family: var(--font-mono); font-size: 0.74rem; color: #e4e4ea;"></div>
              </form>
            </div>

            <div class="footer-col">
              <h4>Platform</h4>
              <ul>
                <li><a href="${rootPrefix}index.html">Home (General)</a></li>
                <li><a href="${pagesPrefix}home-2.html">Home 2 (Orbital Mesh)</a></li>
                <li><a href="${pagesPrefix}about.html">About OrbitX</a></li>
                <li><a href="${pagesPrefix}services.html">Services Directory</a></li>
                <li><a href="${pagesPrefix}pricing.html">Pricing &amp; Plans</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Resources</h4>
              <ul>
                <li><a href="${pagesPrefix}blog.html">Engineering Blog</a></li>
                <li><a href="${pagesPrefix}FAQ.html">Global FAQs</a></li>
                <li><a href="${pagesPrefix}space-missions.html">Space Missions</a></li>
                <li><a href="${pagesPrefix}ground-systems.html">Ground Systems</a></li>
                <li><a href="${pagesPrefix}coming-soon.html">2027 Launch Portal</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Legal &amp; Contact</h4>
              <ul>
                <li><a href="${pagesPrefix}contact.html">Contact &amp; Partnerships</a></li>
                <li><a href="${pagesPrefix}Privacy-policy.html">Privacy Policy</a></li>
                <li><a href="${pagesPrefix}Terms-of-service.html">Terms of Service</a></li>
                <li><a href="${pagesPrefix}404.html">Telemetry 404</a></li>
                <li><a href="mailto:missions@orbitx-space.io">missions@orbitx-space.io</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; 2026 OrbitX Space Technology &amp; Satellite Solutions.</span>
            <span>MONOCHROME AEROSPACE EDITION</span>
          </div>
        </div>
      </footer>
    `;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderFooter);
  } else {
    renderFooter();
  }
})();
