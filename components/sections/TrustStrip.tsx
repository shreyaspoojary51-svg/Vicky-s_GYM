import React from 'react';
import { Reveal } from '@/components/motion/MotionPrimitives';

const TICKER_ITEMS = [
  'KOKANIPADA',
  'C.S. ROAD',
  'MALAD EAST',
  'PUBLISHED MEMBERSHIP PRICES',
  'TRIAL BEFORE MEMBERSHIP',
  'NO CARD TO REQUEST',
  'WHATSAPP CONFIRMATION',
];

const PROOF_ITEMS = [
  {
    value: '₹3,000',
    label: 'Monthly plan',
    note: 'The entry membership price is visible before you visit.',
  },
  {
    value: '3',
    label: 'Detailed branch guides',
    note: 'Compare access, hours, directions and floor features by location.',
  },
  {
    value: '<2 min',
    label: 'Trial request',
    note: 'Choose a branch, time window and training goal in one short form.',
  },
  {
    value: '₹0',
    label: 'Card charge',
    note: 'Submitting a trial request does not enrol you or collect card details.',
  },
];

export function TrustStrip() {
  return (
    <section aria-labelledby="decision-facts-heading">
      <div className="overflow-hidden border-y border-white/10 bg-[#131311] py-3.5">
        <div className="animate-gym-marquee" aria-hidden="true">
          {[0, 1].map((duplicate) => (
            <div key={duplicate} className="flex shrink-0 items-center">
              {TICKER_ITEMS.map((item) => (
                <span
                  key={`${duplicate}-${item}`}
                  className="mx-6 inline-flex items-center gap-6 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-secondary)]"
                >
                  <span>{item}</span>
                  <span className="h-1 w-1 bg-[var(--accent)]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="border-b border-[var(--paper-rule)] bg-[var(--paper-100)] text-[var(--paper-ink)]">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:px-12 lg:py-18">
          <Reveal className="grid gap-7 border-b border-[var(--paper-rule)] pb-9 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--paper-muted)]">
                01 / DECISION FACTS
              </p>
              <h2
                id="decision-facts-heading"
                className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.02em] sm:text-5xl"
              >
                Facts before hype.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-[var(--paper-muted)] lg:col-span-6 lg:col-start-7">
              The first decision should be simple: inspect the branch, understand the price and
              experience a coached session before discussing membership.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4">
            {PROOF_ITEMS.map((item, index) => (
              <Reveal
                key={item.label}
                delay={index * 0.06}
                className="border-b border-[var(--paper-rule)] py-8 sm:odd:border-r sm:px-6 sm:first:pl-0 lg:border-b-0 lg:border-r lg:px-7 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
              >
                <p className="font-display text-4xl font-extrabold uppercase tracking-[-0.03em] text-[var(--paper-ink)]">
                  {item.value}
                </p>
                <h3 className="mt-3 font-display text-lg font-bold uppercase tracking-[0.02em]">
                  {item.label}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[var(--paper-muted)]">{item.note}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
