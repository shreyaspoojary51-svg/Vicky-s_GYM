'use client';

import React from 'react';
import { Wind, Award, Flame, Droplets } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';
import { Reveal, StaggerContainer, StaggerItem } from '@/components/motion/MotionPrimitives';

const PILLAR_ICONS = [Wind, Award, Flame, Droplets];

export function ValueGrid() {
  return (
    <section
      aria-labelledby="why-vickys-heading"
      className="relative bg-[var(--surface-950)] bg-architectural-grid py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
            THE FLOOR STANDARD
          </p>
          <h2
            id="why-vickys-heading"
            className="mt-3 font-display text-3xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
          >
            Built like a serious training house — priced for your neighbourhood
          </h2>
          <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">
            Every square foot across Dahisar and Malad is designed around real lifting, breathable
            cooling, and trainers who actually coach.
          </p>
        </Reveal>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_CONFIG.valuePillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <StaggerItem
                key={pillar.index}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-900)] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--accent)]/60"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[var(--text-secondary)] tabular-nums">
                      {pillar.index}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--surface-700)] bg-[var(--surface-950)] text-[var(--accent)] group-hover:border-[var(--accent)]/50 transition-colors">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold text-[var(--text-primary)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--accent)]">
                    {pillar.headline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[var(--surface-700)] pt-4 text-xs font-mono text-[var(--text-secondary)]">
                  {pillar.metric}
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
