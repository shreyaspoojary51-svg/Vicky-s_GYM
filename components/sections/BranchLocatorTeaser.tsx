'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { LOCATIONS, ADDITIONAL_NETWORK_AREAS } from '@/lib/config/location-data';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export function BranchLocatorTeaser() {
  const [selectedSlug, setSelectedSlug] = useState<string>(LOCATIONS[0].slug);
  const prefersReduced = useReducedMotion();
  const selectedBranch = LOCATIONS.find((l) => l.slug === selectedSlug) ?? LOCATIONS[0];

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    selectedBranch.mapsQuery
  )}`;

  return (
    <section
      aria-labelledby="branches-heading"
      className="bg-[#131311] text-[var(--text-primary)] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between pb-10 border-b border-white/10">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
              06 / MUMBAI BRANCH ATLAS
            </div>
            <h2
              id="branches-heading"
              className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.02em] sm:text-6xl"
            >
              Five minutes from{' '}
              <span className="font-editorial italic font-normal lowercase text-[var(--accent)]">
                your
              </span>{' '}
              doorstep.
            </h2>
          </div>

          <Link
            href="/locations"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-primary)] border-b border-white/30 pb-1 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
          >
            <span>All 4+ Mumbai Locations</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Left Interactive Monumental Branch Selector */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div
              role="tablist"
              aria-label="Choose Vicky's Gym branch locality"
              className="divide-y divide-white/10 border-y border-white/10"
            >
              {LOCATIONS.map((loc, idx) => {
                const active = loc.slug === selectedBranch.slug;
                return (
                  <button
                    key={loc.slug}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedSlug(loc.slug)}
                    className={cn(
                      'w-full py-6 text-left transition-colors flex items-start justify-between gap-4',
                      active ? 'opacity-100' : 'opacity-55 hover:opacity-90'
                    )}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={cn(
                          'font-mono text-xs tabular-nums',
                          active ? 'text-[var(--accent)]' : 'text-[var(--text-secondary)]'
                        )}
                      >
                        0{idx + 1}
                      </span>
                      <div>
                        <div className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-[0.03em] text-[var(--text-primary)]">
                          {loc.shortName}
                        </div>
                        <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                          {loc.area} · {loc.rating}
                        </div>
                      </div>
                    </div>

                    <span
                      className={cn(
                        'mt-2 font-mono text-[10px] uppercase tracking-[0.16em]',
                        active ? 'text-[var(--accent)]' : 'text-transparent'
                      )}
                    >
                      ACTIVE
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Branch Spec Sheet */}
            <div className="pt-6 space-y-4 text-sm text-[var(--text-secondary)]">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>{selectedBranch.address}</span>
              </div>
              <div className="flex items-center gap-2.5 font-mono text-xs text-[var(--text-primary)] tabular-nums">
                <Clock className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>
                  {selectedBranch.hoursWeekday} · {selectedBranch.hoursSunday}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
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

              <div className="flex flex-wrap gap-3 pt-3">
                <Link
                  href={`/locations/${selectedBranch.slug}`}
                  className="inline-flex h-11 items-center justify-center gap-2 bg-[var(--accent)] px-5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors"
                >
                  <span>Explore {selectedBranch.chipLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('directions_click', {
                      location: `branch_teaser_${selectedBranch.slug}`,
                    })
                  }
                  className="inline-flex h-11 items-center justify-center gap-1.5 border border-white/20 px-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  <span>Directions</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Full-Height Branch Photograph Plate */}
          <div role="tabpanel" className="lg:col-span-7 relative min-h-[320px] lg:min-h-[520px] overflow-hidden bg-[#0B0B0A] border border-white/10">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedBranch.slug}
                initial={prefersReduced ? false : { opacity: 0.25, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0.25 }}
                transition={{ duration: 0.45 }}
                className="absolute inset-0"
              >
                <Image
                  src={selectedBranch.heroImage}
                  alt={selectedBranch.heroAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/90 via-transparent to-black/25"
            />
            <div className="absolute top-4 left-5 right-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-white/80">
              <span>
                {selectedBranch.geo.lat.toFixed(4)}° N · {selectedBranch.geo.lng.toFixed(4)}° E
              </span>
              <span className="text-[var(--accent)]">{selectedBranch.rating} RATED</span>
            </div>
            <div className="absolute bottom-5 left-5 right-5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/90">
              {selectedBranch.highlights.slice(0, 4).map((hl) => (
                <div key={hl} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Network Branches Hairline Row */}
        <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 md:grid-cols-2">
          {ADDITIONAL_NETWORK_AREAS.map((area) => (
            <div
              key={area.name}
              className="flex flex-col justify-between gap-2 border border-white/10 bg-[#0B0B0A] p-4 sm:flex-row sm:items-center"
            >
              <div>
                <div className="font-display text-lg font-bold uppercase tracking-[0.04em] text-[var(--text-primary)]">
                  {area.name}
                </div>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">{area.address}</p>
              </div>
              <div className="shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
                {area.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
