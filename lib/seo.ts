import type { Metadata } from 'next';
import { PUBLIC_SITE_ENABLED } from './runtime-config';

export const CANONICAL_DOMAIN = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.vickysgym.in';

export function buildCanonicalUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return normalized === '/' ? CANONICAL_DOMAIN : `${CANONICAL_DOMAIN}${normalized}`;
}

export interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  index?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = '/images/hero-gym-floor.jpg',
  type = 'website',
  publishedTime,
  index = true,
}: PageMetaInput): Metadata {
  const canonical = buildCanonicalUrl(path);
  const allowIndexing = PUBLIC_SITE_ENABLED && index;
  return {
    title,
    description,
    robots: {
      index: allowIndexing,
      follow: allowIndexing,
      noarchive: !allowIndexing,
      nosnippet: !allowIndexing,
    },
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Vicky's Gym & Fitness Centre",
      locale: 'en_IN',
      type,
      ...(publishedTime ? { publishedTime } : {}),
      images: [{ url: `${CANONICAL_DOMAIN}${image}`, width: 1200, height: 675, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [`${CANONICAL_DOMAIN}${image}`] },
  };
}

export interface JsonLdObject {
  '@context': string;
  '@type': string | string[];
  [key: string]: unknown;
}

export function buildOrganizationJsonLd(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ExerciseGym'],
    '@id': `${CANONICAL_DOMAIN}/#organization`,
    name: "Vicky's Gym & Fitness Centre",
    url: CANONICAL_DOMAIN,
    logo: `${CANONICAL_DOMAIN}/brand/vickys-gym-icon.svg`,
    telephone: '+91-98334-87070',
    email: 'vivekkadam7070@gmail.com',
    areaServed: ['Dahisar East', 'Dahisar West', 'Malad East', 'Mumbai'],
  };
}

interface LocationJsonLdInput {
  name: string;
  slug: string;
  streetAddress: string;
  locality: string;
  postalCode: string;
  phone: string;
  lat: number;
  lng: number;
  image: string;
  sameAs?: string[];
  weekdayOpens: string;
  weekdayCloses: string;
  sundayOpens: string;
  sundayCloses: string;
}

export function buildLocationJsonLd(input: LocationJsonLdInput): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'ExerciseGym',
    '@id': `${CANONICAL_DOMAIN}/locations/${input.slug}/#gym`,
    name: input.name,
    url: `${CANONICAL_DOMAIN}/locations/${input.slug}`,
    image: `${CANONICAL_DOMAIN}${input.image}`,
    telephone: input.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: input.streetAddress,
      addressLocality: input.locality,
      addressRegion: 'Maharashtra',
      postalCode: input.postalCode,
      addressCountry: 'IN',
    },
    geo: { '@type': 'GeoCoordinates', latitude: input.lat, longitude: input.lng },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: input.weekdayOpens, closes: input.weekdayCloses },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: input.sundayOpens, closes: input.sundayCloses },
    ],
    ...(input.sameAs?.length ? { sameAs: input.sameAs } : {}),
    parentOrganization: { '@id': `${CANONICAL_DOMAIN}/#organization` },
  };
}

export function buildFaqJsonLd(items: Array<{ question: string; answer: string }>): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem', position: index + 1, name: item.name, item: buildCanonicalUrl(item.path),
    })),
  };
}

interface ArticleJsonLdInput {
  headline: string;
  description: string;
  slug: string;
  datePublished: string;
  image: string;
  authorName: string;
}

export function buildArticleJsonLd(input: ArticleJsonLdInput): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    datePublished: input.datePublished,
    dateModified: input.datePublished,
    image: `${CANONICAL_DOMAIN}${input.image}`,
    mainEntityOfPage: `${CANONICAL_DOMAIN}/blog/${input.slug}`,
    author: { '@type': 'Organization', name: input.authorName },
    publisher: { '@id': `${CANONICAL_DOMAIN}/#organization` },
  };
}

export function validateJsonLd(data: JsonLdObject): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (data['@context'] !== 'https://schema.org') errors.push('Missing schema.org context');
  if (!data['@type']) errors.push('Missing @type');
  const serialized = JSON.stringify(data);
  if (/undefined/.test(serialized)) errors.push('Contains undefined value');
  return { valid: errors.length === 0, errors };
}
