'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { TESTIMONIALS } from '@/lib/config/site';

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (paused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, prefersReduced]);

  const current = TESTIMONIALS[index];
  const prevSlide = () => setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % TESTIMONIALS.length);

  return (
    <section
      aria-labelledby="reviews-heading"
      className="bg-[var(--paper-100)] text-[var(--paper-ink)] py-20 lg:py-28 border-t border-[var(--paper-rule)]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between pb-10 border-b border-[var(--paper-rule)]">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--paper-muted)]">
              07 / VERIFIED MEMBER VOICES · 245+ PUBLIC REVIEWS
            </div>
            <h2
              id="reviews-heading"
              className="mt-2 font-display text-3xl font-extrabold uppercase tracking-[-0.01em] sm:text-5xl"
            >
              Word on the Dahisar floor.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs tracking-[0.16em] text-[var(--paper-muted)] tabular-nums">
              0{index + 1} / 0{TESTIMONIALS.length}
            </span>
            <button
              type="button"
              onClick={() => setPaused((v) => !v)}
              aria-label={paused ? 'Resume review rotation' : 'Pause review rotation'}
              className="inline-flex h-10 w-10 items-center justify-center border border-[var(--paper-rule)] text-[var(--paper-ink)] hover:border-[var(--paper-ink)] transition-colors"
            >
              {paused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous member review"
              className="inline-flex h-10 w-10 items-center justify-center border border-[var(--paper-rule)] text-[var(--paper-ink)] hover:border-[var(--paper-ink)] transition-colors"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next member review"
              className="inline-flex h-10 w-10 items-center justify-center border border-[var(--paper-rule)] text-[var(--paper-ink)] hover:border-[var(--paper-ink)] transition-colors"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className="pt-12 lg:pt-16"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="max-w-5xl"
            >
              <blockquote className="font-editorial italic text-3xl leading-[1.15] text-[var(--paper-ink)] sm:text-5xl lg:text-[3.4rem]">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs uppercase tracking-[0.16em]">
                <span className="font-bold text-[var(--paper-ink)]">{current.author}</span>
                <span aria-hidden="true" className="text-[var(--paper-muted)]">
                  /
                </span>
                <span className="text-[var(--paper-muted)]">{current.locality}</span>
                <span aria-hidden="true" className="text-[var(--paper-muted)]">
                  /
                </span>
                <span className="text-[var(--accent)] font-semibold">{current.source}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
