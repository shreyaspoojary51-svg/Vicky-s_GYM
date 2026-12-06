'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '@/lib/config/site';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { cn } from '@/lib/utils';

const PILLAR_MEDIA = [
  {
    src: '/images/hero-gym-floor.jpg',
    alt: 'Demonstration image of a strength-training floor used for layout review',
    caption: 'DEMO MEDIA · FLOOR LAYOUT REFERENCE',
  },
  {
    src: '/images/coach-session.jpg',
    alt: 'Demonstration image of a coach reviewing lifting posture',
    caption: 'DEMO MEDIA · COACHING INTERACTION',
  },
  {
    src: '/images/functional-turf.jpg',
    alt: 'Demonstration image of a functional-training zone',
    caption: 'DEMO MEDIA · TRAINING-ZONE REFERENCE',
  },
  {
    src: '/images/cardio-steam.jpg',
    alt: 'Demonstration image of cardio and recovery areas',
    caption: 'DEMO MEDIA · AMENITY REFERENCE',
  },
] as const;

const PILLARS = [
  {
    eyebrow: '01 / FLOOR FIT',
    title: 'Inspect the space you will actually use.',
    body: 'Visit at your normal training time, check queues around your core movements and compare the available floor space with your routine.',
    prompt: 'Ask: can I complete my usual session without avoidable waiting?',
  },
  {
    eyebrow: '02 / COACHING FIT',
    title: 'Test one explanation, not a sales promise.',
    body: 'Ask the on-floor team to explain one movement, one progression and what support looks like after the first visit.',
    prompt: 'Ask: do I leave knowing what to do next?',
  },
  {
    eyebrow: '03 / ROUTINE FIT',
    title: 'Choose for consistency, not novelty.',
    body: 'Compare the branch, commute and training zones against the sessions you can repeat each week. Confirm every facility directly before paying.',
    prompt: 'Ask: can this routine survive a busy weekday?',
  },
  {
    eyebrow: '04 / VALUE FIT',
    title: 'Verify the complete offer in writing.',
    body: 'Confirm the current fee, duration, taxes, included services, freeze rules and cancellation terms with the gym team.',
    prompt: 'Ask: what is included, excluded and payable today?',
  },
] as const;

export function ValueGrid() {
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeMedia = PILLAR_MEDIA[activeIdx] ?? PILLAR_MEDIA[0];

  return (
    <section
      aria-labelledby="why-vickys-heading"
      className="border-t border-[var(--paper-rule)] bg-[var(--paper-100)] py-20 text-[var(--paper-ink)] lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <Reveal className="grid gap-8 border-b border-[var(--paper-rule)] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--paper-muted)]">
              02 / DECISION FRAMEWORK
            </p>
            <h2
              id="why-vickys-heading"
              className="mt-4 max-w-4xl font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-[-0.025em] sm:text-6xl lg:text-7xl"
            >
              Judge the gym on the details that shape attendance.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[var(--paper-muted)] lg:col-span-4 lg:text-base">
            This demo does not treat unapproved facilities, credentials or outcomes as proof. Use the visit to verify the operating facts that matter to your routine.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-2 lg:col-span-5">
            {PILLARS.map((pillar, index) => {
              const active = index === activeIdx;
              return (
                <button
                  key={pillar.eyebrow}
                  type="button"
                  onClick={() => setActiveIdx(index)}
                  aria-pressed={active}
                  className={cn(
                    'w-full border-l-2 px-5 py-5 text-left transition-colors',
                    active
                      ? 'border-[var(--accent)] bg-black/[0.04]'
                      : 'border-[var(--paper-rule)] hover:border-[var(--paper-muted)]'
                  )}
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--paper-muted)]">
                    {pillar.eyebrow}
                  </span>
                  <span className="mt-2 block font-display text-2xl font-bold uppercase leading-tight">
                    {pillar.title}
                  </span>
                  <span className={cn('mt-3 block text-sm leading-relaxed text-[var(--paper-muted)]', !active && 'lg:hidden')}>
                    {pillar.body}
                  </span>
                  <span className={cn('mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent)]', active ? 'block' : 'hidden')}>
                    {pillar.prompt}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#171715]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMedia.src}
                  initial={prefersReduced ? false : { opacity: 0, scale: 1.025 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0 }}
                  transition={{ duration: prefersReduced ? 0 : 0.32 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeMedia.src}
                    alt={activeMedia.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover opacity-80 grayscale-[0.18]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white sm:p-7">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/80">
                      {activeMedia.caption}
                    </p>
                    <span className="border border-amber-300/40 bg-black/70 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-amber-100">
                      Replace before launch
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-5 flex flex-col gap-4 border-t border-[var(--paper-rule)] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl text-xs leading-relaxed text-[var(--paper-muted)]">
                Images are demonstration assets for design review. They do not verify a branch, trainer, facility or service.
              </p>
              <Link
                href="/free-trial"
                className="inline-flex shrink-0 items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors hover:text-[var(--accent)]"
              >
                Request a visit <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <p className="sr-only">{SITE_CONFIG.shortName} website demonstration decision framework.</p>
      </div>
    </section>
  );
}
