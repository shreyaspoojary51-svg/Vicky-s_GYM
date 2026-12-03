'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { DAY_PASS_INFO, PRICING_PLANS } from '@/lib/config/site';
import { Reveal, StaggerContainer, StaggerItem } from '@/components/motion/MotionPrimitives';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

interface PricingPreviewProps {
  showAllPlans?: boolean;
}

export function PricingPreview({ showAllPlans = false }: PricingPreviewProps) {
  const plans = showAllPlans
    ? PRICING_PLANS
    : PRICING_PLANS.filter((p) => ['monthly', 'quarterly', 'annual'].includes(p.id));

  return (
    <section
      aria-labelledby="pricing-heading"
      className="bg-[var(--surface-950)] py-20 lg:py-28 border-t border-[var(--surface-700)]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
              TRANSPARENT PLANS
            </p>
            <h2
              id="pricing-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl"
            >
              Honest Mumbai pricing — published upfront
            </h2>
            <p className="mt-3 text-base text-[var(--text-secondary)]">
              No hidden registration traps or pushy upsells. Walk in for a free trial first, then
              pick the billing cycle that fits your routine.
            </p>
          </div>
          {!showAllPlans && (
            <Link
              href="/pricing"
              onClick={() => trackEvent('pricing_view', { source: 'homepage_preview' })}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline whitespace-nowrap"
            >
              <span>Compare All 4 Plans</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </Reveal>

        <StaggerContainer
          className={cn(
            'grid grid-cols-1 gap-6',
            showAllPlans ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'
          )}
        >
          {plans.map((plan) => (
            <StaggerItem
              key={plan.id}
              className={cn(
                'relative flex flex-col justify-between rounded-2xl border p-7 transition-all duration-200 hover:-translate-y-1',
                plan.popular
                  ? 'border-[var(--accent)] bg-[var(--surface-900)] shadow-[0_0_40px_var(--accent-glow)]'
                  : 'border-[var(--surface-700)] bg-[var(--surface-900)] hover:border-[var(--text-secondary)]/60'
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {plan.name}
                  </span>
                  {plan.popular ? (
                    <span className="rounded-md bg-[var(--accent)] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.06em] text-[var(--accent-fg)]">
                      Most Popular
                    </span>
                  ) : (
                    <span className="font-mono text-xs text-[var(--text-secondary)]">
                      {plan.duration}
                    </span>
                  )}
                </div>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-mono text-4xl font-bold tracking-tight text-[var(--text-primary)] tabular-nums">
                    {plan.priceFormatted}
                  </span>
                  <span className="text-xs text-[var(--text-secondary)]">/ {plan.duration}</span>
                </div>
                <p className="mt-1 font-mono text-xs font-semibold text-[var(--accent)] tabular-nums">
                  {plan.effectiveMonthly}
                </p>

                <p className="mt-4 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {plan.tagline}
                </p>

                <ul className="mt-6 space-y-3 border-t border-[var(--surface-700)] pt-6 text-sm text-[var(--text-primary)]/90">
                  {plan.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  href="/free-trial"
                  onClick={() => trackEvent('cta_click', { location: `pricing_${plan.id}` })}
                  className={cn(
                    'flex h-12 w-full items-center justify-center rounded-full text-sm font-bold transition-colors',
                    plan.popular
                      ? 'bg-[var(--accent)] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)]'
                      : 'border border-[var(--surface-700)] bg-[var(--surface-950)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                  )}
                >
                  {plan.ctaLabel}
                </Link>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* FlexIndia ₹49 Day Pass Strip */}
        <Reveal className="mt-8 flex flex-col gap-4 rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-900)] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent)]">
              SINGLE-DAY TRIAL OPTION · {DAY_PASS_INFO.priceFormatted} VIA {DAY_PASS_INFO.provider}
            </div>
            <p className="mt-1.5 font-display text-base font-bold text-[var(--text-primary)]">
              {DAY_PASS_INFO.headline}
            </p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">{DAY_PASS_INFO.details}</p>
          </div>
          <Link
            href="/free-trial"
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-full border border-[var(--accent)] px-6 text-xs font-bold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-fg)] transition-colors whitespace-nowrap"
          >
            Book Complimentary Trial
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
