'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';
import { trackEvent } from '@/lib/analytics';

interface FinalCtaBandProps { headline?: string; subhead?: string }

export function FinalCtaBand({
  headline = 'Inspect the floor first.',
  subhead = 'Request a visit at your preferred branch. The gym team must confirm availability before you travel.',
}: FinalCtaBandProps) {
  return (
    <section aria-label="Request a gym visit" className="relative overflow-hidden bg-[#0B0B0A] py-24 text-[var(--text-primary)] border-t border-white/10 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 film-grain opacity-60" />
      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">NO CARD DETAILS · MANUAL CONFIRMATION</div>
        <h2 className="mt-4 font-display font-extrabold uppercase leading-[0.88] tracking-[-0.025em] text-[clamp(3rem,8.5vw,7.4rem)]">{headline}</h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">{subhead}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/free-trial" onClick={() => trackEvent('cta_click', { placement: 'final_band' })} className="inline-flex h-13 items-center justify-center gap-2 bg-[var(--accent)] px-7 font-mono text-xs font-bold uppercase tracking-[0.14em] text-black"><ArrowUpRight className="h-4 w-4" /> Request a visit</Link>
          <a href={SITE_CONFIG.primaryPhoneHref} onClick={() => trackEvent('call_click', { placement: 'final_band' })} className="inline-flex h-13 items-center justify-center gap-2 border border-white/20 px-7 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)]"><Phone className="h-4 w-4" /> Call {SITE_CONFIG.primaryPhoneDisplay}</a>
        </div>
        <p className="mt-5 text-xs text-[var(--text-muted)]">A request is not a booking. Pricing, inclusions and branch facilities should be confirmed with the gym before payment.</p>
      </div>
    </section>
  );
}
