import React from 'react';
import Image from 'next/image';
import { Check, Clock, ShieldCheck, Star } from 'lucide-react';
import { FreeTrialForm } from '@/components/forms/FreeTrialForm';
import { StructuredData } from '@/components/seo/StructuredData';
import { SITE_CONFIG } from '@/lib/config/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Book Your Free Trial',
  description:
    'Reserve a complimentary gym floor tour and workout at Vicky’s Gym in Dahisar East (Kokanipada, C.S. Road, Maratha Colony), Dahisar West, or Malad East.',
  path: '/free-trial',
});

export default function FreeTrialPage() {
  return (
    <div className="bg-[var(--surface-950)] pt-28 pb-20 lg:pt-36 lg:pb-28">
      <StructuredData
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Book Free Trial', path: '/free-trial' },
        ])}
      />

      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-12 border-b border-[var(--surface-700)] pb-8">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            FREE TRIAL BOOKING · UNDER 2 MINUTES
          </p>
          <h1 className="mt-4 font-display text-5xl font-extrabold uppercase tracking-[-0.02em] text-[var(--text-primary)] sm:text-6xl lg:text-7xl leading-[0.94]">
            Step onto the floor <span className="font-editorial italic font-normal normal-case">before you pay.</span>
          </h1>
          <p className="mt-5 text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
            Pick your nearest Vicky&apos;s Gym branch and preferred time window. Walk in for a full
            floor tour, equipment trial, and 10-minute form check with a certified coach.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Primary Single-Column Form */}
          <div className="lg:col-span-7">
            <FreeTrialForm />
          </div>

          {/* Desktop / Tablet Trainer Trust Sidebar */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="overflow-hidden border border-[var(--surface-700)] bg-[var(--surface-900)]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/coach-session.jpg"
                  alt="Certified Vicky's Gym trainer welcoming a member on the floor"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#131311] via-transparent to-transparent"
                />
              </div>
              <div className="p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                  <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>4.3★ AVERAGE · 245+ REVIEWS</span>
                </div>
                <h2 className="font-display text-2xl font-extrabold uppercase text-[var(--text-primary)] leading-none">
                  What happens during your trial
                </h2>
                <ul className="divide-y divide-[var(--surface-700)] text-sm text-[var(--text-secondary)]">
                  {[
                    'Guided tour of our AC strength floor, cardio studio, turf lane, and steam recovery area.',
                    'Quick movement & goal discussion with a certified floor trainer.',
                    'Full introductory workout — zero hard-sell pressure afterward.',
                    'Honest printed fee sheet starting at ₹3,000/month (₹5,500/quarter).',
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-3 py-3">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border border-[var(--surface-700)] bg-[var(--surface-900)] p-6 space-y-3 text-xs text-[var(--text-secondary)]">
              <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--text-primary)]">
                <Clock className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>Open 7 Days a Week</span>
              </div>
              <p className="font-mono tabular-nums text-[var(--text-primary)]">
                {SITE_CONFIG.hoursSummary}
              </p>
              <div className="flex items-center gap-2 pt-3 border-t border-[var(--surface-700)]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>
                  DPDP-aligned privacy: your number is used strictly to confirm your branch trial.
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
