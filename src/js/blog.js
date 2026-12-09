/* ==========================================================================
   OrbitX — Blog Search/Filter & Dynamic Blog-Details Renderer
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const data = window.ORBITX_DATA;
  if (!data || !data.blogs) return;

  // 1. Blog Listing Page (blog.html): Client-side Search & Category Filter
  const blogGrid = document.getElementById('blog-listing-grid');
  const searchInput = document.getElementById('blog-search-input');
  const categoryButtons = document.querySelectorAll('[data-blog-category]');
  const emptyState = document.getElementById('blog-empty-state');

  if (blogGrid) {
    let activeCategory = 'all';
    let searchQuery = '';

    function renderBlogCards() {
      const filtered = data.blogs.filter((post) => {
        const matchesCat = activeCategory === 'all' || post.category.toLowerCase() === activeCategory;
        const text = `${post.title} ${post.excerpt} ${post.category} ${post.author}`.toLowerCase();
        const matchesSearch = text.includes(searchQuery.trim().toLowerCase());
        return matchesCat && matchesSearch;
      });

      if (filtered.length === 0) {
        blogGrid.innerHTML = '';
        if (emptyState) emptyState.style.display = 'block';
        return;
      }

      if (emptyState) emptyState.style.display = 'none';
      blogGrid.innerHTML = filtered
        .map(
          (post) => `
          <article class="ink-card hover-invert">
            <div>
              <span class="mission-badge upcoming">${post.category} &bull; ${post.readTime}</span>
              <h3>${post.title}</h3>
              <p>${post.excerpt}</p>
            </div>
            <div class="card-meta">
              <span>${post.date}</span>
              <a href="blog-details.html?id=${encodeURIComponent(post.id)}" style="text-decoration: underline; font-weight: 700;">Read Article &rarr;</a>
            </div>
          </article>
        `
        )
        .join('');
    }

    categoryButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-blog-category').toLowerCase();
        categoryButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderBlogCards();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderBlogCards();
      });
    }

    renderBlogCards();
  }

  // 2. Blog Details Page (blog-details.html?id=...): Dynamic Article Renderer
  const articleContainer = document.getElementById('dynamic-blog-article');
  const sidebarContainer = document.getElementById('dynamic-blog-sidebar');

  if (articleContainer) {
    const params = new URLSearchParams(window.location.search);
    const requestedId = params.get('id');
    const post = data.blogs.find((b) => b.id === requestedId) || data.blogs[0];

    document.title = `${post.title} — OrbitX Engineering Blog`;

    const paragraphsHtml = post.content.map((p) => `<p>${p}</p>`).join('');
    articleContainer.innerHTML = `
      <span class="eyebrow">${post.category} &bull; ${post.readTime}</span>
      <h1 class="page-hero-title" style="font-size: clamp(2rem, 4.2vw, 3.2rem); margin-top: 14px;">${post.title}</h1>
      <p style="font-family: var(--font-mono); font-size: 0.78rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink-muted); margin-bottom: 28px;">
        By ${post.author} &bull; ${post.date}
      </p>
      <div class="ink-card" style="padding: 34px;">
        <div class="article-body">
          <p style="font-weight: 600; font-size: 1.12rem;">${post.excerpt}</p>
          ${paragraphsHtml}
        </div>
        <div class="card-meta" style="margin-top: 28px;">
          <a href="blog.html" style="text-decoration: underline;">&larr; Back to All Articles</a>
          <a href="contact.html" style="text-decoration: underline;">Contact Engineering Team &rarr;</a>
        </div>
      </div>
    `;

    if (sidebarContainer) {
      const related = data.blogs.filter((b) => b.id !== post.id).slice(0, 3);
      sidebarContainer.innerHTML = `
        <div class="ink-card" style="margin-bottom: 24px;">
          <span class="eyebrow" style="margin-bottom: 10px;">Related Briefings</span>
          <h3 style="margin-bottom: 16px;">More From OrbitX</h3>
          <div style="display: flex; flex-direction: column; gap: 14px;">
            ${related
              .map(
                (item) => `
                <a href="blog-details.html?id=${encodeURIComponent(item.id)}" style="padding-bottom: 12px; border-bottom: 1px dashed var(--border-light); display: block;">
                  <div style="font-family: var(--font-mono); font-size: 0.7rem; text-transform: uppercase; color: var(--ink-muted);">${item.category} &bull; ${item.date}</div>
                  <div style="font-family: var(--font-heading); font-weight: 700; margin-top: 4px;">${item.title}</div>
                </a>
              `
              )
              .join('')}
          </div>
        </div>
        <div class="ink-card pricing-featured">
          <span class="eyebrow" style="color: #b8b8c0; margin-bottom: 10px;">Payload Integration</span>
          <h3>Need Custom Specs?</h3>
          <p style="margin-bottom: 18px;">Speak directly with our satellite systems architects for mission feasibility and pricing.</p>
          <a href="contact.html" class="btn btn-light">Request Consultation &rarr;</a>
        </div>
      `;
    }
  }
});
