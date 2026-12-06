import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  CircleDollarSign,
  Clock3,
  Dumbbell,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { Reveal } from '@/components/motion/MotionPrimitives';

const CHECKS = [
  {
    icon: Dumbbell,
    number: '01',
    title: 'Train at your actual time',
    detail:
      'Visit during the hour you would normally use the gym. Equipment availability at 7:00 PM matters more than an empty-floor tour at noon.',
    prompt: 'Can I complete my core workout without long waits?',
  },
  {
    icon: ShieldCheck,
    number: '02',
    title: 'Test the coaching fit',
    detail:
      'Ask the floor coach to explain one movement, one progression and how a beginner is supported after the first session.',
    prompt: 'Do I leave knowing exactly what to do next?',
  },
  {
    icon: MapPin,
    number: '03',
    title: 'Measure the real commute',
    detail:
      'Check the branch from home or work at peak traffic. The best gym is the one you can reach consistently, not the one with the longest feature list.',
    prompt: 'Can this journey survive a busy weekday?',
  },
  {
    icon: CircleDollarSign,
    number: '04',
    title: 'Confirm the complete price',
    detail:
      'Use the published plan as your baseline, then confirm duration, inclusions and any optional coaching cost before paying.',
    prompt: 'Is every charge and inclusion clear in writing?',
  },
];

export function DecisionChecklist() {
  return (
    <section
      aria-labelledby="decision-checklist-heading"
      className="border-t border-white/10 bg-[#131311] py-20 text-[var(--text-primary)] lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <Reveal className="grid gap-7 border-b border-white/10 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
              05 / THE SMART TRIAL CHECKLIST
            </p>
            <h2
              id="decision-checklist-heading"
              className="mt-3 max-w-4xl font-display text-4xl font-extrabold uppercase leading-[0.92] tracking-[-0.025em] sm:text-6xl"
            >
              Inspect the gym you will actually use.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-[var(--text-secondary)] lg:col-span-4 lg:col-start-9">
            A premium gym decision is not made from stock photos or promises. Use one trial to test
            the four things that determine whether you will keep showing up.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {CHECKS.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.number}
                delay={index * 0.06}
                className="group border border-white/10 bg-[#0B0B0A] p-6 transition-colors hover:border-[color:var(--accent)] sm:p-8"
              >
                <div className="flex items-start justify-between gap-6">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-[var(--text-tertiary)]">
                    {item.number} / 04
                  </span>
                  <span className="grid h-11 w-11 place-items-center border border-white/10 text-[var(--accent)] transition-colors group-hover:border-[color:var(--accent)]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                </div>
                <h3 className="mt-8 font-display text-2xl font-bold uppercase tracking-[-0.01em]">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-xl text-sm leading-6 text-[var(--text-secondary)]">
                  {item.detail}
                </p>
                <p className="mt-6 border-l-2 border-[var(--accent)] pl-4 font-editorial text-xl italic leading-7 text-[var(--text-primary)]">
                  “{item.prompt}”
                </p>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-4 grid gap-6 border border-white/10 bg-[var(--accent)] p-6 text-[var(--accent-contrast)] sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">
              <span className="inline-flex items-center gap-2">
                <Clock3 aria-hidden="true" className="h-4 w-4" /> 45–60 minute visit
              </span>
              <span className="inline-flex items-center gap-2">
                <MessageCircle aria-hidden="true" className="h-4 w-4" /> WhatsApp confirmation
              </span>
              <span>No card details</span>
            </div>
            <h3 className="mt-4 font-display text-3xl font-extrabold uppercase leading-none sm:text-4xl">
              Bring the checklist. Make your own call.
            </h3>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <Link
              href="/free-trial"
              className="inline-flex min-h-12 items-center justify-center gap-2 bg-[var(--accent-contrast)] px-6 font-display text-sm font-bold uppercase tracking-[0.08em] text-[var(--accent)] transition-opacity hover:opacity-90"
            >
              Request a trial <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex min-h-12 items-center justify-center border border-[color:var(--accent-contrast)] px-6 font-display text-sm font-bold uppercase tracking-[0.08em] transition-colors hover:bg-[var(--accent-contrast)] hover:text-[var(--accent)]"
            >
              Compare prices
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
