import fs from 'fs';
import path from 'path';

const MIME_MAP: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.avif': 'image/avif',
};

/**
 * Uploads website assets into Strapi Media Library on first boot
 * and links them to the corresponding content entries.
 */
export async function seedMediaLibrary(strapi: any) {
  try {
    const existingFiles = await strapi.db.query('plugin::upload.file').count();
    if (existingFiles > 0) {
      console.log(`🖼️ [BNP Media] Media Library already has ${existingFiles} files, skipping seed.`);
      return;
    }

    const webRoot = path.resolve(process.cwd(), '..');
    const uploadService = strapi.plugin('upload').service('upload');
    const uploadedCache = new Map<string, number>();

    const uploadAsset = async (relPath?: string | null): Promise<number | null> => {
      if (!relPath || typeof relPath !== 'string') return null;
      const normalized = relPath.replace(/\\/g, '/').replace(/^\/+/, '');
      if (uploadedCache.has(normalized)) {
        return uploadedCache.get(normalized)!;
      }

      const absPath = path.join(webRoot, normalized);
      if (!fs.existsSync(absPath)) {
        return null;
      }

      const stat = fs.statSync(absPath);
      if (!stat.isFile()) return null;

      const ext = path.extname(absPath).toLowerCase();
      const mimetype = MIME_MAP[ext] || 'application/octet-stream';
      const filename = path.basename(absPath);

      try {
        const uploaded = await uploadService.upload({
          data: {
            fileInfo: {
              name: filename,
              alternativeText: filename.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' '),
              caption: normalized,
            },
          },
          files: {
            filepath: absPath,
            originalFilename: filename,
            mimetype,
            size: stat.size,
          },
        });

        const fileRecord = Array.isArray(uploaded) ? uploaded[0] : uploaded;
        if (fileRecord?.id) {
          uploadedCache.set(normalized, fileRecord.id);
          return fileRecord.id;
        }
      } catch (err) {
        console.warn(`⚠️ [BNP Media] Failed to upload ${normalized}:`, err);
      }
      return null;
    };

    console.log('🖼️ [BNP Media] Seeding Media Library from website assets...');

    // 1. Site Setting logo
    const siteSetting = await strapi.documents('api::site-setting.site-setting').findFirst();
    if (siteSetting && !siteSetting.logo) {
      const logoId = await uploadAsset('assets/images/bnp-logo.png');
      if (logoId) {
        await strapi.documents('api::site-setting.site-setting').update({
          documentId: siteSetting.documentId,
          data: { logo: logoId },
          status: 'published',
        });
      }
    }

    // 2. Single-image collection types
    const singleImageCollections: Array<{ uid: string; pathField: string; mediaField: string }> = [
      { uid: 'api::hero-slide.hero-slide', pathField: 'imagePath', mediaField: 'image' },
      { uid: 'api::service.service', pathField: 'imagePath', mediaField: 'image' },
      { uid: 'api::team-member.team-member', pathField: 'imagePath', mediaField: 'photo' },
      { uid: 'api::testimonial.testimonial', pathField: 'clientLogoPath', mediaField: 'clientLogo' },
      { uid: 'api::media-feature.media-feature', pathField: 'imagePath', mediaField: 'coverImage' },
      { uid: 'api::blog-post.blog-post', pathField: 'imagePath', mediaField: 'coverImage' },
    ];

    for (const cfg of singleImageCollections) {
      const docs = await strapi.documents(cfg.uid).findMany({ status: 'published', limit: 100 });
      for (const doc of docs) {
        if (doc[cfg.pathField] && !doc[cfg.mediaField]) {
          const fileId = await uploadAsset(doc[cfg.pathField]);
          if (fileId) {
            await strapi.documents(cfg.uid).update({
              documentId: doc.documentId,
              data: { [cfg.mediaField]: fileId },
              status: 'published',
            });
          }
        }
      }
    }

    // 3. Founder Profile (single type)
    const founder = await strapi.documents('api::founder-profile.founder-profile').findFirst();
    if (founder?.imagePath && !founder.image) {
      const fileId = await uploadAsset(founder.imagePath);
      if (fileId) {
        await strapi.documents('api::founder-profile.founder-profile').update({
          documentId: founder.documentId,
          data: { image: fileId },
          status: 'published',
        });
      }
    }

    // 4. Manufacturing Facility (single type, multiple images)
    const mfg = await strapi.documents('api::manufacturing-facility.manufacturing-facility').findFirst();
    if (mfg && Array.isArray(mfg.imagePaths) && (!mfg.images || mfg.images.length === 0)) {
      const ids: number[] = [];
      for (const p of mfg.imagePaths) {
        const id = await uploadAsset(p);
        if (id) ids.push(id);
      }
      if (ids.length > 0) {
        await strapi.documents('api::manufacturing-facility.manufacturing-facility').update({
          documentId: mfg.documentId,
          data: { images: ids },
          status: 'published',
        });
      }
    }

    // 5. Projects (coverImage + galleryImages)
    const projects = await strapi.documents('api::project.project').findMany({
      status: 'published',
      limit: 200,
    });
    for (const proj of projects) {
      const updateData: Record<string, any> = {};
      if (proj.imagePath && !proj.coverImage) {
        const coverId = await uploadAsset(proj.imagePath);
        if (coverId) updateData.coverImage = coverId;
      }
      if (Array.isArray(proj.galleryPaths) && proj.galleryPaths.length > 0) {
        const galleryIds: number[] = [];
        for (const gp of proj.galleryPaths) {
          const gid = await uploadAsset(gp);
          if (gid) galleryIds.push(gid);
        }
        if (galleryIds.length > 0) updateData.galleryImages = galleryIds;
      }
      if (Object.keys(updateData).length > 0) {
        await strapi.documents('api::project.project').update({
          documentId: proj.documentId,
          data: updateData,
          status: 'published',
        });
      }
    }

    console.log(`✅ [BNP Media] Seeded ${uploadedCache.size} images into Strapi Media Library.`);
  } catch (err) {
    console.warn('⚠️ [BNP Media] Media Library seeding notice:', err);
  }
}
