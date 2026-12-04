import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Car,
  Check,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  Star,
  Train,
} from 'lucide-react';
import { LOCATIONS, type BranchLocation } from '@/lib/config/location-data';
import { StructuredData } from '@/components/seo/StructuredData';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { buildBreadcrumbJsonLd, buildLocationJsonLd } from '@/lib/seo';

interface LocationPageViewProps {
  location: BranchLocation;
}

export function LocationPageView({ location }: LocationPageViewProps) {
  const sisterBranches = LOCATIONS.filter((l) => l.slug !== location.slug);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    location.mapsQuery
  )}`;

  const schemaData = [
    buildLocationJsonLd({
      name: `Vicky's Gym & Fitness Centre — ${location.shortName}`,
      slug: location.slug,
      streetAddress: location.address,
      locality: location.area,
      postalCode: location.postalCode,
      phone: location.phoneDisplay,
      lat: location.geo.lat,
      lng: location.geo.lng,
      image: location.heroImage,
      sameAs: location.sameAs,
      weekdayOpens: location.weekdayOpens,
      weekdayCloses: location.weekdayCloses,
      sundayOpens: location.sundayOpens,
      sundayCloses: location.sundayCloses,
    }),
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Locations', path: '/locations' },
      { name: location.shortName, path: `/locations/${location.slug}` },
    ]),
  ];

  return (
    <>
      <StructuredData data={schemaData} />

      {/* Location Hero */}
      <section className="relative isolate overflow-hidden bg-[var(--surface-950)] pt-28 pb-16 lg:pt-36 lg:pb-24 border-b border-[var(--surface-700)]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]"
          >
            <Link href="/" className="hover:text-[var(--text-primary)]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/locations" className="hover:text-[var(--text-primary)]">
              Locations
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--accent)] font-semibold">{location.shortName}</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-end">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                {location.area.toUpperCase()} · {location.rating} ({location.reviewCountLabel}) ·{' '}
                {location.geo.lat.toFixed(2)}° N, {location.geo.lng.toFixed(2)}° E
              </div>
              <h1 className="mt-4 font-display text-5xl font-extrabold uppercase tracking-[-0.02em] text-[var(--text-primary)] sm:text-6xl lg:text-7xl leading-[0.94]">
                {location.h1}
              </h1>
              <p className="mt-5 flex items-start gap-2.5 text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>{location.address}</span>
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/free-trial"
                  className="inline-flex h-12 items-center justify-center gap-2.5 bg-[var(--accent)] px-7 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors"
                >
                  <span>Book Free Trial · {location.chipLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 border border-[var(--surface-700)] bg-[var(--surface-900)] px-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  <span>Open Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden border border-[var(--surface-700)] bg-[var(--surface-900)]">
                <Image
                  src={location.heroImage}
                  alt={location.heroAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <div className="absolute bottom-3 left-3 bg-[#0B0B0A]/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-primary)] border border-white/10">
                  BRANCH PLATE · {location.chipLabel}
                </div>
              </div>
            </div>
          </div>

          {/* Key Facts Strip (Hairline Ledger) */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[var(--surface-700)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--surface-700)] bg-[var(--surface-900)]">
            <div className="p-5">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                <Clock className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Weekday Hours</span>
              </div>
              <div className="mt-2 font-mono text-sm font-bold text-[var(--text-primary)] tabular-nums">
                {location.hoursWeekday}
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                <Clock className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Sunday Hours</span>
              </div>
              <div className="mt-2 font-mono text-sm font-bold text-[var(--text-primary)] tabular-nums">
                {location.hoursSunday}
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                <Phone className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Reception Desk</span>
              </div>
              <a
                href={location.phoneHref}
                className="mt-2 block font-mono text-sm font-bold text-[var(--accent)] hover:underline tabular-nums"
              >
                {location.phoneDisplay}
              </a>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                <Star className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Peak Window</span>
              </div>
              <div className="mt-2 font-mono text-sm font-bold text-[var(--text-primary)] tabular-nums">
                {location.peakHours}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Narrative + Highlights — Warm Chalk-Bone Editorial Chapter */}
      <section className="bg-[var(--paper-100)] text-[var(--paper-ink)] py-20 lg:py-28 border-b border-[var(--paper-rule)]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              FLOOR OVERVIEW · {location.area}
            </p>
            <h2 className="font-display text-4xl font-extrabold uppercase tracking-[-0.015em] text-[var(--paper-ink)] sm:text-5xl leading-[0.98]">
              {location.aboutHeading}
            </h2>
            {location.aboutNarrative.map((p, idx) => (
              <p key={idx} className="text-base leading-relaxed text-[var(--paper-muted)]">
                {p}
              </p>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="border-t-2 border-[var(--paper-ink)] pt-6">
              <h3 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[var(--paper-ink)] mb-5">
                Branch Highlights &amp; Amenities
              </h3>
              <ul className="divide-y divide-[var(--paper-rule)] text-sm text-[var(--paper-ink)]">
                {location.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-3 py-3.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Branch Photo Gallery */}
      <section className="bg-[var(--surface-950)] py-20 lg:py-28 border-b border-[var(--surface-700)]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[var(--surface-700)] pb-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                ARCHITECTURAL FLOOR PLATES
              </p>
              <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-[-0.015em] text-[var(--text-primary)] sm:text-5xl leading-none">
                Inside <span className="font-editorial italic font-normal normal-case">{location.shortName}</span>
              </h2>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              {location.gallery.length} VERIFIED FLOOR ZONES
            </span>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {location.gallery.map((photo, idx) => (
              <figure
                key={photo.caption}
                className="overflow-hidden border border-[var(--surface-700)] bg-[var(--surface-900)]"
              >
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-4 px-5 py-3.5 border-t border-[var(--surface-700)]">
                  <span className="text-xs text-[var(--text-secondary)]">{photo.caption}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)] shrink-0">
                    PLATE 0{idx + 1}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Trainer Spotlight + Local Review + Transit */}
      <section className="bg-[var(--surface-900)] py-20 lg:py-28 border-b border-[var(--surface-700)]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Trainer Spotlight */}
          <div className="lg:col-span-6 border border-[var(--surface-700)] bg-[var(--surface-950)] p-7 sm:p-10 flex flex-col justify-between gap-8">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                BRANCH COACH SPOTLIGHT
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold uppercase text-[var(--text-primary)] leading-none">
                {location.trainerSpotlight.name}
              </h2>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)] mt-2">
                {location.trainerSpotlight.role} · {location.trainerSpotlight.experience}
              </p>
              <blockquote className="mt-6 font-editorial italic text-2xl sm:text-3xl leading-snug text-[var(--text-primary)]/95">
                &ldquo;{location.trainerSpotlight.quote}&rdquo;
              </blockquote>
            </div>
            <Link
              href="/trainers"
              className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)] hover:underline"
            >
              <span>Meet all certified coaches</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Local Member Review + Directions */}
          <div className="lg:col-span-6 space-y-6">
            <div className="border border-[var(--surface-700)] bg-[var(--surface-950)] p-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                NEIGHBOURHOOD FEEDBACK
              </div>
              <blockquote className="mt-3 text-base leading-relaxed text-[var(--text-primary)]">
                &ldquo;{location.localTestimonial.quote}&rdquo;
              </blockquote>
              <div className="mt-4 pt-4 border-t border-[var(--surface-700)] font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">
                  {location.localTestimonial.author}
                </strong>{' '}
                · {location.localTestimonial.locality} · {location.localTestimonial.source}
              </div>
            </div>

            <div className="border border-[var(--surface-700)] bg-[var(--surface-950)] p-7 space-y-4 text-sm text-[var(--text-secondary)]">
              <h3 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[var(--text-primary)]">
                How to reach {location.shortName}
              </h3>
              <p className="flex items-start gap-3 text-xs sm:text-sm">
                <Train className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>{location.howToReach.metro}</span>
              </p>
              <p className="flex items-start gap-3 text-xs sm:text-sm">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>{location.howToReach.roadAndAuto}</span>
              </p>
              <p className="flex items-start gap-3 text-xs sm:text-sm">
                <Car className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>{location.howToReach.parking}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sister Branches */}
      <section className="bg-[var(--surface-950)] py-16 border-b border-[var(--surface-700)]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-6">
            Other Northern Mumbai Branches
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {sisterBranches.map((branch) => (
              <Link
                key={branch.slug}
                href={`/locations/${branch.slug}`}
                className="group flex items-center justify-between border border-[var(--surface-700)] bg-[var(--surface-900)] p-6 hover:border-[var(--accent)] transition-colors"
              >
                <div>
                  <div className="font-display text-2xl font-extrabold uppercase text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    {branch.shortName}
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-secondary)]">
                    {branch.landmark}
                  </div>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[var(--accent)] transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand
        headline={`Ready to train at ${location.shortName}?`}
        subhead={`Reserve your complimentary trial slot at ${location.area} or call ${location.phoneDisplay} for immediate directions.`}
      />
    </>
  );
}
