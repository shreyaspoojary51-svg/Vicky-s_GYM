'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';
import { trackEvent } from '@/lib/analytics';

interface FinalCtaBandProps {
  headline?: string;
  subhead?: string;
}

export function FinalCtaBand({
  headline = 'Step onto the floor this week — your first session is on us.',
  subhead = 'Walk into Kokanipada, C.S. Road, Dahisar West, or Malad East for a guided tour and workout. Zero lock-in pressure.',
}: FinalCtaBandProps) {
  return (
    <section
      aria-label="Book your free trial"
      className="bg-[var(--accent)] text-[var(--accent-fg)] py-16 lg:py-20"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-xs font-bold uppercase tracking-[0.1em] opacity-75">
            NO OBLIGATION · INSTANT WHATSAPP CONFIRMATION
          </div>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl">
            {headline}
          </h2>
          <p className="mt-3 text-base opacity-85">{subhead}</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center shrink-0">
          <Link
            href="/free-trial"
            onClick={() => trackEvent('cta_click', { location: 'final_cta_band' })}
            className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[#0A0A0B] px-7 text-sm font-bold text-[#F5F5F0] hover:bg-[#1C1E24] transition-colors whitespace-nowrap"
          >
            <span>Book Free Trial</span>
            <ArrowRight className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          </Link>
          <a
            href={SITE_CONFIG.primaryPhoneHref}
            onClick={() => trackEvent('call_click', { location: 'final_cta_band' })}
            className="inline-flex h-13 items-center justify-center gap-2 rounded-full border-2 border-[#0A0A0B]/30 px-6 text-sm font-bold text-[#0A0A0B] hover:border-[#0A0A0B] transition-colors font-mono tabular-nums whitespace-nowrap"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{SITE_CONFIG.primaryPhoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
