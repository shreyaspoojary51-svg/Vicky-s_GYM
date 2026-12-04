import React from 'react';
import Link from 'next/link';
import { TransformationShowcase } from '@/components/sections/TransformationShowcase';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Member Transformations & Stories',
  description:
    'Illustrative member transformation showcase for Vicky’s Gym & Fitness Centre in Dahisar East and Malad East. Real habits, coached lifting, zero crash diets.',
  path: '/transformations',
});

export default function TransformationsPage() {
  return (
    <>
      <StructuredData
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Transformations', path: '/transformations' },
        ])}
      />
      <section className="bg-[var(--surface-950)] pt-28 pb-6 lg:pt-36">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              PROGRESS BUILT SAFELY · DEMO SHOWCASE
            </p>
            <h1 className="mt-4 font-display text-5xl font-extrabold uppercase tracking-[-0.02em] text-[var(--text-primary)] sm:text-6xl lg:text-7xl leading-[0.94]">
              Sustainable change, <span className="font-editorial italic font-normal normal-case">not 30-day gimmicks.</span>
            </h1>
            <p className="mt-5 text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              Consistent strength training, practical Indian home nutrition, and attentive floor
              coaching deliver lasting results. See our{' '}
              <Link href="/disclaimer" className="text-[var(--accent)] underline underline-offset-4">
                Health &amp; Fitness Disclaimer
              </Link>{' '}
              for full safety guidance.
            </p>
          </div>
        </div>
      </section>

      <TransformationShowcase compact={false} />
      <FinalCtaBand />
    </>
  );
}
