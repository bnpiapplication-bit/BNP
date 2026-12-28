import type { Core } from '@strapi/strapi';

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

/**
 * In-memory IP rate limiter middleware to protect public API endpoints
 * and contact form submissions from spam, brute-force, and DoS abuse.
 */
export default (config: { maxRequests?: number; windowMs?: number } = {}, { strapi }: { strapi: Core.Strapi }) => {
  const stores = new Map<string, Map<string, RateLimitEntry>>();

  const getStore = (bucket: string): Map<string, RateLimitEntry> => {
    let store = stores.get(bucket);
    if (!store) {
      store = new Map<string, RateLimitEntry>();
      stores.set(bucket, store);
    }
    return store;
  };

  // Periodically prune expired entries every 5 minutes
  const cleanupTimer = setInterval(() => {
    const now = Date.now();
    for (const store of stores.values()) {
      for (const [key, entry] of store.entries()) {
        if (entry.resetAt <= now) {
          store.delete(key);
        }
      }
    }
  }, 5 * 60 * 1000);
  if (typeof cleanupTimer.unref === 'function') {
    cleanupTimer.unref();
  }

  return async (ctx: any, next: () => Promise<void>) => {
    const path: string = ctx.path || '';
    const method: string = (ctx.method || 'GET').toUpperCase();

    // Rate-limit /api/ routes and admin/auth login endpoints
    const isApiRoute = path.startsWith('/api/');
    const isAuthRoute =
      method === 'POST' &&
      (path.startsWith('/admin/login') ||
        path.startsWith('/admin/forgot-password') ||
        path.startsWith('/api/auth/'));

    if (!isApiRoute && !isAuthRoute) {
      return next();
    }

    const clientIp = (ctx.ip || ctx.request?.ip || 'unknown').slice(0, 64);

    const isContactPost = method === 'POST' && path.startsWith('/api/contact-inquiries');
    const bucket = isAuthRoute ? 'auth-post' : isContactPost ? 'contact-post' : 'api-general';
    const limit = isAuthRoute ? 10 : isContactPost ? 5 : (config.maxRequests ?? 120);
    const windowMs = isAuthRoute || isContactPost ? 15 * 60 * 1000 : (config.windowMs ?? 60 * 1000);

    const store = getStore(bucket);
    const now = Date.now();
    // Prevent unbounded memory growth under IP-spoofing DoS
    if (store.size >= 10000 && !store.has(clientIp)) {
      const oldestKey = store.keys().next().value;
      if (oldestKey !== undefined) store.delete(oldestKey);
    }
    let entry = store.get(clientIp);

    if (!entry || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + windowMs };
      store.set(clientIp, entry);
    }

    entry.count += 1;

    const remaining = Math.max(0, limit - entry.count);
    const resetSeconds = Math.ceil((entry.resetAt - now) / 1000);

    ctx.set('X-RateLimit-Limit', String(limit));
    ctx.set('X-RateLimit-Remaining', String(remaining));
    ctx.set('X-RateLimit-Reset', String(Math.ceil(entry.resetAt / 1000)));

    if (entry.count > limit) {
      ctx.set('Retry-After', String(Math.max(1, resetSeconds)));
      strapi.log.warn(`[RateLimit] Blocked ${clientIp} on ${method} ${path} (${entry.count}/${limit})`);
      ctx.status = 429;
      ctx.body = {
        data: null,
        error: {
          status: 429,
          name: 'TooManyRequestsError',
          message: 'Too many requests. Please try again later.',
        },
      };
      return;
    }

    await next();
  };
};
