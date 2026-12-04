'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { FaqItem } from '@/lib/config/site';
import { Reveal } from '@/components/motion/MotionPrimitives';

interface FaqAccordionProps {
  items: FaqItem[];
  heading?: string;
  eyebrow?: string;
  showSeeAllLink?: boolean;
}

export function FaqAccordion({
  items,
  heading = 'Straight answers before Day 1.',
  eyebrow = '08 / HOUSE POLICIES & FAQS',
  showSeeAllLink = false,
}: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="faq-section-heading"
      className="bg-[var(--paper-100)] text-[var(--paper-ink)] py-20 lg:py-28 border-t border-[var(--paper-rule)]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--paper-muted)]">
              {eyebrow}
            </div>
            <h2
              id="faq-section-heading"
              className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em] sm:text-5xl"
            >
              {heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--paper-muted)]">
              Clear rules on fees, trials, ladies comfort, parking, and steam access across every
              Vicky&apos;s Gym branch.
            </p>
            {showSeeAllLink && (
              <Link
                href="/faq"
                className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--paper-ink)] border-b border-[var(--paper-ink)] pb-0.5 hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
              >
                <span>View Complete FAQ</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </Reveal>

          <div className="lg:col-span-8 divide-y divide-[var(--paper-rule)] border-y border-[var(--paper-rule)]">
            {items.map((item, idx) => {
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
                      className="flex w-full items-center justify-between gap-4 py-6 text-left group"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-[var(--paper-muted)] tabular-nums">
                          0{idx + 1}
                        </span>
                        <span className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[0.01em] text-[var(--paper-ink)] group-hover:text-[var(--accent)] transition-colors">
                          {item.question}
                        </span>
                      </span>
                      <span className="shrink-0 text-[var(--paper-ink)] group-hover:text-[var(--accent)]">
                        {isOpen ? (
                          <Minus className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          <Plus className="h-5 w-5" aria-hidden="true" />
                        )}
                      </span>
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
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pl-8 sm:pl-9 pr-8 text-sm sm:text-base leading-relaxed text-[var(--paper-muted)]">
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
