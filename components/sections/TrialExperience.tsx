import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, CalendarCheck, ClipboardCheck, Dumbbell, ShieldCheck } from 'lucide-react';
import { Reveal } from '@/components/motion/MotionPrimitives';

const STEPS = [
  {
    icon: CalendarCheck,
    number: '01',
    title: 'Choose a branch and time',
    detail: 'Reserve online in under two minutes. We confirm the request on WhatsApp.',
  },
  {
    icon: ClipboardCheck,
    number: '02',
    title: 'Tell the coach your goal',
    detail: 'A short conversation covers your experience, schedule and any relevant limitations.',
  },
  {
    icon: Dumbbell,
    number: '03',
    title: 'Train before you decide',
    detail: 'Tour the floor, try the equipment and complete a coached starter session.',
  },
];

export function TrialExperience() {
  return (
    <section
      aria-labelledby="trial-experience-heading"
      className="border-t border-[var(--paper-rule)] bg-[var(--paper-100)] py-20 text-[var(--paper-ink)] lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--paper-muted)]">
              09 / YOUR FIRST 45–60 MINUTES
            </p>
            <h2
              id="trial-experience-heading"
              className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.02em] sm:text-6xl"
            >
              Try the floor.{' '}
              <span className="font-editorial font-normal normal-case italic text-[var(--accent)]">
                Keep your agency.
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-[var(--paper-muted)] sm:text-base">
              A trial should answer one question: can you see yourself training here consistently?
              You get a real branch visit and starter session, not a sales call disguised as a
              workout.
            </p>

            <div className="mt-7 inline-flex items-start gap-3 border-l-2 border-[var(--accent)] bg-[var(--paper-200)] px-4 py-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <p className="text-xs leading-relaxed text-[var(--paper-muted)]">
                <strong className="text-[var(--paper-ink)]">No card details. No auto-enrolment.</strong>{' '}
                Membership only starts when you choose a plan at the branch.
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <ol className="border-t border-[var(--paper-ink)]">
              {STEPS.map((step, index) => {
                const Icon = step.icon;
                return (
                  <Reveal key={step.number} delay={index * 0.08}>
                    <li className="group grid gap-4 border-b border-[var(--paper-rule)] py-6 sm:grid-cols-[64px_1fr] sm:items-start sm:py-7">
                      <div className="flex items-center gap-3 sm:block">
                        <span className="grid h-11 w-11 place-items-center border border-[var(--paper-rule)] bg-[var(--paper-200)] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-fg)]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[10px] tracking-[0.18em] text-[var(--paper-muted)] sm:mt-2 sm:block">
                          STEP {step.number}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-display text-2xl font-extrabold uppercase leading-none sm:text-3xl">
                          {step.title}
                        </h3>
                        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--paper-muted)]">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  </Reveal>
                );
              })}
            </ol>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/free-trial"
                className="group inline-flex min-h-13 items-center justify-center gap-3 bg-[var(--paper-ink)] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--paper-100)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-fg)]"
              >
                <span>Reserve my free trial</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/locations"
                className="inline-flex min-h-13 items-center justify-center px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--paper-muted)] underline decoration-[var(--paper-rule)] underline-offset-4 hover:text-[var(--paper-ink)]"
              >
                Compare branches first
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
