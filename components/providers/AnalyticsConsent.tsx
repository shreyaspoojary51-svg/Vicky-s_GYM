'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { BarChart3, X } from 'lucide-react';

const CONSENT_KEY = 'vickys-gym-analytics-consent-v1';

type ConsentValue = 'accepted' | 'declined';

function applyConsent(value: ConsentValue) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'consent_update',
    analytics_storage: value === 'accepted' ? 'granted' : 'denied',
  });
  window.dispatchEvent(new CustomEvent('vickys:analytics-consent', { detail: value }));
}

export function AnalyticsConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY) as ConsentValue | null;
      if (saved === 'accepted' || saved === 'declined') {
        applyConsent(saved);
        return;
      }
    } catch {
      // If storage is unavailable, show a choice and keep analytics disabled by default.
    }
    const timer = window.setTimeout(() => setVisible(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  const choose = (value: ConsentValue) => {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // Consent still applies for the current page even if storage is blocked.
    }
    applyConsent(value);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-labelledby="analytics-consent-title"
      className="fixed bottom-4 left-4 right-4 z-[90] mx-auto max-w-3xl border border-white/15 bg-[#131311] p-4 text-[var(--text-primary)] shadow-[0_20px_80px_rgba(0,0,0,0.5)] sm:p-5 lg:bottom-6"
    >
      <button
        type="button"
        onClick={() => choose('declined')}
        aria-label="Close and decline optional analytics"
        className="absolute right-3 top-3 grid h-9 w-9 place-items-center text-[var(--text-secondary)] transition-colors hover:text-white"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
      <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <div className="flex gap-3 pr-9 sm:pr-0">
          <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center border border-white/10 bg-[#0B0B0A] text-[var(--accent)]">
            <BarChart3 className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 id="analytics-consent-title" className="font-display text-xl font-bold uppercase">
              Help us improve the booking journey
            </h2>
            <p className="mt-1 max-w-xl text-xs leading-5 text-[var(--text-secondary)]">
              Optional analytics tell us which pages and buttons help visitors. Essential form and
              security functions work either way. Read the{' '}
              <Link href="/privacy" className="text-[var(--text-primary)] underline underline-offset-2">
                privacy notice
              </Link>
              .
            </p>
          </div>
        </div>
        <div className="flex gap-2 sm:justify-end">
          <button
            type="button"
            onClick={() => choose('declined')}
            className="min-h-11 flex-1 border border-white/15 px-4 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--text-secondary)] transition-colors hover:border-white/35 hover:text-white sm:flex-none"
          >
            Essential only
          </button>
          <button
            type="button"
            onClick={() => choose('accepted')}
            className="min-h-11 flex-1 bg-[var(--accent)] px-4 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)] sm:flex-none"
          >
            Allow analytics
          </button>
        </div>
      </div>
    </aside>
  );
}
