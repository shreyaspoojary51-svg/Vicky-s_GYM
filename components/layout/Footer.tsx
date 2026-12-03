'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';
import { LOCATIONS } from '@/lib/config/location-data';
import { useAppContext, type AccentTheme } from '@/components/providers/AppProviders';
import { cn } from '@/lib/utils';

const ACCENT_OPTIONS: Array<{ id: AccentTheme; label: string; swatch: string }> = [
  { id: 'volt', label: 'Volt Lime', swatch: '#CCFF00' },
  { id: 'cyan', label: 'Neon Cyan', swatch: '#00F0FF' },
  { id: 'ember', label: 'Ember Orange', swatch: '#FF5C00' },
];

export function Footer() {
  const { accent, setAccent } = useAppContext();

  return (
    <footer className="border-t border-[var(--surface-700)] bg-[var(--surface-900)] text-[var(--text-secondary)] pb-24 lg:pb-12">
      <div className="mx-auto max-w-[1280px] px-4 pt-14 pb-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Registered Trademark */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight text-[var(--text-primary)]"
            >
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--accent)] text-[var(--accent-fg)] font-display text-sm font-black"
              >
                V
              </span>
              <span>VICKY&apos;S GYM</span>
            </Link>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              Serious strength training, air-conditioned floors, functional turf conditioning, and
              certified floor coaching across northern Mumbai since 2019.
            </p>
            <div className="rounded-xl border border-[var(--surface-700)] bg-[var(--surface-950)]/70 p-3.5 text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Registered Trademark · Since 2019</span>
              </div>
              <p className="text-[var(--text-secondary)]">
                Proprietor: {SITE_CONFIG.proprietor}
              </p>
              <p className="font-mono text-[11px] text-[var(--text-secondary)] tabular-nums">
                App ID {SITE_CONFIG.trademark.appId} · {SITE_CONFIG.trademark.classNo} · Valid to{' '}
                {SITE_CONFIG.trademark.validUntil}
              </p>
            </div>
          </div>

          {/* Column 2: Branches */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.08em] text-[var(--text-primary)] mb-4">
              Branches
            </h2>
            <ul className="space-y-3 text-sm">
              {LOCATIONS.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="group block hover:text-[var(--text-primary)] transition-colors"
                  >
                    <span className="font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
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
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View all 4+ Mumbai branches</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Explore */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.08em] text-[var(--text-primary)] mb-4">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Free Trial Booking', href: '/free-trial' },
                { label: 'Membership Pricing', href: '/pricing' },
                { label: 'Certified Trainers', href: '/trainers' },
                { label: 'Equipment Gallery', href: '/gallery' },
                { label: 'Transformations', href: '/transformations' },
                { label: 'Our Story (Since 2019)', href: '/about' },
                { label: 'Fitness Guides & Blog', href: '/blog' },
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

          {/* Column 4: Contact & Demo Accent Switcher */}
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.08em] text-[var(--text-primary)] mb-4">
                Front Desk &amp; Hours
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href={SITE_CONFIG.primaryPhoneHref}
                    className="inline-flex items-center gap-2 text-[var(--text-primary)] hover:text-[var(--accent)] font-mono tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    <span>{SITE_CONFIG.primaryPhoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex items-center gap-2 hover:text-[var(--text-primary)] break-all"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <span>{SITE_CONFIG.email}</span>
                  </a>
                </li>
                <li className="text-xs leading-relaxed pt-1 font-mono tabular-nums">
                  {SITE_CONFIG.hoursSummary}
                </li>
              </ul>
            </div>

            {/* Client Presentation Accent Switcher */}
            <div className="rounded-xl border border-[var(--surface-700)] bg-[var(--surface-950)]/70 p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-primary)] mb-2.5">
                Demo Brand Accent Preview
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
                        'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors',
                        selected
                          ? 'border-[var(--accent)] bg-[var(--surface-800)] text-[var(--text-primary)]'
                          : 'border-[var(--surface-700)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 rounded-full"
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
        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--surface-700)] pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy" className="hover:text-[var(--text-primary)] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[var(--text-primary)] transition-colors">
              Terms of Use
            </Link>
            <Link href="/disclaimer" className="hover:text-[var(--text-primary)] transition-colors">
              Health Disclaimer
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
