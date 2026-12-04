'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { DAY_PASS_INFO, PRICING_PLANS } from '@/lib/config/site';
import { Reveal } from '@/components/motion/MotionPrimitives';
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
      className="bg-[var(--paper-100)] text-[var(--paper-ink)] py-20 lg:py-28 border-t border-[var(--paper-rule)]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pb-12 border-b border-[var(--paper-rule)]">
          <div className="max-w-2xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--paper-muted)]">
              04 / MEMBERSHIP LEDGER
            </div>
            <h2
              id="pricing-heading"
              className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.02em] sm:text-6xl"
            >
              Published upfront.{' '}
              <span className="font-editorial italic font-normal lowercase text-[var(--accent)]">
                Zero
              </span>{' '}
              surprise fees.
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3">
            <p className="max-w-sm text-sm text-[var(--paper-muted)] lg:text-right">
              No secret admission charges or lock-in contracts. Take your free trial first — choose
              your cycle only when you love the floor.
            </p>
            {!showAllPlans && (
              <Link
                href="/pricing"
                onClick={() => trackEvent('pricing_view', { source: 'homepage_preview' })}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--paper-ink)] border-b border-[var(--paper-ink)] pb-0.5 hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
              >
                <span>Compare All 4 Tiers &amp; Matrix</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        </Reveal>

        {/* Club Membership Ledger Rows — Architectural Typography, Zero AI SaaS Cards */}
        <div className="divide-y divide-[var(--paper-rule)] border-b border-[var(--paper-rule)]">
          {plans.map((plan, idx) => (
            <div
              key={plan.id}
              className={cn(
                'grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:items-center lg:py-10 transition-colors',
                plan.popular
                  ? 'bg-[#0B0B0A] text-[var(--text-primary)] -mx-4 px-4 sm:-mx-8 sm:px-8 lg:-mx-6 lg:px-6 my-2'
                  : ''
              )}
            >
              {/* Tier Title + Index */}
              <div className="lg:col-span-3">
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      'font-mono text-xs tabular-nums',
                      plan.popular ? 'text-[var(--accent)]' : 'text-[var(--paper-muted)]'
                    )}
                  >
                    0{idx + 1}
                  </span>
                  {plan.popular && (
                    <span className="bg-[var(--accent)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--accent-fg)]">
                      Most Chosen
                    </span>
                  )}
                </div>
                <h3 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[0.02em]">
                  {plan.name}
                </h3>
                <p
                  className={cn(
                    'mt-1 text-xs leading-relaxed',
                    plan.popular ? 'text-[var(--text-secondary)]' : 'text-[var(--paper-muted)]'
                  )}
                >
                  {plan.tagline}
                </p>
              </div>

              {/* Monumental Price Spec */}
              <div className="lg:col-span-3">
                <div className="font-display text-5xl sm:text-6xl font-extrabold tracking-tight tabular-nums leading-none">
                  {plan.priceFormatted}
                </div>
                <div
                  className={cn(
                    'mt-2 font-mono text-xs uppercase tracking-[0.12em] tabular-nums',
                    plan.popular ? 'text-[var(--accent)]' : 'text-[var(--paper-muted)]'
                  )}
                >
                  {plan.duration} · {plan.effectiveMonthly}
                </div>
              </div>

              {/* Clean Inclusions */}
              <ul
                className={cn(
                  'lg:col-span-4 grid grid-cols-1 gap-2 text-xs sm:text-sm',
                  plan.popular ? 'text-[var(--text-primary)]/90' : 'text-[var(--paper-ink)]/85'
                )}
              >
                {plan.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>

              {/* Sharp CTA */}
              <div className="lg:col-span-2 lg:text-right">
                <Link
                  href="/free-trial"
                  onClick={() => trackEvent('cta_click', { location: `pricing_${plan.id}` })}
                  className={cn(
                    'inline-flex h-12 w-full lg:w-auto items-center justify-center gap-2 px-5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition-colors whitespace-nowrap',
                    plan.popular
                      ? 'bg-[var(--accent)] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)]'
                      : 'border border-[var(--paper-ink)] text-[var(--paper-ink)] hover:bg-[var(--paper-ink)] hover:text-[var(--paper-100)]'
                  )}
                >
                  <span>Start Trial</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* FlexIndia ₹49 Single-Day Pass Architectural Strip */}
        <div className="mt-8 flex flex-col gap-5 bg-[#131311] text-[var(--text-primary)] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
              SINGLE-DAY DROP-IN · {DAY_PASS_INFO.priceFormatted} VIA {DAY_PASS_INFO.provider}
            </div>
            <p className="mt-2 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.02em]">
              {DAY_PASS_INFO.headline}
            </p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">{DAY_PASS_INFO.details}</p>
          </div>

          <Link
            href="/free-trial"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 bg-[var(--accent)] px-6 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap"
          >
            <span>Book Free Trial</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
