import React from 'react';
import { Reveal } from '@/components/motion/MotionPrimitives';

const TICKER_ITEMS = [
  'COMPARE THE COMMUTE',
  'VISIT AT YOUR REAL TRAINING TIME',
  'CHECK EQUIPMENT QUEUES',
  'ASK FOR THE COMPLETE PRICE',
  'VERIFY COACHING SUPPORT',
  'NO CARD DETAILS ONLINE',
  'REQUESTS NEED MANUAL CONFIRMATION',
];

const DECISION_ITEMS = [
  {
    value: '4',
    label: 'Decision checks',
    note: 'Compare floor fit, coaching fit, routine fit and the complete written offer.',
  },
  {
    value: '3',
    label: 'Branch previews',
    note: 'Draft branch information remains subject to owner approval before public launch.',
  },
  {
    value: '<2 min',
    label: 'Request form',
    note: 'Share a preferred branch and time window in one short form.',
  },
  {
    value: '₹0',
    label: 'Online card charge',
    note: 'The request form does not collect payment or create a membership.',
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
                  className="mx-6 inline-flex items-center gap-6 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.17em] text-white/62"
                >
                  {item}
                  <span className="h-1.5 w-1.5 bg-[var(--accent)]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="border-b border-white/10 bg-[#0B0B0A] py-14 text-[var(--text-primary)]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <Reveal>
            <p id="decision-facts-heading" className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
              DEMO-SAFE DECISION FACTS
            </p>
            <div className="mt-6 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {DECISION_ITEMS.map((item) => (
                <div key={item.label} className="bg-[#10100F] p-6 lg:min-h-48">
                  <p className="font-display text-4xl font-extrabold uppercase tracking-[-0.02em] text-white">
                    {item.value}
                  </p>
                  <h3 className="mt-3 font-display text-xl font-bold uppercase">{item.label}</h3>
                  <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">{item.note}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[var(--text-secondary)]">
              Prices, opening hours, branch facilities, trainer credentials and complimentary-session terms are intentionally excluded here until the owner approves them.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
