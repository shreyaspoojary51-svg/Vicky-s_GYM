import React from 'react';
import { TrainersDirectory } from '@/components/sections/TrainersDirectory';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Certified Trainers & Floor Coaches',
  description:
    'Meet Vicky’s Gym certified floor coaches across Dahisar East and Malad East — specializing in fat loss, strength mechanics, functional turf, and beginner onboarding.',
  path: '/trainers',
});

export default function TrainersPage() {
  return (
    <>
      <StructuredData
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Trainers', path: '/trainers' },
        ])}
      />
      <section className="bg-[var(--surface-950)] pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl mb-14 border-b border-[var(--surface-700)] pb-8">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              COACHES WHO ACTUALLY COACH
            </p>
            <h1 className="mt-4 font-display text-5xl font-extrabold uppercase tracking-[-0.02em] text-[var(--text-primary)] sm:text-6xl lg:text-7xl leading-[0.94]">
              Certified floor coaches <span className="font-editorial italic font-normal normal-case">every shift.</span>
            </h1>
            <p className="mt-5 text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              General form supervision and beginner onboarding are included with every membership —
              with optional 1-on-1 Personal Training available when you want dedicated programming.
            </p>
          </div>

          <TrainersDirectory />
        </div>
      </section>
      <FinalCtaBand
        headline="Meet our coaches in person during your free trial"
        subhead="Walk in for a 10-minute form check and a custom starter roadmap matched to your schedule."
      />
    </>
  );
}
