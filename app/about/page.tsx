import React from 'react';
import Image from 'next/image';
import { ShieldCheck, Award, MapPin, Users } from 'lucide-react';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { SITE_CONFIG } from '@/lib/config/site';
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Our Story — Operating Since 2019',
  description:
    'Founded by proprietor Vivek Bapu Kadam in 2019, Vicky’s Gym & Fitness Centre is a registered trademark multi-location gym serving Dahisar East, Dahisar West & Malad East.',
  path: '/about',
});

const TIMELINE = [
  {
    year: '2019',
    title: 'Registered Trademark & Flagship Launch',
    detail:
      'Proprietor Vivek Bapu Kadam founded Vicky’s Gym & Fitness Centre in Dahisar East (Trademark App ID 4116149, Class 41, valid through March 2029) with a simple promise: commercial-grade iron, clean air-conditioned floors, and honest neighbourhood pricing.',
  },
  {
    year: '2021',
    title: 'Expanding Across Dahisar East & West',
    detail:
      'Word-of-mouth referrals from Kokanipada, Maratha Colony, and C.S. Road residents powered expansion across Dahisar East and Kandarpada (Dahisar West), keeping wait times low during peak commuter hours.',
  },
  {
    year: '2023',
    title: 'Functional Turf, Steam Recovery & Malad East',
    detail:
      'Introduced outdoor synthetic turf lanes for prowler sleds and athletic conditioning, detox steam rooms, and opened south along the Western Express Highway in Malad East.',
  },
  {
    year: 'Today',
    title: '4+ Locations & 245+ Directory Reviews',
    detail:
      'Rated 4.0–4.8★ across public platforms with hundreds of active beginners, women lifters, and long-term strength athletes training every week.',
  },
];

export default function AboutPage() {
  return (
    <>
      <StructuredData
        data={[
          buildOrganizationJsonLd(),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'About Us', path: '/about' },
          ]),
        ]}
      />

      <section className="bg-[var(--surface-950)] pt-28 pb-20 lg:pt-36 lg:pb-28 border-b border-[var(--surface-700)]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                OUR STORY · OPERATING SINCE 2019
              </p>
              <h1 className="mt-4 font-display text-5xl font-extrabold uppercase tracking-[-0.02em] text-[var(--text-primary)] sm:text-6xl lg:text-7xl leading-[0.94]">
                Northern Mumbai&apos;s serious <span className="font-editorial italic font-normal normal-case">iron house.</span>
              </h1>
              <p className="mt-6 text-base leading-relaxed text-[var(--text-secondary)]">
                Before Vicky&apos;s Gym opened in Dahisar East in 2019, residents had an unfair
                choice: cramped non-AC rooms with worn-out benches, or expensive corporate
                franchises demanding ₹20,000+ upfront with aggressive Personal Training upsells.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                Founded by proprietor <strong className="text-[var(--text-primary)]">{SITE_CONFIG.proprietor}</strong>,
                Vicky&apos;s Gym &amp; Fitness Centre was built to bridge that exact gap — full-floor
                air conditioning, serious free weights, synthetic conditioning turf, clean steam
                recovery, and certified trainers who greet you by name at honest monthly, quarterly,
                and annual fees.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 border border-[var(--surface-700)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--surface-700)] bg-[var(--surface-900)]">
                <div className="p-5">
                  <ShieldCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <div className="mt-3 font-mono text-sm font-bold text-[var(--text-primary)]">
                    TM App ID {SITE_CONFIG.trademark.appId}
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-secondary)]">
                    Registered Class 41 · Valid to {SITE_CONFIG.trademark.validUntil}
                  </div>
                </div>
                <div className="p-5">
                  <Award className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <div className="mt-3 font-mono text-sm font-bold text-[var(--text-primary)]">
                    4.3★ Network Rating
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-secondary)]">
                    245+ public reviews across Mumbai directories
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden border border-[var(--surface-700)] bg-[var(--surface-900)]">
                <Image
                  src="/images/hero-gym-floor.jpg"
                  alt="Vicky's Gym flagship air-conditioned training floor in Dahisar East"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <div className="absolute bottom-3 left-3 bg-[#0B0B0A]/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-primary)] border border-white/10">
                  FLAGSHIP FLOOR · DAHISAR EAST
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline — Warm Chalk-Bone Editorial Paper Chapter */}
      <section className="bg-[var(--paper-100)] text-[var(--paper-ink)] py-20 lg:py-28 border-b border-[var(--paper-rule)]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl mb-14">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              2019 — PRESENT · CHRONOLOGY
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-[-0.015em] text-[var(--paper-ink)] sm:text-5xl leading-[0.96]">
              From one Dahisar floor to a <span className="font-editorial italic font-normal normal-case">multi-branch brand.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-[var(--paper-ink)] divide-y md:divide-y-0 md:divide-x divide-[var(--paper-rule)]">
            {TIMELINE.map((step) => (
              <div key={step.year} className="py-8 md:px-6 first:md:pl-0 last:md:pr-0">
                <div className="font-display text-5xl font-extrabold text-[var(--accent)] leading-none tabular-nums">
                  {step.year}
                </div>
                <h3 className="mt-4 font-display text-2xl font-extrabold uppercase text-[var(--paper-ink)] leading-tight">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--paper-muted)]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Values Strip */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 border border-[var(--paper-rule)] divide-y md:divide-y-0 md:divide-x divide-[var(--paper-rule)] bg-[var(--paper-200)]/45">
            <div className="p-7 flex items-start gap-4">
              <Users className="h-5 w-5 shrink-0 text-[var(--accent)] mt-1" aria-hidden="true" />
              <div>
                <h3 className="font-display text-2xl font-extrabold uppercase text-[var(--paper-ink)] leading-none">
                  Welcoming for first-timers &amp; women
                </h3>
                <p className="mt-2 text-sm text-[var(--paper-muted)] leading-relaxed">
                  Respectful floor culture, attentive trainers, dedicated ladies changing rooms, and
                  zero ego lifting tolerance.
                </p>
              </div>
            </div>
            <div className="p-7 flex items-start gap-4">
              <MapPin className="h-5 w-5 shrink-0 text-[var(--accent)] mt-1" aria-hidden="true" />
              <div>
                <h3 className="font-display text-2xl font-extrabold uppercase text-[var(--paper-ink)] leading-none">
                  Rooted in northern Mumbai
                </h3>
                <p className="mt-2 text-sm text-[var(--paper-muted)] leading-relaxed">
                  Conveniently placed along Dahisar East (Kokanipada, C.S. Road, Maratha Colony),
                  Dahisar West, and Malad East so your gym is always 5–10 minutes from home.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}
