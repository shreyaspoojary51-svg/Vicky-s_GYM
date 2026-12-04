'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Award, MapPin } from 'lucide-react';
import { TRAINERS, type TrainerProfile } from '@/lib/config/site';
import { cn } from '@/lib/utils';

type SpecialtyFilter = 'All' | TrainerProfile['specialties'][number];

const FILTERS: SpecialtyFilter[] = [
  'All',
  'Fat Loss',
  'Strength & Hypertrophy',
  'Functional & Turf',
  "Women's Fitness",
  'Mobility & Rehab',
];

export function TrainersDirectory() {
  const [selected, setSelected] = useState<SpecialtyFilter>('All');

  const filtered =
    selected === 'All'
      ? TRAINERS
      : TRAINERS.filter((t) => t.specialties.includes(selected));

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter trainers by specialty"
        className="mb-10 flex flex-wrap gap-2 border-y border-white/10 py-4"
      >
        {FILTERS.map((filter) => {
          const active = selected === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(filter)}
              className={cn(
                'h-9 px-4 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors',
                active
                  ? 'bg-[var(--accent)] text-[var(--accent-fg)] font-bold'
                  : 'border border-white/15 bg-[#131311] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {filtered.map((coach, idx) => (
          <article
            key={coach.id}
            className="border border-white/12 bg-[#131311] flex flex-col"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src={coach.image}
                alt={coach.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#131311] via-transparent to-transparent"
              />
              <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                <span className="inline-flex items-center gap-1 text-white">
                  <MapPin className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                  <span>{coach.branch}</span>
                </span>
                <span className="text-[var(--accent)] font-bold">
                  0{idx + 1} · {coach.experienceYears}+ YRS
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <h2 className="font-display text-3xl font-extrabold uppercase tracking-[0.02em] text-[var(--text-primary)]">
                  {coach.name}
                </h2>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                  {coach.role}
                </p>

                <blockquote className="mt-4 font-editorial italic text-xl leading-snug text-[var(--text-primary)]/90">
                  &ldquo;{coach.quote}&rdquo;
                </blockquote>

                <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs">
                  <div className="flex items-start gap-2 text-[var(--text-primary)]">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <span>{coach.certifications.join(' · ')}</span>
                  </div>
                  <div className="font-mono text-[11px] text-[var(--text-secondary)]">
                    {coach.specialties.join(' · ')}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                <span className="text-[11px] text-[var(--text-secondary)]">
                  {coach.placeholderNote}
                </span>
                <Link
                  href="/free-trial"
                  className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent)] hover:underline whitespace-nowrap"
                >
                  <span>Book Session</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
