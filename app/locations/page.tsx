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

      <section className="bg-[var(--surface-950)] pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl mb-14 border-b border-[var(--surface-700)] pb-8">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              MULTI-LOCATION MUMBAI NETWORK · 19.25° N
            </p>
            <h1 className="mt-4 font-display text-5xl font-extrabold uppercase tracking-[-0.02em] text-[var(--text-primary)] sm:text-6xl lg:text-7xl leading-[0.94]">
              Four active areas, <span className="font-editorial italic font-normal normal-case">one standard.</span>
            </h1>
            <p className="mt-5 text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              Every Vicky&apos;s Gym branch delivers air-conditioned training floors, balanced free
              weights, certified coaches, and published transparent pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {LOCATIONS.map((loc, idx) => (
              <article
                key={loc.slug}
                className="overflow-hidden border border-[var(--surface-700)] bg-[var(--surface-900)] flex flex-col justify-between"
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
                      className="absolute inset-0 bg-gradient-to-t from-[#131311] via-transparent to-transparent"
                    />
                    <div className="absolute top-3 left-3 bg-[#0B0B0A]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-primary)] border border-white/10">
                      0{idx + 1} · {loc.area}
                    </div>
                    <div className="absolute bottom-3 right-3 font-mono text-xs font-bold text-[var(--accent)]">
                      {loc.rating}
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <h2 className="font-display text-3xl font-extrabold uppercase text-[var(--text-primary)] leading-none">
                      {loc.shortName}
                    </h2>
                    <p className="flex items-start gap-2 text-xs text-[var(--text-secondary)] leading-relaxed pt-1">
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
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 bg-[var(--accent)] font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors"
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
                    className="inline-flex h-11 w-11 items-center justify-center border border-[var(--surface-700)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Additional Confirmed Locations & Catchment Note */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 border border-[var(--surface-700)] divide-y md:divide-y-0 md:divide-x divide-[var(--surface-700)] bg-[var(--surface-900)]">
            {ADDITIONAL_NETWORK_AREAS.map((area) => (
              <div key={area.name} className="p-6 sm:p-7 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-2xl font-extrabold uppercase text-[var(--text-primary)]">
                    {area.name}
                  </h2>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] font-semibold text-[var(--accent)]">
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

          <div className="mt-6 border-l-2 border-[var(--accent)] border-y border-r border-y-[var(--surface-700)] border-r-[var(--surface-700)] bg-[var(--surface-900)]/70 p-6 text-sm text-[var(--text-secondary)]">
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
