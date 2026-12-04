import React from 'react';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { EXTENDED_FAQS } from '@/lib/config/site';
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Frequently Asked Questions',
  description:
    'Answers on Vicky’s Gym fees (₹3,000/month), free trials, ₹49 day passes, ladies comfort, parking, showers, steam rooms, and Dahisar/Malad branch hours.',
  path: '/faq',
});

export default function FaqPage() {
  return (
    <>
      <StructuredData
        data={[
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'FAQ', path: '/faq' },
          ]),
          buildFaqJsonLd(EXTENDED_FAQS),
        ]}
      />
      <section className="bg-[var(--surface-950)] pt-28 pb-10 lg:pt-36 lg:pb-14 border-b border-[var(--surface-700)]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              HELP &amp; POLICIES
            </p>
            <h1 className="mt-4 font-display text-5xl font-extrabold uppercase tracking-[-0.02em] text-[var(--text-primary)] sm:text-6xl lg:text-7xl leading-[0.94]">
              Frequently Asked <span className="font-editorial italic font-normal normal-case">Questions.</span>
            </h1>
            <p className="mt-5 text-base text-[var(--text-secondary)] max-w-2xl">
              Everything you need to know before stepping onto the floor for your free trial.
            </p>
          </div>
        </div>
      </section>

      <FaqAccordion
        items={EXTENDED_FAQS}
        eyebrow="ALL QUESTIONS"
        heading="Pricing, trials, timings & facilities"
      />
      <FinalCtaBand />
    </>
  );
}
