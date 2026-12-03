'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Award, MapPin } from 'lucide-react';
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
      {/* Specialty Filters */}
      <div
        role="tablist"
        aria-label="Filter trainers by specialty"
        className="mb-10 flex flex-wrap gap-2"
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
                'h-10 rounded-full px-4 text-xs sm:text-sm font-semibold transition-colors',
                active
                  ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                  : 'border border-[var(--surface-700)] bg-[var(--surface-900)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Trainer Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((coach) => (
          <article
            key={coach.id}
            className="overflow-hidden rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-900)] flex flex-col"
          >
            <div className="relative aspect-[16/10] w-full">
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
                className="absolute inset-0 bg-gradient-to-t from-[#121316] via-transparent to-transparent"
              />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1 font-medium text-white">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>{coach.branch}</span>
                </span>
                <span className="font-mono font-semibold text-[var(--accent)]">
                  {coach.experienceYears}+ Years Exp.
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
                  {coach.name}
                </h2>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--accent)]">
                  {coach.role}
                </p>

                <blockquote className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  &ldquo;{coach.quote}&rdquo;
                </blockquote>

                <div className="mt-5 space-y-2 border-t border-[var(--surface-700)] pt-4 text-xs">
                  <div className="flex items-start gap-2 text-[var(--text-primary)]">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <span>{coach.certifications.join(' · ')}</span>
                  </div>
                  <div className="text-[var(--text-secondary)]">
                    Specialties: {coach.specialties.join(' · ')}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--surface-700)] pt-4">
                <span className="text-[11px] text-[var(--text-secondary)]">
                  {coach.placeholderNote}
                </span>
                <Link
                  href="/free-trial"
                  className="shrink-0 text-xs font-bold text-[var(--accent)] hover:underline whitespace-nowrap"
                >
                  Train with us →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
