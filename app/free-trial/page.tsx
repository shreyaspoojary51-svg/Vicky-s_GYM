import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check, Clock, ShieldCheck } from 'lucide-react';
import { FreeTrialForm } from '@/components/forms/FreeTrialForm';
import { StructuredData } from '@/components/seo/StructuredData';
import { SITE_CONFIG } from '@/lib/config/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Request a Trial Visit',
  description:
    'Request a trial visit at a Vicky’s Gym branch in Dahisar or Malad. The gym team confirms availability manually and no card details are collected online.',
  path: '/free-trial',
});

const VISIT_STEPS = [
  'Visit at the time you would normally train, so you see real equipment availability.',
  'Discuss your goal and one movement with a floor coach.',
  'Try the equipment you plan to use before deciding anything.',
  'Ask for the complete written fee sheet before you pay.',
];

export default function FreeTrialPage() {
  return (
    <div className="bg-[var(--surface-950)] pt-28 pb-20 lg:pt-36 lg:pb-28">
      <StructuredData
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Request a Trial Visit', path: '/free-trial' },
        ])}
      />

      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-12 border-b border-[var(--surface-700)] pb-8">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            TRIAL VISIT REQUEST · UNDER 2 MINUTES
          </p>
          <h1 className="mt-4 font-display text-5xl font-extrabold uppercase tracking-[-0.02em] text-[var(--text-primary)] sm:text-6xl lg:text-7xl leading-[0.94]">
            Step onto the floor <span className="font-editorial italic font-normal normal-case">before you pay.</span>
          </h1>
          <p className="mt-5 text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
            Pick your preferred branch and time window. The gym team confirms availability by phone
            or WhatsApp before your visit. Sending this form does not reserve a slot or create a
            membership.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7">
            <FreeTrialForm />
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="overflow-hidden border border-[var(--surface-700)] bg-[var(--surface-900)]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/coach-session.jpg"
                  alt="Demonstration image: a coach guiding a member on a gym floor"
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
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                  Demonstration media · branch photos pending
                </p>
                <h2 className="font-display text-2xl font-extrabold uppercase text-[var(--text-primary)] leading-none">
                  How to use your trial visit
                </h2>
                <ul className="divide-y divide-[var(--surface-700)] text-sm text-[var(--text-secondary)]">
                  {VISIT_STEPS.map((point) => (
                    <li key={point} className="flex items-start gap-3 py-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border border-[var(--surface-700)] bg-[var(--surface-900)] p-6 space-y-3 text-xs text-[var(--text-secondary)]">
              <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--text-primary)]">
                <Clock className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>Draft opening hours</span>
              </div>
              <p className="font-mono tabular-nums text-[var(--text-primary)]">{SITE_CONFIG.hoursSummary}</p>
              <p>Hours are pending owner confirmation. Call the branch before travelling.</p>
              <div className="flex items-start gap-2 pt-3 border-t border-[var(--surface-700)]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>
                  Your details are used only to respond to this request. Read the{' '}
                  <Link href="/privacy" className="underline">privacy notice</Link>.
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
