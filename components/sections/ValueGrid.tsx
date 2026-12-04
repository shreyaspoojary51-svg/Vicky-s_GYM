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
    alt: 'Full-floor air-conditioned strength training floor at Vicky’s Gym Dahisar East',
    caption: 'KOKANIPADA FLAGSHIP · FULL-FLOOR HVAC',
  },
  {
    src: '/images/coach-session.jpg',
    alt: 'Certified Vicky’s Gym trainer checking member lifting posture',
    caption: 'C.S. ROAD STUDIO · CERTIFIED FLOOR COACHING',
  },
  {
    src: '/images/functional-turf.jpg',
    alt: 'Outdoor synthetic turf lane with weighted sleds and battle ropes',
    caption: 'DAHISAR EAST · SYNTHETIC SLED & TURF LANE',
  },
  {
    src: '/images/cardio-steam.jpg',
    alt: 'Cardio studio and stone detox steam recovery suite',
    caption: 'RECOVERY SUITE · SHOWERS, LOCKERS & STEAM',
  },
];

export function ValueGrid() {
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeMedia = PILLAR_MEDIA[activeIdx] ?? PILLAR_MEDIA[0];

  return (
    <section
      aria-labelledby="why-vickys-heading"
      className="bg-[var(--paper-100)] text-[var(--paper-ink)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          {/* Left Interactive Editorial Index (Zero SaaS Cards) */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--paper-muted)]">
                02 / THE TRAINING HOUSE DISCIPLINES
              </div>
              <h2
                id="why-vickys-heading"
                className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em] text-[var(--paper-ink)] sm:text-5xl"
              >
                Four fundamentals.{' '}
                <span className="font-editorial italic font-normal lowercase">Zero</span> shortcuts.
              </h2>
            </Reveal>

            <div className="mt-10 border-t border-[var(--paper-rule)] divide-y divide-[var(--paper-rule)]">
              {SITE_CONFIG.valuePillars.map((pillar, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={pillar.index}
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    aria-pressed={isActive}
                    className={cn(
                      'group w-full py-6 text-left transition-colors',
                      isActive ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                    )}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-baseline gap-5 sm:gap-8">
                        <span
                          className={cn(
                            'font-display text-3xl sm:text-4xl font-extrabold tabular-nums leading-none transition-colors',
                            isActive ? 'text-[var(--accent)]' : 'text-[#8F897B]'
                          )}
                        >
                          {pillar.index}
                        </span>
                        <div>
                          <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-[0.02em] text-[var(--paper-ink)]">
                            {pillar.title}
                          </h3>
                          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--paper-muted)]">
                            {pillar.headline} · {pillar.metric}
                          </p>
                          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--paper-muted)]">
                            {pillar.description}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight
                        className={cn(
                          'mt-1 h-5 w-5 shrink-0 transition-transform duration-300',
                          isActive
                            ? 'text-[var(--accent)] translate-x-0.5 -translate-y-0.5'
                            : 'text-[var(--paper-muted)]'
                        )}
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--paper-ink)] border-b border-[var(--paper-ink)] pb-1 hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
              >
                <span>Inspect Full Equipment Floor</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Sticky Editorial Photograph Frame */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#131311]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMedia.src}
                  initial={prefersReduced ? false : { opacity: 0.25, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0.25 }}
                  transition={{ duration: 0.45 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeMedia.src}
                    alt={activeMedia.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 flex items-center justify-between text-white">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
                  {activeMedia.caption}
                </span>
                <span className="font-mono text-[10px] text-[var(--accent)]">
                  0{activeIdx + 1} / 04
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
