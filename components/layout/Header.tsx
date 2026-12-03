'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, MapPin, Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SITE_CONFIG } from '@/lib/config/site';
import { LOCATIONS } from '@/lib/config/location-data';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [locationsOpenPath, setLocationsOpenPath] = useState<string | null>(null);
  const [mobileMenuOpenPath, setMobileMenuOpenPath] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const locationsOpen = locationsOpenPath === pathname;
  const mobileMenuOpen = mobileMenuOpenPath === pathname;

  const setLocationsOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setLocationsOpenPath((prevPath) => {
      const current = prevPath === pathname;
      const target = typeof next === 'function' ? next(current) : next;
      return target ? pathname : null;
    });
  };

  const setMobileMenuOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setMobileMenuOpenPath((prevPath) => {
      const current = prevPath === pathname;
      const target = typeof next === 'function' ? next(current) : next;
      return target ? pathname : null;
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setLocationsOpenPath(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLocationsOpenPath(null);
        setMobileMenuOpenPath(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navItems = [
    { label: 'Pricing', href: '/pricing' },
    { label: 'Trainers', href: '/trainers' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Blog', href: '/blog' },
  ];

  return (
    <header
      className={cn(
        'sticky top-0 z-40 h-16 w-full transition-colors duration-200',
        scrolled
          ? 'bg-[var(--surface-950)]/90 backdrop-blur-md border-b border-[var(--surface-700)]/80'
          : 'bg-[var(--surface-950)]/75 backdrop-blur-sm border-b border-transparent'
      )}
    >
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-lg font-extrabold tracking-tight text-[var(--text-primary)]"
        >
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--accent)] text-[var(--accent-fg)] font-display text-sm font-black"
          >
            V
          </span>
          <span>VICKY&apos;S GYM</span>
        </Link>

        {/* Zone 2: Desktop Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setLocationsOpen((v) => !v)}
              aria-expanded={locationsOpen}
              aria-haspopup="true"
              className={cn(
                'inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium transition-colors py-2',
                pathname.startsWith('/locations')
                  ? 'text-[var(--accent)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              <span>Locations</span>
              <ChevronDown
                className={cn(
                  'h-4 w-4 transition-transform duration-200',
                  locationsOpen && 'rotate-180'
                )}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {locationsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full mt-2 w-80 rounded-xl border border-[var(--surface-700)] bg-[var(--surface-900)] p-2 shadow-2xl"
                >
                  <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                    Northern Mumbai Branches
                  </div>
                  <div className="space-y-1">
                    {LOCATIONS.map((loc) => (
                      <Link
                        key={loc.slug}
                        href={`/locations/${loc.slug}`}
                        className="flex items-start gap-2.5 rounded-lg px-3 py-2.5 text-sm hover:bg-[var(--surface-800)] transition-colors"
                      >
                        <MapPin
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <div className="font-semibold text-[var(--text-primary)]">
                            {loc.shortName}
                          </div>
                          <div className="text-xs text-[var(--text-secondary)] truncate">
                            {loc.area} · {loc.hoursWeekday.replace('Mon–Sat: ', '')}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-2 border-t border-[var(--surface-700)] pt-2">
                    <Link
                      href="/locations"
                      className="block rounded-lg px-3 py-2 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--surface-800)] transition-colors"
                    >
                      View all branches &amp; catchment map →
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'whitespace-nowrap text-sm font-medium transition-colors py-2',
                  active
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Right Actions */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={SITE_CONFIG.primaryPhoneHref}
            onClick={() => trackEvent('call_click', { location: 'header' })}
            className="hidden xl:inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors font-mono tabular-nums"
          >
            <Phone className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>{SITE_CONFIG.primaryPhoneDisplay}</span>
          </a>

          <Link
            href="/free-trial"
            onClick={() => trackEvent('cta_click', { location: 'header_book_trial' })}
            className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[var(--accent)] px-4 sm:px-5 text-xs sm:text-sm font-bold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors"
          >
            Book Free Trial
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--surface-700)] text-[var(--text-primary)] hover:bg-[var(--surface-800)] lg:hidden transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto bg-[var(--surface-950)] border-t border-[var(--surface-700)] px-5 py-6 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="space-y-6">
              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                  Branches
                </div>
                <div className="space-y-1.5">
                  {LOCATIONS.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      className="flex items-center justify-between rounded-xl border border-[var(--surface-700)] bg-[var(--surface-900)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)]"
                    >
                      <span>{loc.shortName}</span>
                      <span className="text-xs text-[var(--text-secondary)]">{loc.area}</span>
                    </Link>
                  ))}
                  <Link
                    href="/locations"
                    className="block px-2 py-2 text-sm font-semibold text-[var(--accent)]"
                  >
                    All Locations &amp; Directions →
                  </Link>
                </div>
              </div>

              <div className="border-t border-[var(--surface-700)] pt-5 space-y-1">
                {[
                  { label: 'Pricing & Plans', href: '/pricing' },
                  { label: 'Certified Trainers', href: '/trainers' },
                  { label: 'Floor & Equipment Gallery', href: '/gallery' },
                  { label: 'Transformations', href: '/transformations' },
                  { label: 'Blog & Fitness Guides', href: '/blog' },
                  { label: 'About Vicky’s Gym', href: '/about' },
                  { label: 'FAQ', href: '/faq' },
                  { label: 'Contact & Branches', href: '/contact' },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex min-h-[44px] items-center justify-between rounded-lg px-2 text-base font-medium text-[var(--text-primary)] hover:bg-[var(--surface-800)]"
                  >
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>

              <div className="border-t border-[var(--surface-700)] pt-5 space-y-3 pb-10">
                <Link
                  href="/free-trial"
                  className="flex h-12 w-full items-center justify-center rounded-full bg-[var(--accent)] text-sm font-bold text-[var(--accent-fg)]"
                >
                  Book Your Free Trial
                </Link>
                <a
                  href={SITE_CONFIG.primaryPhoneHref}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[var(--surface-700)] text-sm font-semibold text-[var(--text-primary)] font-mono tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>Call {SITE_CONFIG.primaryPhoneDisplay}</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
