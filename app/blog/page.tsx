import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock } from 'lucide-react';
import { BLOG_ARTICLES } from '@/lib/config/blog-data';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Fitness Guides & Local Mumbai Blog',
  description:
    'Practical strength, fat-loss, beginner gym checklists, and Dahisar East fitness guides written by the certified coaching team at Vicky’s Gym.',
  path: '/blog',
});

export default function BlogHubPage() {
  return (
    <>
      <StructuredData
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ])}
      />

      <section className="bg-[var(--surface-950)] pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl mb-14 border-b border-[var(--surface-700)] pb-8">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              TRAINING JOURNAL &amp; LOCAL GUIDES
            </p>
            <h1 className="mt-4 font-display text-5xl font-extrabold uppercase tracking-[-0.02em] text-[var(--text-primary)] sm:text-6xl lg:text-7xl leading-[0.94]">
              Practical lifting advice — <span className="font-editorial italic font-normal normal-case">zero hype.</span>
            </h1>
            <p className="mt-5 text-base text-[var(--text-secondary)] max-w-2xl">
              Honest guides on choosing a gym in Dahisar East, balancing weights with cardio, and
              walking into Day 1 with complete confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {BLOG_ARTICLES.map((post, idx) => (
              <article
                key={post.slug}
                className="group overflow-hidden border border-[var(--surface-700)] bg-[var(--surface-900)] flex flex-col justify-between"
              >
                <div>
                  <Link href={`/blog/${post.slug}`} className="block relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={post.heroImage}
                      alt={post.heroAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 bg-[#0B0B0A]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-primary)] border border-white/10">
                      ISSUE 0{idx + 1}
                    </span>
                  </Link>
                  <div className="p-6">
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                      <span>{post.category}</span>
                      <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{post.readTime}</span>
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-2xl font-extrabold uppercase text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors leading-tight">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {post.metaDescription}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[var(--surface-700)]">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)] hover:underline"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}
