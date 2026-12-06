'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Check, Dumbbell, Footprints, Gauge, HeartPulse } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useAppContext } from '@/components/providers/AppProviders';
import { ARCHITECTURAL_EASE, Reveal } from '@/components/motion/MotionPrimitives';
import { getGoalPlan, GOAL_PLANS, type GoalPlanId } from '@/lib/conversion';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

const GOAL_ICONS = {
  'fat-loss': Gauge,
  strength: Dumbbell,
  'first-timer': Footprints,
  mobility: HeartPulse,
} as const;

export function GoalPlanner() {
  const [activeId, setActiveId] = useState<GoalPlanId>('fat-loss');
  const { openTrialModal } = useAppContext();
  const prefersReduced = useReducedMotion();
  const active = getGoalPlan(activeId);

  const chooseGoal = (id: GoalPlanId) => {
    setActiveId(id);
    trackEvent('goal_plan_select', { goal: id });
  };

  const bookPlan = () => {
    trackEvent('goal_plan_cta', { goal: active.id });
    openTrialModal();
  };

  return (
    <section
      aria-labelledby="goal-planner-heading"
      className="border-t border-white/10 bg-[#0B0B0A] py-20 text-[var(--text-primary)] lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <Reveal className="grid gap-6 border-b border-white/10 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
              03 / CHOOSE YOUR STARTING POINT
            </p>
            <h2
              id="goal-planner-heading"
              className="mt-3 max-w-4xl font-display text-4xl font-extrabold uppercase leading-[0.92] tracking-[-0.02em] sm:text-6xl"
            >
              Your goal changes the plan.{' '}
              <span className="font-editorial font-normal normal-case italic text-[var(--accent)]">
                Not the standard.
              </span>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] lg:col-span-4">
            Choose what brings you in. We will show you the first-session direction before asking
            for your number. Final programming is set in person after a coach understands your
            experience and current capacity.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div
            role="tablist"
            aria-label="Choose a fitness goal"
            className="grid gap-2 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1"
          >
            {GOAL_PLANS.map((plan, index) => {
              const Icon = GOAL_ICONS[plan.id];
              const selected = plan.id === activeId;
              return (
                <button
                  key={plan.id}
                  id={`goal-tab-${plan.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="goal-plan-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => chooseGoal(plan.id)}
                  className={cn(
                    'group flex min-h-20 items-center gap-4 border px-4 py-4 text-left transition-colors sm:px-5',
                    selected
                      ? 'border-[var(--accent)] bg-[var(--surface-800)]'
                      : 'border-white/10 bg-[var(--surface-900)] hover:border-white/30'
                  )}
                >
                  <span
                    className={cn(
                      'grid h-10 w-10 shrink-0 place-items-center border transition-colors',
                      selected
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]'
                        : 'border-white/15 text-[var(--text-secondary)] group-hover:text-white'
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                      0{index + 1} / {plan.shortLabel}
                    </span>
                    <span className="mt-1 block font-display text-lg font-bold uppercase leading-tight text-[var(--text-primary)]">
                      {plan.label}
                    </span>
                  </span>
                  <ArrowUpRight
                    className={cn(
                      'h-4 w-4 shrink-0 transition-transform',
                      selected
                        ? 'text-[var(--accent)]'
                        : 'text-[var(--text-secondary)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                id="goal-plan-panel"
                role="tabpanel"
                aria-labelledby={`goal-tab-${active.id}`}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.42, ease: ARCHITECTURAL_EASE }}
                className="relative overflow-hidden border border-white/12 bg-[var(--surface-900)]"
              >
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-px w-1/2 bg-gradient-to-l from-[var(--accent)] to-transparent"
                />
                <div className="p-6 sm:p-8 lg:p-10">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
                    Suggested starting direction
                  </p>
                  <h3 className="mt-3 max-w-3xl font-display text-4xl font-extrabold uppercase leading-[0.95] sm:text-5xl">
                    {active.headline}
                  </h3>
                  <p className="mt-5 max-w-3xl text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
                    {active.summary}
                  </p>

                  <dl className="mt-8 grid border-y border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-white/10">
                    <div className="border-b border-white/10 py-5 sm:border-b-0 sm:pr-5">
                      <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                        Weekly rhythm
                      </dt>
                      <dd className="mt-2 text-sm font-semibold leading-relaxed text-[var(--text-primary)]">
                        {active.cadence}
                      </dd>
                    </div>
                    <div className="border-b border-white/10 py-5 sm:border-b-0 sm:px-5">
                      <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                        Session one
                      </dt>
                      <dd className="mt-2 text-sm font-semibold leading-relaxed text-[var(--text-primary)]">
                        {active.sessionOne}
                      </dd>
                    </div>
                    <div className="py-5 sm:pl-5">
                      <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                        First milestone
                      </dt>
                      <dd className="mt-2 text-sm font-semibold leading-relaxed text-[var(--text-primary)]">
                        {active.firstMilestone}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                        Useful zones
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-2" aria-label="Recommended gym zones">
                        {active.equipment.map((item) => (
                          <li
                            key={item}
                            className="inline-flex items-center gap-2 border border-white/10 bg-[#0B0B0A] px-3 py-2 text-xs text-[var(--text-primary)]"
                          >
                            <Check className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={bookPlan}
                      className="group inline-flex min-h-13 w-full items-center justify-center gap-3 bg-[var(--accent)] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)] xl:w-auto"
                    >
                      <span>{active.ctaLabel}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            <p className="mt-3 text-[11px] leading-relaxed text-[var(--text-secondary)]">
              Training guidance is general, not medical treatment. Speak to a qualified clinician
              before returning after injury, surgery or a medical diagnosis.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
