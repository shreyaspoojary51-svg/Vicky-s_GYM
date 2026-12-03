import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { ADDITIONAL_NETWORK_AREAS, LOCATIONS } from '@/lib/config/location-data';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Locations — Dahisar East, Dahisar West & Malad East',
  description:
    'Find your nearest Vicky’s Gym branch in Dahisar East (Kokanipada, C.S. Road, Maratha Colony), Dahisar West, or Malad East. Check hours, directions & book a free trial.',
  path: '/locations',
});

export default function LocationsIndexPage() {
  return (
    <>
      <StructuredData
        data={[
          buildOrganizationJsonLd(),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Locations', path: '/locations' },
          ]),
        ]}
      />

      <section className="bg-[var(--surface-950)] py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
              MULTI-LOCATION MUMBAI NETWORK
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.025em] text-[var(--text-primary)] sm:text-5xl">
              Four active neighbourhoods, one consistent standard
            </h1>
            <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">
              Every Vicky&apos;s Gym branch delivers air-conditioned training floors, balanced free
              weights, certified coaches, and published transparent pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {LOCATIONS.map((loc) => (
              <article
                key={loc.slug}
                className="overflow-hidden rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-900)] flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={loc.heroImage}
                      alt={loc.heroAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#121316] via-transparent to-transparent"
                    />
                    <div className="absolute bottom-3 left-4 font-mono text-xs font-bold text-[var(--accent)]">
                      {loc.area} · {loc.rating}
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <h2 className="font-display text-xl font-extrabold text-[var(--text-primary)]">
                      {loc.shortName}
                    </h2>
                    <p className="flex items-start gap-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                      <MapPin
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{loc.address}</span>
                    </p>
                    <p className="flex items-center gap-2 text-xs font-mono text-[var(--text-primary)] tabular-nums">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                      <span>{loc.hoursWeekday}</span>
                    </p>
                    <p className="flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)] tabular-nums">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                      <span>{loc.phoneDisplay}</span>
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center gap-3">
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] text-xs font-bold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors"
                  >
                    <span>Branch Details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      loc.mapsQuery
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Get Google Maps directions to ${loc.shortName}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--surface-700)] text-[var(--text-primary)] hover:border-[var(--accent)]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Additional Confirmed Locations & Catchment Note */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {ADDITIONAL_NETWORK_AREAS.map((area) => (
              <div
                key={area.name}
                className="rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-900)] p-6 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {area.name}
                  </h2>
                  <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                    {area.status}
                  </span>
                </div>
                <p className="text-sm text-[var(--text-secondary)]">{area.address}</p>
                <p className="text-xs font-mono text-[var(--text-secondary)]">
                  {area.hours} · {area.phone}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-900)]/60 p-6 text-sm text-[var(--text-secondary)]">
            <strong className="text-[var(--text-primary)]">
              Training from Borivali East or Kandivali East?
            </strong>{' '}
            Our Dahisar East branches (Kokanipada &amp; C.S. Road) sit roughly 8–12 minutes north
            along the Western Express Highway and Line 7 Metro corridor, while commuters heading
            south can reach our Malad East studio directly off the highway.
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}
