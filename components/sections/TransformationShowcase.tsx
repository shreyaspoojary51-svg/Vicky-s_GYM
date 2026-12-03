'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeftRight, ArrowRight, Info } from 'lucide-react';
import { TRANSFORMATIONS } from '@/lib/config/site';
import { Reveal } from '@/components/motion/MotionPrimitives';

interface TransformationShowcaseProps {
  compact?: boolean;
}

export function TransformationShowcase({ compact = true }: TransformationShowcaseProps) {
  const [sliderPos, setSliderPos] = useState(52);
  const featured = TRANSFORMATIONS[0];
  const visibleStories = compact ? TRANSFORMATIONS.slice(0, 3) : TRANSFORMATIONS;

  return (
    <section
      aria-labelledby="transformations-heading"
      className="bg-[var(--surface-900)] py-20 lg:py-28 border-t border-[var(--surface-700)]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
              CONSISTENCY OVER GIMMICKS
            </p>
            <h2
              id="transformations-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl"
            >
              Real routines built by Dahisar &amp; Malad members
            </h2>
          </div>
          {compact && (
            <Link
              href="/transformations"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline whitespace-nowrap"
            >
              <span>See All Member Stories</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </Reveal>

        {/* Ethical Illustrative Demo Notice */}
        <div className="mb-8 flex items-start gap-2.5 rounded-xl border border-[var(--surface-700)] bg-[var(--surface-950)]/80 px-4 py-3 text-xs text-[var(--text-secondary)]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          <p>
            <strong className="text-[var(--text-primary)]">Illustrative demo content:</strong>{' '}
            Visuals and member journeys below demonstrate the transformation layout and will be
            replaced with verified, consent-signed Vicky&apos;s Gym member stories prior to live
            launch. Individual results vary with consistency and nutrition.
          </p>
        </div>

        {/* Interactive Split Comparison Spotlight */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--surface-700)] bg-black select-none">
              {/* After Layer (Full) */}
              <Image
                src={featured.imageAfter}
                alt="After: guided coaching and strength progression at Vicky's Gym (illustrative demo)"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />

              {/* Before Layer (Clipped) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <Image
                  src={featured.imageBefore}
                  alt="Before: starting Day 1 on the gym floor (illustrative demo)"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  referrerPolicy="no-referrer"
                  className="object-cover grayscale contrast-90"
                />
              </div>

              {/* Divider Line & Handle */}
              <div
                aria-hidden="true"
                style={{ left: `${sliderPos}%` }}
                className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[var(--accent)]"
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-fg)] shadow-lg">
                  <ArrowLeftRight className="h-4 w-4" />
                </div>
              </div>

              {/* Corner Labels */}
              <div className="pointer-events-none absolute left-3 top-3 rounded-md bg-black/75 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                Day 1 · Starting Point
              </div>
              <div className="pointer-events-none absolute right-3 top-3 rounded-md bg-[var(--accent)] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-fg)]">
                Month 5 · Coached Routine
              </div>

              {/* Accessible Range Input overlay for mouse, touch & keyboard */}
              <label htmlFor="transformation-compare-slider" className="sr-only">
                Compare Day 1 versus Month 5 training progress
              </label>
              <input
                id="transformation-compare-slider"
                type="range"
                min={5}
                max={95}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
            <p className="mt-2.5 text-xs text-[var(--text-secondary)]">
              Drag or use left/right arrow keys on the comparison frame to preview Day 1 vs. Month 5.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--accent)]">
              ILLUSTRATIVE DEMO STORY · {featured.duration}
            </div>
            <h3 className="font-display text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl">
              {featured.goalResult}
            </h3>
            <blockquote className="text-base leading-relaxed text-[var(--text-secondary)]">
              &ldquo;{featured.quote}&rdquo;
            </blockquote>
            <div className="border-t border-[var(--surface-700)] pt-4 text-sm">
              <div className="font-semibold text-[var(--text-primary)]">{featured.memberLabel}</div>
              <div className="text-xs text-[var(--text-secondary)]">
                {featured.locality} · {featured.program}
              </div>
            </div>
            <Link
              href="/free-trial"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-bold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors"
            >
              <span>Start Your Own Routine</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 3-Card Story Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {visibleStories.map((story) => (
            <article
              key={story.id}
              className="rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-950)] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-[var(--accent)]">
                  <span>{story.duration}</span>
                  <span className="text-[var(--text-secondary)]">Illustrative Demo</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[var(--text-primary)]">
                  {story.goalResult}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  &ldquo;{story.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 border-t border-[var(--surface-700)] pt-4 text-xs">
                <div className="font-semibold text-[var(--text-primary)]">{story.memberLabel}</div>
                <div className="text-[var(--text-secondary)] mt-0.5">
                  {story.locality} · {story.program}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
