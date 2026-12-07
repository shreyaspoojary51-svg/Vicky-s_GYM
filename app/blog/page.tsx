import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock } from 'lucide-react';
import { BLOG_ARTICLES } from '@/lib/config/blog-data';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { VERIFIED_PUBLIC_CONTENT } from '@/lib/runtime-config';

export const metadata = buildPageMetadata({
  title: 'Fitness Guides & Local Mumbai Blog',
  description: 'Practical training, fat-loss, beginner and local gym checklists from the Vicky’s Gym website team.',
  path: '/blog',
  index: VERIFIED_PUBLIC_CONTENT,
});

export default function BlogHubPage() {
  return (
    <>
      <StructuredData data={buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }])} />
      <section className="bg-[var(--surface-950)] pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="mb-8 border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-100">Draft editorial content. Exercise and local-business claims require owner or qualified-review approval before indexing.</div>
          <div className="max-w-3xl mb-14 border-b border-[var(--surface-700)] pb-8"><p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">TRAINING JOURNAL · DRAFT LIBRARY</p><h1 className="mt-4 font-display text-5xl font-extrabold uppercase tracking-[-0.02em] text-[var(--text-primary)] sm:text-6xl lg:text-7xl leading-[0.94]">Practical guides, not promises.</h1><p className="mt-6 text-base leading-relaxed text-[var(--text-secondary)]">Use these drafts as starting points, not medical advice or verified statements about a branch.</p></div>
          <div className="grid gap-6 lg:grid-cols-3">{BLOG_ARTICLES.map((article) => <article key={article.slug} className="overflow-hidden border border-white/10 bg-white/[0.025]"><div className="relative aspect-[16/10]"><Image src={article.heroImage} alt={article.heroAlt} fill className="object-cover" sizes="(min-width:1024px) 33vw, 100vw" /></div><div className="p-6"><p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">{article.category}</p><h2 className="mt-3 font-display text-2xl font-bold uppercase leading-tight text-[var(--text-primary)]"><Link href={`/blog/${article.slug}`}>{article.title}</Link></h2><p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">{article.metaDescription}</p><div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[var(--text-muted)]"><span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{article.readTime}</span><Link href={`/blog/${article.slug}`} className="inline-flex items-center gap-1 text-[var(--text-primary)]">Read draft <ArrowRight className="h-3.5 w-3.5" /></Link></div></div></article>)}</div>
        </div>
      </section>
      <FinalCtaBand />
    </>
  );
}
