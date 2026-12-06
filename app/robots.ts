import type { MetadataRoute } from 'next';
import { CANONICAL_DOMAIN } from '@/lib/seo';
import { PUBLIC_LAUNCH_ENABLED } from '@/lib/runtime-config';

export default function robots(): MetadataRoute.Robots {
  if (!PUBLIC_LAUNCH_ENABLED) {
    return {
      rules: [{ userAgent: '*', disallow: '/' }],
    };
  }

  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: `${CANONICAL_DOMAIN}/sitemap.xml`,
    host: CANONICAL_DOMAIN,
  };
}
