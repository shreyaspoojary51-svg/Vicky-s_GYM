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
      <section className="relative isolate overflow-hidden bg-[var(--surface-950)] py-16 lg:py-24 border-b border-[var(--surface-700)]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <Link href="/" className="hover:text-[var(--text-primary)]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/locations" className="hover:text-[var(--text-primary)]">
              Locations
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--accent)] font-medium">{location.shortName}</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent)]">
                {location.area.toUpperCase()} · {location.rating} ({location.reviewCountLabel})
              </div>
              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.025em] text-[var(--text-primary)] sm:text-5xl leading-[1.08]">
                {location.h1}
              </h1>
              <p className="mt-4 flex items-start gap-2.5 text-sm sm:text-base text-[var(--text-secondary)]">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>{location.address}</span>
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/free-trial"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-bold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors"
                >
                  <span>Book Free Trial at {location.chipLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[var(--surface-700)] bg-[var(--surface-900)] px-6 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--surface-700)]">
                <Image
                  src={location.heroImage}
                  alt={location.heroAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Key Facts Strip */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-[var(--surface-700)] bg-[var(--surface-900)] p-4">
              <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <Clock className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Weekday Hours</span>
              </div>
              <div className="mt-1.5 font-mono text-sm font-bold text-[var(--text-primary)] tabular-nums">
                {location.hoursWeekday}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--surface-700)] bg-[var(--surface-900)] p-4">
              <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <Clock className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Sunday Hours</span>
              </div>
              <div className="mt-1.5 font-mono text-sm font-bold text-[var(--text-primary)] tabular-nums">
                {location.hoursSunday}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--surface-700)] bg-[var(--surface-900)] p-4">
              <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <Phone className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Reception Desk</span>
              </div>
              <a
                href={location.phoneHref}
                className="mt-1.5 block font-mono text-sm font-bold text-[var(--accent)] hover:underline tabular-nums"
              >
                {location.phoneDisplay}
              </a>
            </div>
            <div className="rounded-xl border border-[var(--surface-700)] bg-[var(--surface-900)] p-4">
              <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <Star className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Peak Window</span>
              </div>
              <div className="mt-1.5 font-mono text-sm font-bold text-[var(--text-primary)] tabular-nums">
                {location.peakHours}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Narrative + Highlights */}
      <section className="bg-[var(--surface-900)] py-16 lg:py-22 border-b border-[var(--surface-700)]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl">
              {location.aboutHeading}
            </h2>
            {location.aboutNarrative.map((p, idx) => (
              <p key={idx} className="text-base leading-relaxed text-[var(--text-secondary)]">
                {p}
              </p>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-950)] p-6">
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-4">
                Branch Highlights &amp; Amenities
              </h3>
              <ul className="space-y-3 text-sm text-[var(--text-primary)]/90">
                {location.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5">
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
      <section className="bg-[var(--surface-950)] py-16 lg:py-22 border-b border-[var(--surface-700)]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl mb-8">
            Inside {location.shortName}
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {location.gallery.map((photo) => (
              <figure
                key={photo.caption}
                className="overflow-hidden rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-900)]"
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
                <figcaption className="px-5 py-3.5 text-xs text-[var(--text-secondary)]">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Trainer Spotlight + Local Review + Transit */}
      <section className="bg-[var(--surface-900)] py-16 lg:py-22 border-b border-[var(--surface-700)]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Trainer Spotlight */}
          <div className="lg:col-span-6 rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-950)] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--accent)]">
                BRANCH COACH SPOTLIGHT
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[var(--text-primary)]">
                {location.trainerSpotlight.name}
              </h2>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                {location.trainerSpotlight.role} · {location.trainerSpotlight.experience}
              </p>
              <blockquote className="mt-5 text-base leading-relaxed text-[var(--text-primary)]/90">
                &ldquo;{location.trainerSpotlight.quote}&rdquo;
              </blockquote>
            </div>
            <Link
              href="/trainers"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)] hover:underline"
            >
              <span>Meet all certified coaches</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Local Member Review + Directions */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-950)] p-6">
              <div className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--accent)]">
                NEIGHBOURHOOD FEEDBACK
              </div>
              <blockquote className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-primary)]">
                &ldquo;{location.localTestimonial.quote}&rdquo;
              </blockquote>
              <div className="mt-4 text-xs text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">
                  {location.localTestimonial.author}
                </strong>{' '}
                · {location.localTestimonial.locality} · {location.localTestimonial.source}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-950)] p-6 space-y-3 text-sm text-[var(--text-secondary)]">
              <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                How to reach {location.shortName}
              </h3>
              <p className="flex items-start gap-2.5 text-xs sm:text-sm">
                <Train className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>{location.howToReach.metro}</span>
              </p>
              <p className="flex items-start gap-2.5 text-xs sm:text-sm">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>{location.howToReach.roadAndAuto}</span>
              </p>
              <p className="flex items-start gap-2.5 text-xs sm:text-sm">
                <Car className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>{location.howToReach.parking}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sister Branches */}
      <section className="bg-[var(--surface-950)] py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)] mb-5">
            Explore our other northern Mumbai branches
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {sisterBranches.map((branch) => (
              <Link
                key={branch.slug}
                href={`/locations/${branch.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-900)] p-5 hover:border-[var(--accent)] transition-colors"
              >
                <div>
                  <div className="font-display text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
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
