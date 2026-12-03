'use client';

import React, { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { Phone, X } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';
import { trackEvent } from '@/lib/analytics';

const DISMISS_KEY = 'vickys-announcement-dismissed-v1';

function subscribeStorage(callback: () => void) {
  window.addEventListener('storage', callback);
  return () => window.removeEventListener('storage', callback);
}

function getDismissedSnapshot(): boolean {
  try {
    return window.localStorage.getItem(DISMISS_KEY) === '1';
  } catch {
    return false;
  }
}

export function AnnouncementBar() {
  const storedDismissed = useSyncExternalStore(
    subscribeStorage,
    getDismissedSnapshot,
    () => false
  );
  const [localDismissed, setLocalDismissed] = useState(false);

  if (storedDismissed || localDismissed) return null;

  const handleDismiss = () => {
    setLocalDismissed(true);
    try {
      window.localStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div
      role="region"
      aria-label="Free trial announcement"
      className="relative z-50 bg-[var(--accent)] text-[var(--accent-fg)] text-xs sm:text-sm font-semibold"
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex flex-1 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
          <span>Free Trial This Week — Kokanipada &amp; C.S. Road</span>
          <span aria-hidden="true" className="hidden sm:inline opacity-45">
            ·
          </span>
          <a
            href={SITE_CONFIG.primaryPhoneHref}
            onClick={() => trackEvent('call_click', { location: 'announcement_bar' })}
            className="inline-flex items-center gap-1 underline decoration-[var(--accent-fg)]/40 underline-offset-2 hover:decoration-[var(--accent-fg)] font-mono tabular-nums"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{SITE_CONFIG.primaryPhoneDisplay}</span>
          </a>
          <span aria-hidden="true" className="hidden md:inline opacity-45">
            ·
          </span>
          <Link
            href="/free-trial"
            onClick={() => trackEvent('cta_click', { location: 'announcement_bar' })}
            className="hidden md:inline underline decoration-[var(--accent-fg)]/45 underline-offset-2 hover:decoration-[var(--accent-fg)]"
          >
            Claim Slot
          </Link>
        </div>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss announcement"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full hover:bg-black/10 transition-colors"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
