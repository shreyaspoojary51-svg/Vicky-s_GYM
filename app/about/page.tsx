import React from 'react';
import Image from 'next/image';
import { ShieldCheck, Award, MapPin, Users } from 'lucide-react';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { SITE_CONFIG } from '@/lib/config/site';
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Our Story',
  description:
    'The story behind Vicky’s Gym & Fitness Centre, a neighbourhood gym in northern Mumbai. Draft content pending owner approval.',
  path: '/about',
});

const TIMELINE = [
  {
    year: '2019',
    title: 'The first floor',
    detail:
      'Vicky’s Gym & Fitness Centre opened in Dahisar East with a simple aim: serious training equipment and honest neighbourhood pricing.',
  },
  {
    year: 'Growth',
    title: 'More neighbourhoods',
    detail:
      'Referrals from local members supported expansion to further branches in Dahisar and Malad. Exact dates are pending owner confirmation.',
  },
  {
    year: 'Facilities',
    title: 'Built around training',
    detail:
      'Each branch is organised around strength and cardio training. Branch-specific facilities will be listed after owner verification.',
  },
  {
    year: 'Today',
    title: 'Neighbourhood branches',
    detail:
      'Branch list, opening hours and member information will be published once the owner has approved each detail.',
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
                OUR STORY · DRAFT PENDING OWNER APPROVAL
              </p>
              <h1 className="mt-4 font-display text-5xl font-extrabold uppercase tracking-[-0.02em] text-[var(--text-primary)] sm:text-6xl lg:text-7xl leading-[0.94]">
                A neighbourhood <span className="font-editorial italic font-normal normal-case">iron house.</span>
              </h1>
              <p className="mt-6 text-base leading-relaxed text-[var(--text-secondary)]">
                Many people in northern Mumbai choose between cramped rooms with worn-out equipment
                and expensive memberships with heavy upsells. Vicky&apos;s Gym set out to offer a
                better middle ground.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                Founded by proprietor <strong className="text-[var(--text-primary)]">{SITE_CONFIG.proprietor}</strong>,
                Vicky&apos;s Gym &amp; Fitness Centre focuses on serious training floors, coaching
                support and clear membership fees. Facilities, coaching credentials and branch details
                on this page are draft content awaiting owner approval.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 border border-[var(--surface-700)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--surface-700)] bg-[var(--surface-900)]">
                <div className="p-5">
                  <ShieldCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <div className="mt-3 font-mono text-sm font-bold text-[var(--text-primary)]">Brand details</div>
                  <div className="mt-1 text-xs text-[var(--text-secondary)]">Pending owner verification</div>
                </div>
                <div className="p-5">
                  <Award className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <div className="mt-3 font-mono text-sm font-bold text-[var(--text-primary)]">Member reviews</div>
                  <div className="mt-1 text-xs text-[var(--text-secondary)]">Linked public reviews will be added after verification</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden border border-[var(--surface-700)] bg-[var(--surface-900)]">
                <Image
                  src="/images/hero-gym-floor.jpg"
                  alt="Demonstration image of a gym training floor"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <div className="absolute bottom-3 left-3 bg-[#0B0B0A]/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-primary)] border border-white/10">
                  DEMONSTRATION MEDIA
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--paper-100)] text-[var(--paper-ink)] py-20 lg:py-28 border-b border-[var(--paper-rule)]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl mb-14">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              2019 — PRESENT · DRAFT CHRONOLOGY
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-[-0.015em] text-[var(--paper-ink)] sm:text-5xl leading-[0.96]">
              From one Dahisar floor to <span className="font-editorial italic font-normal normal-case">several neighbourhoods.</span>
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
                <p className="mt-3 text-sm leading-relaxed text-[var(--paper-muted)]">{step.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 border border-[var(--paper-rule)] divide-y md:divide-y-0 md:divide-x divide-[var(--paper-rule)] bg-[var(--paper-200)]/45">
            <div className="p-7 flex items-start gap-4">
              <Users className="h-5 w-5 shrink-0 text-[var(--accent)] mt-1" aria-hidden="true" />
              <div>
                <h3 className="font-display text-2xl font-extrabold uppercase text-[var(--paper-ink)] leading-none">
                  Welcoming for first-timers
                </h3>
                <p className="mt-2 text-sm text-[var(--paper-muted)] leading-relaxed">
                  A respectful floor culture is the goal. Use your trial visit to judge it for yourself.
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
                  Branches across Dahisar and Malad. Check the real commute from your home or office at
                  peak time before choosing one.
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
