import React from 'react';
import { TrainersDirectory } from '@/components/sections/TrainersDirectory';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { VERIFIED_PUBLIC_CONTENT } from '@/lib/runtime-config';

export const metadata = buildPageMetadata({
  title: 'Training Team Preview',
  description: 'Preview the coaching team layout for Vicky’s Gym. Names, credentials and branch assignments remain unpublished until owner approval.',
  path: '/trainers',
  index: VERIFIED_PUBLIC_CONTENT,
});

export default function TrainersPage() {
  return (
    <>
      <StructuredData data={buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Training Team Preview', path: '/trainers' }])} />
      <section className="bg-[var(--surface-950)] pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 border border-amber-400/30 bg-amber-400/10 p-4 text-sm leading-relaxed text-amber-100">
            Demo content: trainer names, photographs, experience and credentials must be approved by the gym owner before publication.
          </div>
          <div className="max-w-3xl mb-14 border-b border-[var(--surface-700)] pb-8">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">TRAINING TEAM · CONTENT UNDER REVIEW</p>
            <h1 className="mt-4 font-display text-5xl font-extrabold uppercase tracking-[-0.02em] text-[var(--text-primary)] sm:text-6xl lg:text-7xl leading-[0.94]">Meet the team layout.</h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">This route demonstrates how approved coach profiles will be presented. Do not treat the current profile details as verified public credentials.</p>
          </div>
          <TrainersDirectory />
        </div>
      </section>
      <FinalCtaBand headline="Visit the floor before choosing." subhead="Request a branch visit and ask who will be available to guide your first session." />
    </>
  );
}
