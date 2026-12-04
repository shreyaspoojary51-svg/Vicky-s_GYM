'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';
import { LOCATIONS } from '@/lib/config/location-data';
import { useAppContext, type AccentTheme } from '@/components/providers/AppProviders';
import { cn } from '@/lib/utils';

const ACCENT_OPTIONS: Array<{ id: AccentTheme; label: string; swatch: string }> = [
  { id: 'ember', label: 'Forge Ember', swatch: '#E84C1E' },
  { id: 'brass', label: 'Raw Brass', swatch: '#D4A853' },
  { id: 'volt', label: 'Turf Volt', swatch: '#CCFF00' },
];

export function Footer() {
  const { accent, setAccent } = useAppContext();

  return (
    <footer className="border-t border-white/10 bg-[#0B0B0A] text-[var(--text-secondary)] pb-24 lg:pb-12">
      <div className="mx-auto max-w-[1440px] px-4 pt-16 pb-10 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Registered Trademark */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-flex items-baseline gap-3 text-[var(--text-primary)]"
            >
              <span className="font-display text-3xl font-extrabold uppercase tracking-[0.14em] leading-none">
                VICKY&apos;S
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
                EST. 2019 · MUMBAI
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              Real iron, full-floor air conditioning, outdoor synthetic turf conditioning, detox
              steam recovery, and certified floor coaching across northern Mumbai.
            </p>

            <div className="border-t border-white/10 pt-4 text-xs space-y-1">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-primary)]">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Registered Trademark · Class 41</span>
              </div>
              <p className="text-[var(--text-secondary)]">Proprietor: {SITE_CONFIG.proprietor}</p>
              <p className="font-mono text-[11px] text-[var(--text-secondary)] tabular-nums">
                App ID {SITE_CONFIG.trademark.appId} · Valid through {SITE_CONFIG.trademark.validUntil}
              </p>
            </div>
          </div>

          {/* Column 2: Branches */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-primary)] mb-5">
              Branches
            </h2>
            <ul className="space-y-3.5 text-sm">
              {LOCATIONS.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="group block hover:text-[var(--text-primary)] transition-colors"
                  >
                    <span className="font-display text-base font-bold uppercase tracking-[0.04em] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {loc.shortName}
                    </span>
                    <span className="block text-xs text-[var(--text-secondary)] mt-0.5">
                      {loc.landmark}
                    </span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/locations"
                  className="inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)] hover:underline"
                >
                  All 4+ Mumbai Locations →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-primary)] mb-5">
              Index
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Free Trial', href: '/free-trial' },
                { label: 'Membership Plans', href: '/pricing' },
                { label: 'Certified Coaches', href: '/trainers' },
                { label: 'Floor Lookbook', href: '/gallery' },
                { label: 'Transformations', href: '/transformations' },
                { label: 'Our Story', href: '/about' },
                { label: 'Fitness Journal', href: '/blog' },
                { label: 'FAQ', href: '/faq' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[var(--text-primary)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Front Desk + Accent Preview */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-primary)] mb-5">
                Front Desk
              </h2>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href={SITE_CONFIG.primaryPhoneHref}
                    className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>{SITE_CONFIG.primaryPhoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex items-center gap-2 text-xs hover:text-[var(--text-primary)] break-all"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <span>{SITE_CONFIG.email}</span>
                  </a>
                </li>
                <li className="font-mono text-[11px] leading-relaxed tabular-nums pt-1">
                  {SITE_CONFIG.hoursSummary}
                </li>
              </ul>
            </div>

            <div className="border border-white/10 bg-[#131311] p-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-primary)] mb-3">
                Brand Accent Preview
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Accent color switcher">
                {ACCENT_OPTIONS.map((opt) => {
                  const selected = accent === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAccent(opt.id)}
                      aria-pressed={selected}
                      className={cn(
                        'inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors',
                        selected
                          ? 'border-[var(--accent)] bg-white/[0.06] text-[var(--text-primary)]'
                          : 'border-white/15 text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="h-2 w-2"
                        style={{ backgroundColor: opt.swatch }}
                      />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 font-mono text-[11px] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.legalName} · MUMBAI
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 uppercase tracking-[0.12em]">
            <Link href="/privacy" className="hover:text-[var(--text-primary)] transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-[var(--text-primary)] transition-colors">
              Terms
            </Link>
            <Link href="/disclaimer" className="hover:text-[var(--text-primary)] transition-colors">
              Disclaimer
            </Link>
            <Link href="/contact" className="hover:text-[var(--text-primary)] transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
