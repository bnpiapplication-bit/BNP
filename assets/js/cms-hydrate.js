/* ============================================================
   BNP INTERIORS – Complete Strapi CMS Frontend Hydration Layer
   Maps all 16 Strapi content types to the static HTML pages when
   STRAPI_BASE_URL is active, keeping static HTML as fallback.
   ============================================================ */

'use strict';

document.addEventListener('DOMContentLoaded', async () => {
  if (!window.StrapiAPI || !window.StrapiAPI.getBaseUrl()) return;
  const api = window.StrapiAPI;

  const safeImgUrl = (url) => {
    if (typeof url !== 'string') return '';
    const t = url.trim();
    if (/^(javascript|data|vbscript):/i.test(t)) return '';
    return /^(https?:\/\/|\/|assets\/)/i.test(t) ? t : '';
  };

  const safeHref = (url, fallback = '#') => {
    if (typeof url !== 'string') return fallback;
    const t = url.trim();
    if (/^(javascript|data|vbscript):/i.test(t)) return fallback;
    return /^(https?:\/\/|\/|#|mailto:|tel:|[a-z0-9_-]+\.html)/i.test(t) ? t : fallback;
  };

  const mapSectorToCat = (sector) => {
    const s = (sector || '').toLowerCase();
    if (s.includes('hospitality') || s.includes('palace') || s.includes('heritage')) return 'hospitality';
    if (s.includes('corporate') || s.includes('bfsi') || s.includes('banking')) return 'corporate-banking';
    if (s.includes('retail') || s.includes('mall')) return 'malls-retail';
    if (s.includes('dining') || s.includes('club') || s.includes('restaurant')) return 'restaurants';
    if (s.includes('health') || s.includes('educat')) return 'healthcare-education';
    if (s.includes('residential')) return 'luxury-residences';
    return 'hospitality';
  };

  const setListItemWithSvg = (li, label, text) => {
    if (!li || !text) return;
    const svg = li.querySelector('svg');
    li.textContent = '';
    if (svg) li.appendChild(svg);
    if (label) {
      const strong = document.createElement('strong');
      strong.textContent = label + ' ';
      li.appendChild(strong);
    } else {
      li.appendChild(document.createTextNode(' '));
    }
    li.appendChild(document.createTextNode(text));
  };

  // 1. Global Site Settings (footer, SEO meta, social links)
  const hydrateSiteSettings = async () => {
    try {
      const settings = await api.getSiteSettings();
      if (!settings) return;

      const copyrightEl = document.querySelector('.footer-bottom p');
      if (copyrightEl && settings.copyrightText) {
        copyrightEl.textContent = settings.copyrightText;
      }

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && settings.metaDescription && window.location.pathname.endsWith('index.html')) {
        metaDesc.setAttribute('content', settings.metaDescription);
      }

      const contactItems = document.querySelectorAll('.footer-contact-list li');
      if (contactItems.length >= 4) {
        setListItemWithSvg(contactItems[0], 'HQ:', settings.headOfficeAddress);
        setListItemWithSvg(contactItems[1], 'Factory:', settings.plantAddress);
        const phones = [settings.primaryPhone, settings.secondaryPhone].filter(Boolean).join(' \u00A0|\u00A0 ');
        if (phones) setListItemWithSvg(contactItems[2], '', phones);
        const emails = [settings.primaryEmail, settings.tendersEmail].filter(Boolean).join(' \u00A0|\u00A0 ');
        if (emails) setListItemWithSvg(contactItems[3], '', emails);
      }

      const socialMap = {
        linkedin: settings.socialLinkedIn,
        instagram: settings.socialInstagram,
        facebook: settings.socialFacebook,
        youtube: settings.socialYouTube,
      };
      document.querySelectorAll('.footer-social a, .social-links a').forEach((a) => {
        const label = (a.getAttribute('aria-label') || '').toLowerCase();
        for (const [k, val] of Object.entries(socialMap)) {
          if (label.includes(k) && val) a.href = safeHref(val, a.href);
        }
      });
    } catch (e) {
      console.warn('Site settings hydration skipped:', e);
    }
  };

  // 2. Metrics Counters (index.html)
  const hydrateMetrics = async () => {
    const statCards = document.querySelectorAll('.hero-stat-card');
    if (statCards.length < 4) return;
    try {
      const metrics = await api.getMetrics();
      if (!metrics) return;
      const pairs = [
        [metrics.yearsExperience, metrics.yearsLabel],
        [metrics.projectsCompleted, metrics.projectsLabel],
        [metrics.areaDelivered, metrics.areaLabel],
        [metrics.craftsmenWorkforce, metrics.craftsmenLabel],
      ];
      pairs.forEach(([val, label], idx) => {
        const card = statCards[idx];
        if (!card || !val) return;
        const match = String(val).match(/^([0-9,.]+)(.*)$/);
        const valEl = card.querySelector('.stat-value');
        const sufEl = card.querySelector('.stat-suffix');
        const descEl = card.querySelector('.stat-desc');
        if (match && valEl) {
          valEl.setAttribute('data-target', match[1].replace(/,/g, ''));
          valEl.textContent = match[1];
          if (sufEl) sufEl.textContent = match[2] || '';
        }
        if (descEl && label) descEl.textContent = label;
      });
    } catch (e) {
      console.warn('Metrics hydration skipped:', e);
    }
  };

  // 3. Projects (index.html slider & projects.html grid)
  const hydrateProjects = async () => {
    const sliderTrack = document.getElementById('projects-slider-track');
    const projectsGrid = document.getElementById('projects-grid');
    if (!sliderTrack && !projectsGrid) return;
    try {
      const projects = await api.getProjects('all', 1, 100);
      if (!Array.isArray(projects) || projects.length === 0) return;

      const buildCard = (proj, isSlider) => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.setAttribute('data-cat', mapSectorToCat(proj.sector));

        const imgWrap = document.createElement('div');
        imgWrap.className = 'project-img-wrap';

        const rawImg = api.resolveMediaUrl(proj.coverImage, proj.imagePath);
        const imgSrc = safeImgUrl(rawImg) || 'assets/images/bnp-logo.png';
        const detailHref = `project-detail.html?id=${encodeURIComponent(proj.slug)}`;

        const img = document.createElement('img');
        img.src = imgSrc;
        img.alt = proj.name || 'BNP Interiors Project';
        img.loading = 'lazy';
        img.decoding = 'async';

        if (isSlider) {
          imgWrap.appendChild(img);
          const overlay = document.createElement('div');
          overlay.className = 'project-overlay';
          const link = document.createElement('a');
          link.className = 'project-link';
          link.href = detailHref;
          link.textContent = 'View Details';
          overlay.appendChild(link);
          imgWrap.appendChild(overlay);
        } else {
          const a = document.createElement('a');
          a.href = detailHref;
          a.style.cssText = 'display: block; width: 100%; height: 100%;';
          a.appendChild(img);
          imgWrap.appendChild(a);
        }

        const info = document.createElement('div');
        info.className = 'project-info';

        const cat = document.createElement('span');
        cat.className = 'project-cat';
        cat.textContent = proj.sector || 'Hospitality';

        const h3 = document.createElement('h3');
        h3.className = 'project-name';
        const titleLink = document.createElement('a');
        titleLink.href = detailHref;
        titleLink.style.cssText = 'color: inherit; text-decoration: none;';
        titleLink.textContent = proj.name || '';
        h3.appendChild(titleLink);

        const loc = document.createElement('p');
        loc.className = 'project-loc';
        loc.textContent = [proj.location, proj.scope].filter(Boolean).join(' \u00B7 ');

        info.appendChild(cat);
        info.appendChild(h3);
        info.appendChild(loc);
        card.appendChild(imgWrap);
        card.appendChild(info);
        return card;
      };

      if (sliderTrack) {
        const featured = projects.filter((p) => p.isFeatured);
        const list = featured.length > 0 ? featured : projects.slice(0, 15);
        sliderTrack.textContent = '';
        list.forEach((p) => sliderTrack.appendChild(buildCard(p, true)));
      }

      if (projectsGrid) {
        projectsGrid.textContent = '';
        projects.forEach((p) => projectsGrid.appendChild(buildCard(p, false)));
        const activeBtn = document.querySelector('#projects-filter .filter-btn.active');
        if (activeBtn) activeBtn.click();
      }
    } catch (e) {
      console.warn('Projects hydration skipped:', e);
    }
  };

  // 4. Timeline Milestones (index.html)
  const hydrateTimeline = async () => {
    const container = document.getElementById('timeline-3d-container');
    if (!container) return;
    try {
      const milestones = await api.getTimelineMilestones();
      if (!Array.isArray(milestones) || milestones.length === 0) return;
      const cards = container.querySelectorAll('.timeline-card');
      milestones.forEach((m, idx) => {
        const card = cards[idx];
        if (!card) return;
        if (m.year) card.setAttribute('data-year', m.year);
        const yearEl = card.querySelector('.timeline-card-year, .timeline-year');
        const titleEl = card.querySelector('h3, h4');
        const descEl = card.querySelector('p');
        if (yearEl && m.year) yearEl.textContent = m.year;
        if (titleEl && m.title) titleEl.textContent = m.title;
        if (descEl && m.description) descEl.textContent = m.description;
      });
    } catch (e) {
      console.warn('Timeline hydration skipped:', e);
    }
  };

  // 5. Testimonials (index.html)
  const hydrateTestimonials = async () => {
    const slider = document.getElementById('testimonials-slider');
    if (!slider) return;
    try {
      const items = await api.getTestimonials();
      if (!Array.isArray(items) || items.length === 0) return;
      const cards = slider.querySelectorAll('.testimonial-card');
      items.forEach((t, idx) => {
        const card = cards[idx];
        if (!card) return;
        const textEl = card.querySelector('.testimonial-text');
        const nameEl = card.querySelector('.testimonial-author h4, .testimonial-author strong');
        const roleEl = card.querySelector('.testimonial-author span, .testimonial-author p');
        if (textEl && t.quote) textEl.textContent = t.quote;
        if (nameEl && t.clientName) nameEl.textContent = t.clientName;
        if (roleEl && (t.designation || t.organization)) {
          roleEl.textContent = [t.designation, t.organization].filter(Boolean).join(', ');
        }
      });
    } catch (e) {
      console.warn('Testimonials hydration skipped:', e);
    }
  };

  // 6. Services (services.html)
  const hydrateServices = async () => {
    if (!window.location.pathname.endsWith('services.html')) return;
    try {
      const services = await api.getServices();
      if (!Array.isArray(services) || services.length === 0) return;
      const cards = document.querySelectorAll('.section [data-anim-stagger] > div');
      services.forEach((srv, idx) => {
        const card = cards[idx];
        if (!card) return;
        const h3 = card.querySelector('h3');
        const p = card.querySelector('p');
        const img = card.querySelector('img');
        if (h3 && srv.title) h3.textContent = srv.title;
        if (p && srv.shortDescription) p.textContent = srv.shortDescription;
        if (img) {
          const src = safeImgUrl(api.resolveMediaUrl(srv.image, srv.imagePath));
          if (src) img.src = src;
        }
      });
    } catch (e) {
      console.warn('Services hydration skipped:', e);
    }
  };

  // 7. Team Members (about.html)
  const hydrateTeam = async () => {
    const teamGrid = document.querySelector('.team-grid');
    if (!teamGrid) return;
    try {
      const members = await api.getTeamMembers();
      if (!Array.isArray(members) || members.length === 0) return;
      const cards = teamGrid.querySelectorAll('.team-card');
      members.forEach((m, idx) => {
        const card = cards[idx];
        if (!card) return;
        const h3 = card.querySelector('h3');
        const p = card.querySelector('p');
        const img = card.querySelector('img');
        if (h3 && m.fullName) h3.textContent = m.fullName;
        if (p && m.designation) p.textContent = m.designation;
        if (img) {
          const src = safeImgUrl(api.resolveMediaUrl(m.photo, m.imagePath));
          if (src) img.src = src;
        }
      });
    } catch (e) {
      console.warn('Team hydration skipped:', e);
    }
  };

  // 8. Founder Profile (founder.html & about.html)
  const hydrateFounder = async () => {
    if (!window.location.pathname.endsWith('founder.html') && !window.location.pathname.endsWith('about.html')) return;
    try {
      const founder = await api.getFounderProfile();
      if (!founder) return;
      const founderImg = document.querySelector('.editorial-photo img, img[alt*="Punamchand"]');
      if (founderImg) {
        const src = safeImgUrl(api.resolveMediaUrl(founder.image, founder.imagePath));
        if (src) founderImg.src = src;
      }
    } catch (e) {
      console.warn('Founder hydration skipped:', e);
    }
  };

  // 9. Media Features (media.html)
  const hydrateMediaFeatures = async () => {
    const grid = document.getElementById('recognition-grid');
    if (!grid) return;
    try {
      const features = await api.getMediaFeatures();
      if (!Array.isArray(features) || features.length === 0) return;
      const cards = grid.querySelectorAll('.recognition-card');
      features.forEach((f, idx) => {
        const card = cards[idx];
        if (!card) return;
        const h3 = card.querySelector('h3');
        const p = card.querySelector('p');
        const img = card.querySelector('img');
        if (h3 && f.title) h3.textContent = f.title;
        if (p && f.summary) p.textContent = f.summary;
        if (img) {
          const src = safeImgUrl(api.resolveMediaUrl(f.coverImage, f.imagePath));
          if (src) img.src = src;
        }
      });
    } catch (e) {
      console.warn('Media features hydration skipped:', e);
    }
  };

  // 10. Blog Posts (blog.html)
  const hydrateBlogPosts = async () => {
    const blogGrid = document.querySelector('.blog-grid');
    if (!blogGrid) return;
    try {
      const posts = await api.getBlogPosts();
      if (!Array.isArray(posts) || posts.length === 0) return;
      const cards = blogGrid.querySelectorAll('.blog-card');
      posts.forEach((post, idx) => {
        const card = cards[idx];
        if (!card) return;
        const catEl = card.querySelector('.blog-cat');
        const metaEl = card.querySelector('.blog-meta');
        const titleEl = card.querySelector('h3 a');
        const excerptEl = card.querySelector('.blog-body p');
        const img = card.querySelector('.blog-img img');
        if (catEl && post.category) catEl.textContent = post.category;
        if (metaEl && (post.publishedDate || post.author)) {
          metaEl.textContent = [post.publishedDate, post.author ? `By ${post.author}` : ''].filter(Boolean).join(' \u00B7 ');
        }
        if (titleEl && post.title) titleEl.textContent = post.title;
        if (excerptEl && post.excerpt) excerptEl.textContent = post.excerpt;
        if (img) {
          const src = safeImgUrl(api.resolveMediaUrl(post.coverImage, post.imagePath));
          if (src) img.src = src;
        }
      });
    } catch (e) {
      console.warn('Blog hydration skipped:', e);
    }
  };

  // 11. FAQ Items (contact.html)
  const hydrateFaqs = async () => {
    if (!window.location.pathname.endsWith('contact.html')) return;
    try {
      const faqs = await api.getFaqItems();
      if (!Array.isArray(faqs) || faqs.length === 0) return;
      const faqCards = document.querySelectorAll('[data-anim-stagger] > div h4');
      faqs.forEach((faq, idx) => {
        const h4 = faqCards[idx];
        if (!h4 || !h4.parentElement) return;
        if (faq.question) h4.textContent = `Q: ${faq.question.replace(/^Q:\s*/i, '')}`;
        const p = h4.parentElement.querySelector('p');
        if (p && faq.answer) p.textContent = faq.answer;
      });
    } catch (e) {
      console.warn('FAQ hydration skipped:', e);
    }
  };

  // 12. Hero Slides, Manufacturing Facility, Clientele & CTA (preload & apply)
  const hydrateRemaining = async () => {
    try {
      const [heroSlides, facility, partners, cta] = await Promise.all([
        api.getHeroSlides().catch(() => null),
        api.getManufacturingFacility().catch(() => null),
        api.getClientelePartners().catch(() => null),
        api.getCtaSection().catch(() => null),
      ]);
      window.__BNP_CMS__ = { heroSlides, facility, partners, cta };
    } catch (e) {
      console.warn('Auxiliary CMS hydration skipped:', e);
    }
  };

  await Promise.all([
    hydrateSiteSettings(),
    hydrateMetrics(),
    hydrateProjects(),
    hydrateTimeline(),
    hydrateTestimonials(),
    hydrateServices(),
    hydrateTeam(),
    hydrateFounder(),
    hydrateMediaFeatures(),
    hydrateBlogPosts(),
    hydrateFaqs(),
    hydrateRemaining(),
  ]);
});
