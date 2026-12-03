'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { FaqItem } from '@/lib/config/site';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { cn } from '@/lib/utils';

interface FaqAccordionProps {
  items: FaqItem[];
  heading?: string;
  eyebrow?: string;
  showSeeAllLink?: boolean;
}

export function FaqAccordion({
  items,
  heading = 'Common questions before your first workout',
  eyebrow = 'STRAIGHT ANSWERS',
  showSeeAllLink = false,
}: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="faq-section-heading"
      className="bg-[var(--surface-950)] py-20 lg:py-28 border-t border-[var(--surface-700)]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
              {eyebrow}
            </p>
            <h2
              id="faq-section-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)]"
            >
              {heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              Clear policies on fees, free trials, timings, and floor etiquette across every branch.
            </p>
            {showSeeAllLink && (
              <Link
                href="/faq"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
              >
                <span>View All FAQs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </Reveal>

          <div className="lg:col-span-8 divide-y divide-[var(--surface-700)] border-y border-[var(--surface-700)]">
            {items.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={cn(
                          'h-5 w-5 shrink-0 text-[var(--accent)] transition-transform duration-200',
                          isOpen && 'rotate-180'
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-8 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
