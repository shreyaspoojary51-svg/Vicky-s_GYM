import React from 'react';
import { SITE_CONFIG } from '@/lib/config/site';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Health & Fitness Disclaimer',
  description:
    'Medical clearance notice, realistic fitness expectations, and nutrition guidance disclaimer for Vicky’s Gym & Fitness Centre.',
  path: '/disclaimer',
});

export default function DisclaimerPage() {
  return (
    <article className="bg-[var(--surface-950)] pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-[var(--surface-700)] pb-6">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            SAFETY &amp; TRANSPARENCY
          </p>
          <h1 className="mt-3 font-display text-5xl font-extrabold uppercase text-[var(--text-primary)] sm:text-6xl leading-[0.95]">
            Health &amp; Fitness Disclaimer
          </h1>
          <p className="mt-3 font-mono text-xs text-[var(--text-secondary)]">
            {SITE_CONFIG.legalName} · Mumbai
          </p>
        </div>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
            1. Not Medical Advice
          </h2>
          <p>
            All workout programs, blog articles, exercise demonstrations, and general nutrition
            suggestions shared on {SITE_CONFIG.domain} or by our floor trainers are strictly for
            general fitness and educational purposes. They do not constitute medical advice,
            diagnosis, or clinical treatment.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
            2. Consult a Qualified Physician First
          </h2>
          <p>
            Before beginning any new resistance training, cardiovascular, or conditioning program —
            especially if you have pre-existing cardiovascular, respiratory, orthopedic, metabolic,
            or post-surgical conditions, or are pregnant — please consult a qualified medical doctor.
            Stop exercising immediately if you experience dizziness, chest discomfort, or sharp pain.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
            3. Individual Results Vary
          </h2>
          <p>
            Fat loss, muscle strength, stamina, and body-recomposition outcomes vary significantly
            between individuals depending on training frequency, nutrition, sleep, genetics, and
            starting baseline. Vicky&apos;s Gym makes zero guaranteed weight-loss or clinical cure
            claims. Transformation entries shown in this demo are clearly marked as illustrative
            placeholder content awaiting consent-signed client assets.
          </p>
        </section>
      </div>
    </article>
  );
}
