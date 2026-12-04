'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';
import { trackEvent } from '@/lib/analytics';

interface FinalCtaBandProps {
  headline?: string;
  subhead?: string;
}

export function FinalCtaBand({
  headline = 'Step onto the floor.',
  subhead = 'Walk into Kokanipada, C.S. Road, Maratha Colony, Dahisar West, or Malad East this week — your first coached workout is on us.',
}: FinalCtaBandProps) {
  return (
    <section
      aria-label="Book your free trial"
      className="relative overflow-hidden bg-[#0B0B0A] text-[var(--text-primary)] py-24 lg:py-32 border-t border-white/10"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 film-grain opacity-60" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
          NO LOCK-IN · INSTANT WHATSAPP CONFIRMATION
        </div>

        <h2 className="mt-4 font-display font-extrabold uppercase leading-[0.88] tracking-[-0.025em] text-[clamp(3rem,8.5vw,7.4rem)]">
          {headline}{' '}
          <span className="font-editorial italic font-normal lowercase text-[var(--accent)] block sm:inline">
            First session&apos;s on us.
          </span>
        </h2>

        <div className="mt-10 flex flex-col gap-6 border-t border-white/15 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-xl text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {subhead}
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center shrink-0">
            <Link
              href="/free-trial"
              onClick={() => trackEvent('cta_click', { location: 'final_cta_band' })}
              className="inline-flex h-13 items-center justify-center gap-2.5 bg-[var(--accent)] px-8 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap"
            >
              <span>Book Free Trial</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={SITE_CONFIG.primaryPhoneHref}
              onClick={() => trackEvent('call_click', { location: 'final_cta_band' })}
              className="inline-flex h-13 items-center justify-center gap-2 border border-white/25 px-7 font-mono text-xs font-semibold tracking-[0.1em] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>{SITE_CONFIG.primaryPhoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
