import type { Core } from '@strapi/strapi';
import fs from 'fs';
import path from 'path';
import { seedMediaLibrary } from './seed-media';

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }: { strapi: any }) {
    try {
      console.log('🚀 [BNP Backend] Initializing bootstrap checks...');
      
      // 1. Configure Public Permissions
      await setPublicPermissions(strapi);

      // 2. Seed Initial Content if database is empty
      await seedInitialData(strapi);

      // 3. Seed Media Library if empty
      await seedMediaLibrary(strapi);

      console.log('✅ [BNP Backend] Bootstrap initialization completed.');
    } catch (error) {
      console.error('⚠️ [BNP Backend] Bootstrap error:', error);
    }
  },
};

/**
 * Automatically grants public read access to all content types
 * and create access for contact inquiries.
 */
async function setPublicPermissions(strapi: any) {
  try {
    const roleQuery = strapi.query('plugin::users-permissions.role');
    const permQuery = strapi.query('plugin::users-permissions.permission');

    const publicRole = await roleQuery.findOne({
      where: { type: 'public' },
      populate: ['permissions'],
    });

    if (!publicRole) {
      console.log('ℹ️ [BNP Permissions] Public role not found, skipping permission assignment.');
      return;
    }

    const targetActions = [
      // Read access for projects
      'api::project.project.find',
      'api::project.project.findOne',
      // Read access for global site setting
      'api::site-setting.site-setting.find',
      // Read access for hero slides
      'api::hero-slide.hero-slide.find',
      'api::hero-slide.hero-slide.findOne',
      // Read access for services
      'api::service.service.find',
      'api::service.service.findOne',
      // Read access for metrics counter
      'api::metrics-counter.metrics-counter.find',
      // Read access for manufacturing facility
      'api::manufacturing-facility.manufacturing-facility.find',
      // Read access for founder profile
      'api::founder-profile.founder-profile.find',
      // Read access for team members
      'api::team-member.team-member.find',
      'api::team-member.team-member.findOne',
      // Read access for timeline milestones
      'api::timeline-milestone.timeline-milestone.find',
      'api::timeline-milestone.timeline-milestone.findOne',
      // Read access for testimonials
      'api::testimonial.testimonial.find',
      'api::testimonial.testimonial.findOne',
      // Read access for clientele partners
      'api::clientele-partner.clientele-partner.find',
      'api::clientele-partner.clientele-partner.findOne',
      // Read access for media features
      'api::media-feature.media-feature.find',
      'api::media-feature.media-feature.findOne',
      // Read access for blog posts
      'api::blog-post.blog-post.find',
      'api::blog-post.blog-post.findOne',
      // Read access for FAQs
      'api::faq-item.faq-item.find',
      'api::faq-item.faq-item.findOne',
      // Read access for CTA section
      'api::cta-section.cta-section.find',
      // Form submission for contact inquiry
      'api::contact-inquiry.contact-inquiry.create',
    ];

    const existingActions = new Set(
      (publicRole.permissions || []).map((p: any) => p.action)
    );

    let grantedCount = 0;
    for (const action of targetActions) {
      if (!existingActions.has(action)) {
        await permQuery.create({
          data: {
            action,
            role: publicRole.id,
          },
        });
        grantedCount++;
      }
    }

    if (grantedCount > 0) {
      console.log(`🔐 [BNP Permissions] Granted ${grantedCount} public API permissions.`);
    } else {
      console.log('🔐 [BNP Permissions] Public permissions already in sync.');
    }
  } catch (err) {
    console.warn('⚠️ [BNP Permissions] Could not auto-sync permissions:', err);
  }
}

/**
 * Automatically seeds the database from data/bnp-seed-data.json
 * when collections are empty.
 */
async function seedInitialData(strapi: any) {
  try {
    const seedFilePath = path.join(process.cwd(), 'data', 'bnp-seed-data.json');
    if (!fs.existsSync(seedFilePath)) {
      console.log('ℹ️ [BNP Seed] No seed file found at:', seedFilePath);
      return;
    }

    const seedData = JSON.parse(fs.readFileSync(seedFilePath, 'utf8'));

    // 1. Projects
    const projectCount = await strapi.db.query('api::project.project').count();
    if (projectCount === 0 && Array.isArray(seedData.projects)) {
      console.log(`🌱 [BNP Seed] Seeding ${seedData.projects.length} projects...`);
      for (const item of seedData.projects) {
        await strapi.documents('api::project.project').create({
          data: item,
          status: 'published',
        });
      }
      console.log(`✅ [BNP Seed] Successfully seeded ${seedData.projects.length} projects.`);
    }

    // 2. Site Setting (Single Type)
    const siteSettingCount = await strapi.db.query('api::site-setting.site-setting').count();
    if (siteSettingCount === 0 && seedData.siteSetting) {
      console.log('🌱 [BNP Seed] Seeding site-setting...');
      await strapi.documents('api::site-setting.site-setting').create({
        data: seedData.siteSetting,
        status: 'published',
      });
    }

    // 3. Hero Slides
    const heroCount = await strapi.db.query('api::hero-slide.hero-slide').count();
    if (heroCount === 0 && Array.isArray(seedData.heroSlides)) {
      console.log(`🌱 [BNP Seed] Seeding ${seedData.heroSlides.length} hero slides...`);
      for (const item of seedData.heroSlides) {
        await strapi.documents('api::hero-slide.hero-slide').create({
          data: item,
          status: 'published',
        });
      }
    }

    // 4. Services
    const serviceCount = await strapi.db.query('api::service.service').count();
    if (serviceCount === 0 && Array.isArray(seedData.services)) {
      console.log(`🌱 [BNP Seed] Seeding ${seedData.services.length} services...`);
      for (const item of seedData.services) {
        await strapi.documents('api::service.service').create({
          data: item,
          status: 'published',
        });
      }
    }

    // 5. Metrics Counter (Single Type)
    const metricsCount = await strapi.db.query('api::metrics-counter.metrics-counter').count();
    if (metricsCount === 0 && seedData.metricsCounter) {
      console.log('🌱 [BNP Seed] Seeding metrics-counter...');
      await strapi.documents('api::metrics-counter.metrics-counter').create({
        data: seedData.metricsCounter,
        status: 'published',
      });
    }

    // 6. Manufacturing Facility (Single Type)
    const mfgCount = await strapi.db.query('api::manufacturing-facility.manufacturing-facility').count();
    if (mfgCount === 0 && seedData.manufacturingFacility) {
      console.log('🌱 [BNP Seed] Seeding manufacturing-facility...');
      await strapi.documents('api::manufacturing-facility.manufacturing-facility').create({
        data: seedData.manufacturingFacility,
        status: 'published',
      });
    }

    // 7. Founder Profile (Single Type)
    const founderCount = await strapi.db.query('api::founder-profile.founder-profile').count();
    if (founderCount === 0 && seedData.founderProfile) {
      console.log('🌱 [BNP Seed] Seeding founder-profile...');
      await strapi.documents('api::founder-profile.founder-profile').create({
        data: seedData.founderProfile,
        status: 'published',
      });
    }

    // 8. Team Members
    const teamCount = await strapi.db.query('api::team-member.team-member').count();
    if (teamCount === 0 && Array.isArray(seedData.teamMembers)) {
      console.log(`🌱 [BNP Seed] Seeding ${seedData.teamMembers.length} team members...`);
      for (const item of seedData.teamMembers) {
        await strapi.documents('api::team-member.team-member').create({
          data: item,
          status: 'published',
        });
      }
    }

    // 9. Timeline Milestones
    const milestoneCount = await strapi.db.query('api::timeline-milestone.timeline-milestone').count();
    if (milestoneCount === 0 && Array.isArray(seedData.timelineMilestones)) {
      console.log(`🌱 [BNP Seed] Seeding ${seedData.timelineMilestones.length} milestones...`);
      for (const item of seedData.timelineMilestones) {
        await strapi.documents('api::timeline-milestone.timeline-milestone').create({
          data: item,
          status: 'published',
        });
      }
    }

    // 10. Testimonials
    const testCount = await strapi.db.query('api::testimonial.testimonial').count();
    if (testCount === 0 && Array.isArray(seedData.testimonials)) {
      console.log(`🌱 [BNP Seed] Seeding ${seedData.testimonials.length} testimonials...`);
      for (const item of seedData.testimonials) {
        await strapi.documents('api::testimonial.testimonial').create({
          data: item,
          status: 'published',
        });
      }
    }

    // 11. Clientele Partners
    const partnerCount = await strapi.db.query('api::clientele-partner.clientele-partner').count();
    if (partnerCount === 0 && Array.isArray(seedData.clientelePartners)) {
      console.log(`🌱 [BNP Seed] Seeding ${seedData.clientelePartners.length} partners...`);
      for (const item of seedData.clientelePartners) {
        await strapi.documents('api::clientele-partner.clientele-partner').create({
          data: item,
          status: 'published',
        });
      }
    }

    // 12. Media Features
    const mediaCount = await strapi.db.query('api::media-feature.media-feature').count();
    if (mediaCount === 0 && Array.isArray(seedData.mediaFeatures)) {
      console.log(`🌱 [BNP Seed] Seeding ${seedData.mediaFeatures.length} media features...`);
      for (const item of seedData.mediaFeatures) {
        await strapi.documents('api::media-feature.media-feature').create({
          data: item,
          status: 'published',
        });
      }
    }

    // 13. Blog Posts
    const blogCount = await strapi.db.query('api::blog-post.blog-post').count();
    if (blogCount === 0 && Array.isArray(seedData.blogPosts)) {
      console.log(`🌱 [BNP Seed] Seeding ${seedData.blogPosts.length} blog posts...`);
      for (const item of seedData.blogPosts) {
        await strapi.documents('api::blog-post.blog-post').create({
          data: item,
          status: 'published',
        });
      }
    }

    // 14. FAQ Items
    const faqCount = await strapi.db.query('api::faq-item.faq-item').count();
    if (faqCount === 0 && Array.isArray(seedData.faqItems)) {
      console.log(`🌱 [BNP Seed] Seeding ${seedData.faqItems.length} FAQs...`);
      for (const item of seedData.faqItems) {
        await strapi.documents('api::faq-item.faq-item').create({
          data: item,
          status: 'published',
        });
      }
    }

    // 15. CTA Section (Single Type)
    const ctaCount = await strapi.db.query('api::cta-section.cta-section').count();
    if (ctaCount === 0 && seedData.ctaSection) {
      console.log('🌱 [BNP Seed] Seeding cta-section...');
      await strapi.documents('api::cta-section.cta-section').create({
        data: seedData.ctaSection,
        status: 'published',
      });
    }

  } catch (err) {
    console.warn('⚠️ [BNP Seed] Automatic seeding notice:', err);
  }
}
