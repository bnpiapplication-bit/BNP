async function test() {
  const endpoints = [
    'projects',
    'services',
    'hero-slides',
    'site-setting',
    'metrics-counter',
    'manufacturing-facility',
    'founder-profile',
    'team-members',
    'clientele-partners',
    'testimonials',
    'timeline-milestones',
    'media-features',
    'blog-posts',
    'faq-items',
    'cta-section'
  ];

  console.log('Testing Strapi API Endpoints:');
  for (const ep of endpoints) {
    try {
      const res = await fetch(`http://localhost:1337/api/${ep}`);
      const data = await res.json();
      if (res.ok) {
        const count = Array.isArray(data.data) ? data.data.length : (data.data ? 1 : 0);
        const pagination = data.meta && data.meta.pagination ? `(total: ${data.meta.pagination.total})` : '';
        console.log(`✅ /api/${ep} -> 200 OK (${count} items) ${pagination}`);
      } else {
        console.log(`❌ /api/${ep} -> ${res.status}:`, data.error ? data.error.message : data);
      }
    } catch (err) {
      console.log(`❌ /api/${ep} -> ${err.message}`);
    }
  }
}
test();
