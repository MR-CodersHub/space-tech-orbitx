/* ==========================================================================
   OrbitX — Dynamic Service-Details Renderer (?id=...)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const data = window.ORBITX_DATA;
  const detailMount = document.getElementById('dynamic-service-detail');
  if (!data || !data.services || !detailMount) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('id');
  const serviceKeys = Object.keys(data.services);
  const service = data.services[requestedId] || data.services[serviceKeys[0]];

  document.title = `${service.title} — OrbitX Services`;

  const featuresHtml = service.features
    .map((feat) => `<li>&#9670; ${feat}</li>`)
    .join('');

  const faqsHtml = service.faqs
    .map(
      (faq, idx) => `
      <div class="faq-item ${idx === 0 ? 'open' : ''}">
        <button class="faq-question" type="button" aria-expanded="${idx === 0 ? 'true' : 'false'}">
          <span>${faq.q}</span>
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-answer" style="${idx === 0 ? 'max-height: 240px;' : ''}">
          <div class="faq-answer-inner">${faq.a}</div>
        </div>
      </div>
    `
    )
    .join('');

  const tiersHtml = service.tiers
    .map(
      (tier, idx) => `
      <article class="ink-card ${idx === 1 ? 'pricing-featured' : ''}">
        <div>
          <span class="eyebrow" style="${idx === 1 ? 'color:#b8b8c0;' : ''}">${tier.name}</span>
          <div style="font-family: var(--font-display); font-size: 2.3rem; margin: 14px 0 4px;">
            ${tier.price} <span style="font-family: var(--font-mono); font-size: 0.78rem; font-weight: 400;">${tier.period}</span>
          </div>
          <p style="margin-top: 10px;">${tier.desc}</p>
        </div>
        <div class="card-meta">
          <a href="contact.html" style="text-decoration: underline; font-weight: 700;">Select Tier &rarr;</a>
        </div>
      </article>
    `
    )
    .join('');

  const otherServicesHtml = serviceKeys
    .filter((k) => k !== service.id)
    .map((k) => {
      const s = data.services[k];
      return `<a href="service-details.html?id=${encodeURIComponent(s.id)}" class="btn btn-outline" style="padding: 9px 14px; font-size: 0.76rem;">${s.title}</a>`;
    })
    .join('');

  detailMount.innerHTML = `
    <section class="page-hero">
      <div class="container page-hero-inner">
        <span class="eyebrow">${service.category} &bull; ${service.orbit}</span>
        <h1 class="page-hero-title">${service.title}</h1>
        <p class="section-subtitle">${service.tagline}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="about-grid">
          <div class="about-copy">
            <span class="eyebrow">System Overview</span>
            <h2 class="section-title" style="margin: 12px 0 18px;">Architecture &amp; Capabilities</h2>
            <p>${service.overview}</p>
            <ul class="capability-list" style="grid-template-columns: 1fr;">
              ${featuresHtml}
            </ul>
            <a href="contact.html" class="btn btn-primary">Request Mission Integration &rarr;</a>
          </div>

          <div class="about-visual">
            <div>
              <span class="eyebrow" style="color: #b8b8c0;">Technical Specifications</span>
              <h3 class="section-title" style="font-size: 1.8rem; margin-top: 12px;">Flight Envelope</h3>
            </div>
            <div class="about-stats">
              <div class="stat-box"><div class="stat-value" style="font-size:1.3rem;">${service.orbit}</div><div class="stat-label">Target Orbit</div></div>
              <div class="stat-box"><div class="stat-value" style="font-size:1.3rem;">${service.throughput}</div><div class="stat-label">Performance</div></div>
              <div class="stat-box"><div class="stat-value" style="font-size:1.3rem;">${service.leadTime}</div><div class="stat-label">Lead Time</div></div>
              <div class="stat-box"><div class="stat-value" style="font-size:1.3rem;">99.98%</div><div class="stat-label">Link SLA</div></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-header-stack" style="margin-bottom: 36px;">
          <span class="eyebrow">Service Pricing</span>
          <h2 class="section-title">Deployment Tiers</h2>
        </div>
        <div class="cards-grid-3">${tiersHtml}</div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header-stack" style="margin-bottom: 32px;">
          <span class="eyebrow">Technical FAQs</span>
          <h2 class="section-title">Frequently Asked Questions</h2>
        </div>
        <div class="faq-list">${faqsHtml}</div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <span class="eyebrow" style="margin-bottom: 14px;">Explore Other Services</span>
        <div style="display: flex; flex-wrap: wrap; gap: 12px; margin-top: 12px;">
          ${otherServicesHtml}
        </div>
      </div>
    </section>
  `;

  // Bind FAQ accordion inside newly rendered DOM
  if (typeof window.bindOrbitXAccordions === 'function') {
    window.bindOrbitXAccordions(detailMount);
  }
});
