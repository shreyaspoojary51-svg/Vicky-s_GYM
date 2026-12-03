'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Star } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { TESTIMONIALS } from '@/lib/config/site';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { cn } from '@/lib/utils';

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (paused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, prefersReduced]);

  const current = TESTIMONIALS[index];

  const prevSlide = () => setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % TESTIMONIALS.length);

  return (
    <section
      aria-labelledby="reviews-heading"
      className="bg-[var(--surface-900)] py-20 lg:py-28 border-t border-[var(--surface-700)]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
              245+ REVIEWS ACROSS DIRECTORIES
            </p>
            <h2
              id="reviews-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl"
            >
              What northern Mumbai lifters say
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((v) => !v)}
              aria-label={paused ? 'Resume review rotation' : 'Pause review rotation'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--surface-700)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
            >
              {paused ? (
                <Play className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous member review"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--surface-700)] text-[var(--text-primary)] hover:border-[var(--accent)]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next member review"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--surface-700)] text-[var(--text-primary)] hover:border-[var(--accent)]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className="rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-950)] p-7 sm:p-10 lg:p-12"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="max-w-3xl"
            >
              <div className="flex items-center gap-1 text-[var(--accent)]" aria-label="5 out of 5 stars">
                {Array.from({ length: current.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>

              <blockquote className="mt-5 font-display text-xl font-bold leading-snug text-[var(--text-primary)] sm:text-2xl lg:text-[1.75rem]">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <span className="font-bold text-[var(--text-primary)]">{current.author}</span>
                <span aria-hidden="true" className="text-[var(--text-secondary)]">
                  ·
                </span>
                <span className="text-[var(--text-secondary)]">{current.locality}</span>
                <span aria-hidden="true" className="text-[var(--text-secondary)]">
                  ·
                </span>
                <span className="font-mono text-xs text-[var(--accent)]">{current.source}</span>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center gap-2" role="tablist" aria-label="Choose review">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === index}
                aria-label={`Read review ${idx + 1} by ${item.author}`}
                onClick={() => setIndex(idx)}
                className={cn(
                  'h-2 rounded-full transition-all',
                  idx === index ? 'w-8 bg-[var(--accent)]' : 'w-2 bg-[var(--surface-700)] hover:bg-[var(--text-secondary)]'
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
