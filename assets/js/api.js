/* ============================================================
   BNP INTERIORS – Dynamic Strapi CMS Integration API Layer
   ============================================================ */

const isLocalDev =
  window.location.hostname === 'localhost' ||
  window.location.hostname === '127.0.0.1';
const STRAPI_BASE_URL = window.STRAPI_URL || (isLocalDev ? 'http://localhost:1337' : '');

const StrapiAPI = {
  getBaseUrl() {
    return STRAPI_BASE_URL;
  },

  resolveMediaUrl(media, fallback = '') {
    const raw = media?.url || (Array.isArray(media) ? media[0]?.url : '') || '';
    if (raw) {
      if (/^https?:\/\//i.test(raw)) return raw;
      if (raw.startsWith('/') && STRAPI_BASE_URL) return `${STRAPI_BASE_URL}${raw}`;
      return raw;
    }
    return fallback || '';
  },

  // Base request helper
  async request(endpoint) {
    if (!STRAPI_BASE_URL) return null;
    try {
      const res = await fetch(`${STRAPI_BASE_URL}${endpoint}`);
      if (!res.ok) return null;
      const data = await res.json();
      return data.data;
    } catch (e) {
      console.warn(`Strapi API offline (${endpoint}), using static fallback content.`, e);
      return null;
    }
  },

  // 1. Fetch site settings (logo, phone, address, social links, SEO)
  async getSiteSettings() {
    return this.request('/api/site-setting?populate=*');
  },

  // 2. Fetch Hero slides
  async getHeroSlides() {
    return this.request('/api/hero-slides?populate=*&sort=order:asc');
  },

  // 3. Fetch Services
  async getServices() {
    return this.request('/api/services?populate=*&sort=order:asc');
  },

  // 4. Fetch Projects (Supports category or sector filtering)
  async getProjects(filter = 'all', page = 1, pageSize = 100) {
    let url = `/api/projects?populate=*&sort=createdAt:desc&pagination[page]=${page}&pagination[pageSize]=${pageSize}`;
    if (filter && filter !== 'all') {
      url += `&filters[sector][$eq]=${encodeURIComponent(filter)}`;
    }
    return this.request(url);
  },

  // 4b. Fetch Single Project by slug
  async getProjectBySlug(slug) {
    if (!slug) return null;
    const data = await this.request(`/api/projects?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`);
    return Array.isArray(data) && data.length > 0 ? data[0] : null;
  },

  // 5. Fetch Quantified Scale Metrics
  async getMetrics() {
    return this.request('/api/metrics-counter');
  },

  // 6. Fetch Manufacturing Facilities Specs
  async getManufacturingFacility() {
    return this.request('/api/manufacturing-facility');
  },

  // 7. Fetch Founder Profile
  async getFounderProfile() {
    return this.request('/api/founder-profile');
  },

  // 8. Fetch Executive Leadership Team
  async getTeamMembers() {
    return this.request('/api/team-members?sort=order:asc');
  },

  // 9. Fetch Marquee Clientele Partners
  async getClientelePartners() {
    return this.request('/api/clientele-partners?sort=order:asc');
  },

  // 10. Fetch Client Testimonials
  async getTestimonials() {
    return this.request('/api/testimonials?sort=order:asc');
  },

  // 11. Fetch Timeline Milestones
  async getTimelineMilestones() {
    return this.request('/api/timeline-milestones?sort=year:asc');
  },

  // 12. Fetch Media Press Features
  async getMediaFeatures() {
    return this.request('/api/media-features?sort=publishedDate:desc');
  },

  // 13. Fetch Blog Posts
  async getBlogPosts() {
    return this.request('/api/blog-posts?populate=*&sort=publishedDate:desc');
  },

  // 14. Fetch FAQ Items
  async getFaqItems() {
    return this.request('/api/faq-items?sort=order:asc');
  },

  // 15. Fetch CTA Banner Section
  async getCtaSection() {
    return this.request('/api/cta-section');
  },

  // 16. Submit Contact Form / Tender Inquiry
  async submitContactForm(formData) {
    if (!STRAPI_BASE_URL) return false;
    try {
      const clean = (v, max) => (typeof v === 'string' ? v.replace(/<[^>]*>/g, '').trim().slice(0, max) : '');
      const payload = {
        fullname: clean(formData.fullname || formData.name, 80) || 'Website Inquiry',
        phone: clean(formData.phone, 25),
        email: clean(formData.email, 120),
        service: clean(formData.service, 80),
        subject: clean(formData.subject, 120) || 'Website Inquiry',
        message: clean(formData.message, 2500),
        company: clean(formData.company, 100),
        estimatedSqFt: clean(formData.estimatedSqFt || formData.estimatedArea, 50),
        projectLocation: clean(formData.projectLocation || formData.location, 100)
      };

      const res = await fetch(`${STRAPI_BASE_URL}/api/contact-inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: payload })
      });
      return res.ok;
    } catch (e) {
      console.error('Contact submission error:', e);
      return false;
    }
  },

  // Check if Blog is enabled from Strapi backend or fallback config
  async isBlogEnabled() {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('blog') === '1' || urlParams.get('enableBlog') === 'true' || urlParams.get('preview') === 'true') {
      return true;
    }
    if (localStorage.getItem('bnp_enable_blog') === 'true') {
      return true;
    }
    try {
      const settings = await this.getSiteSettings();
      if (settings && typeof settings.enableBlog === 'boolean') {
        return settings.enableBlog;
      }
    } catch (e) {}

    return false;
  }
};

window.StrapiAPI = StrapiAPI;
