'use client';

import React from 'react';
import { SITE_CONFIG } from '@/lib/config/site';
import { AnimatedCounter, StaggerContainer, StaggerItem } from '@/components/motion/MotionPrimitives';

export function TrustStrip() {
  return (
    <section
      aria-label="Key milestones and trust indicators"
      className="border-y border-[var(--surface-700)] bg-[var(--surface-900)]"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8">
        <StaggerContainer className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:divide-x lg:divide-[var(--surface-700)]">
          {SITE_CONFIG.trustStats.map((stat) => (
            <StaggerItem
              key={stat.label}
              className="flex flex-col justify-between lg:px-6 first:lg:pl-0 last:lg:pr-0"
            >
              <div className="font-mono text-3xl font-bold tracking-tight text-[var(--accent)] tabular-nums sm:text-4xl">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={'decimals' in stat ? stat.decimals : 0}
                />
              </div>
              <div className="mt-2 font-display text-sm font-bold text-[var(--text-primary)] sm:text-base">
                {stat.label}
              </div>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{stat.detail}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
