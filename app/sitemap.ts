import type { MetadataRoute } from 'next';
import { CANONICAL_DOMAIN } from '@/lib/seo';
import { LOCATIONS } from '@/lib/config/location-data';
import { BLOG_ARTICLES } from '@/lib/config/blog-data';
import { PUBLIC_SITE_ENABLED, VERIFIED_PUBLIC_CONTENT } from '@/lib/runtime-config';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!PUBLIC_SITE_ENABLED) return [];

  const now = new Date();
  const staticRoutes = [
    '',
    '/pricing',
    '/gallery',
    '/free-trial',
    '/about',
    '/faq',
    '/contact',
    '/locations',
    '/privacy',
    '/terms',
    '/disclaimer',
    ...(VERIFIED_PUBLIC_CONTENT ? ['/trainers', '/transformations', '/blog'] : []),
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${CANONICAL_DOMAIN}${route}`,
    lastModified: now,
    changeFrequency: route === '' || route === '/free-trial' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route === '/free-trial' || route === '/pricing' ? 0.9 : 0.7,
  }));

  if (VERIFIED_PUBLIC_CONTENT) {
    for (const location of LOCATIONS) {
      entries.push({
        url: `${CANONICAL_DOMAIN}/locations/${location.slug}`,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.9,
      });
    }
    for (const post of BLOG_ARTICLES) {
      entries.push({
        url: `${CANONICAL_DOMAIN}/blog/${post.slug}`,
        lastModified: new Date(post.publishedDateIso),
        changeFrequency: 'monthly',
        priority: 0.8,
      });
    }
  }

  return entries;
}
