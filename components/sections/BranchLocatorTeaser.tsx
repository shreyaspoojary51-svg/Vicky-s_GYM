'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { LOCATIONS, ADDITIONAL_NETWORK_AREAS } from '@/lib/config/location-data';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export function BranchLocatorTeaser() {
  const [selectedSlug, setSelectedSlug] = useState<string>(LOCATIONS[0].slug);
  const selectedBranch = LOCATIONS.find((l) => l.slug === selectedSlug) ?? LOCATIONS[0];

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    selectedBranch.mapsQuery
  )}`;

  return (
    <section
      aria-labelledby="branches-heading"
      className="bg-[var(--surface-950)] py-20 lg:py-28 border-t border-[var(--surface-700)]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
              NORTHERN MUMBAI NETWORK
            </p>
            <h2
              id="branches-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl"
            >
              Find your nearest Vicky&apos;s Gym branch
            </h2>
            <p className="mt-3 text-base text-[var(--text-secondary)]">
              Select a locality to inspect exact timings, landmarks, and walking directions.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Choose Vicky's Gym branch locality"
            className="flex flex-wrap gap-2"
          >
            {LOCATIONS.map((loc) => {
              const active = loc.slug === selectedBranch.slug;
              return (
                <button
                  key={loc.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedSlug(loc.slug)}
                  className={cn(
                    'h-10 rounded-full px-4 text-xs sm:text-sm font-semibold transition-colors',
                    active
                      ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                      : 'border border-[var(--surface-700)] bg-[var(--surface-900)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  )}
                >
                  {loc.chipLabel}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Active Branch Feature Panel */}
        <div
          role="tabpanel"
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-900)] overflow-hidden"
        >
          <div className="relative min-h-[260px] lg:col-span-5 lg:min-h-[380px]">
            <Image
              src={selectedBranch.heroImage}
              alt={selectedBranch.heroAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/85 via-transparent to-transparent"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
              <span className="font-semibold">{selectedBranch.area}</span>
              <span className="font-mono font-bold text-[var(--accent)]">
                {selectedBranch.rating} · {selectedBranch.reviewCountLabel}
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between gap-6">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--accent)]">
                {selectedBranch.isPrimary ? 'FLAGSHIP BRANCH' : 'ACTIVE BRANCH'} ·{' '}
                {selectedBranch.area}
              </div>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-[var(--text-primary)]">
                {selectedBranch.shortName}
              </h3>

              <div className="mt-5 space-y-3 text-sm text-[var(--text-secondary)]">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{selectedBranch.address}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs sm:text-sm tabular-nums text-[var(--text-primary)]">
                    {selectedBranch.hoursWeekday} · {selectedBranch.hoursSunday}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <a
                    href={selectedBranch.phoneHref}
                    onClick={() =>
                      trackEvent('call_click', { location: `branch_teaser_${selectedBranch.slug}` })
                    }
                    className="font-mono text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] tabular-nums"
                  >
                    {selectedBranch.phoneDisplay}
                  </a>
                </div>
              </div>

              <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs text-[var(--text-secondary)] border-t border-[var(--surface-700)] pt-5">
                {selectedBranch.highlights.slice(0, 4).map((hl) => (
                  <li key={hl} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={`/locations/${selectedBranch.slug}`}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 text-xs sm:text-sm font-bold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors"
              >
                <span>Explore {selectedBranch.chipLabel} Branch</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('directions_click', { location: `branch_teaser_${selectedBranch.slug}` })
                }
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-[var(--surface-700)] px-5 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Additional Confirmed Locations Strip */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {ADDITIONAL_NETWORK_AREAS.map((area) => (
            <div
              key={area.name}
              className="flex flex-col justify-between gap-2 rounded-xl border border-[var(--surface-700)] bg-[var(--surface-900)]/60 p-4 sm:flex-row sm:items-center"
            >
              <div>
                <div className="text-sm font-bold text-[var(--text-primary)]">{area.name}</div>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">{area.address}</p>
              </div>
              <div className="shrink-0 text-xs font-mono text-[var(--accent)]">{area.status}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-right">
          <Link
            href="/locations"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
          >
            <span>See all locations &amp; catchment info</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
