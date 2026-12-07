import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildCanonicalUrl,
  buildFaqJsonLd,
  buildLocationJsonLd,
  buildOrganizationJsonLd,
  validateJsonLd,
  CANONICAL_DOMAIN,
} from './seo.ts';
import { HOMEPAGE_FAQS } from './config/site.ts';
import { LOCATIONS } from './config/location-data.ts';
import { BLOG_ARTICLES } from './config/blog-data.ts';

test('buildCanonicalUrl resolves root and subpaths onto the configured canonical domain', () => {
  // Compare against CANONICAL_DOMAIN rather than a hardcoded production URL so
  // the test holds under any NEXT_PUBLIC_SITE_URL, including the localhost
  // value CI configures for the safe-demo build.
  assert.equal(buildCanonicalUrl('/'), CANONICAL_DOMAIN);
  assert.equal(buildCanonicalUrl('/pricing'), `${CANONICAL_DOMAIN}/pricing`);
  assert.equal(buildCanonicalUrl('free-trial'), `${CANONICAL_DOMAIN}/free-trial`);
});

test('Organization, LocalBusiness, FAQPage, Article, and BreadcrumbList JSON-LD validate cleanly', () => {
  const org = buildOrganizationJsonLd();
  assert.deepEqual(validateJsonLd(org), { valid: true, errors: [] });

  for (const loc of LOCATIONS) {
    const locSchema = buildLocationJsonLd({
      name: `Vicky's Gym — ${loc.shortName}`,
      slug: loc.slug,
      streetAddress: loc.address,
      locality: loc.area,
      postalCode: loc.postalCode,
      phone: loc.phoneDisplay,
      lat: loc.geo.lat,
      lng: loc.geo.lng,
      image: loc.heroImage,
      sameAs: loc.sameAs,
      weekdayOpens: loc.weekdayOpens,
      weekdayCloses: loc.weekdayCloses,
      sundayOpens: loc.sundayOpens,
      sundayCloses: loc.sundayCloses,
    });
    assert.deepEqual(validateJsonLd(locSchema), { valid: true, errors: [] });
  }

  const faqSchema = buildFaqJsonLd(HOMEPAGE_FAQS);
  assert.deepEqual(validateJsonLd(faqSchema), { valid: true, errors: [] });

  for (const article of BLOG_ARTICLES) {
    const articleSchema = buildArticleJsonLd({
      headline: article.title,
      description: article.metaDescription,
      slug: article.slug,
      datePublished: article.publishedDateIso,
      image: article.heroImage,
      authorName: article.author,
    });
    assert.deepEqual(validateJsonLd(articleSchema), { valid: true, errors: [] });
  }

  const crumbs = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Pricing', path: '/pricing' },
  ]);
  assert.deepEqual(validateJsonLd(crumbs), { valid: true, errors: [] });
});
