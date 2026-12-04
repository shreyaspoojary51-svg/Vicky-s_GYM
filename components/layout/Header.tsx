'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SITE_CONFIG } from '@/lib/config/site';
import { LOCATIONS } from '@/lib/config/location-data';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';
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
    const onScroll = () => setScrolled(window.scrollY > 36);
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
    { label: 'Plans', href: '/pricing' },
    { label: 'Coaches', href: '/trainers' },
    { label: 'Floor', href: '/gallery' },
    { label: 'Journal', href: '/blog' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 h-16 transition-all duration-300',
        scrolled || !isHome || mobileMenuOpen
          ? 'bg-[#0B0B0A]/94 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#0B0B0A]/80 to-transparent border-b border-transparent'
      )}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-8 lg:px-12">
        {/* Zone 1: Monumental Gym Wordmark */}
        <Link
          href="/"
          className="inline-flex shrink-0 items-baseline gap-2.5 whitespace-nowrap text-[var(--text-primary)] group"
        >
          <span className="font-display text-2xl font-extrabold uppercase tracking-[0.14em] leading-none">
            VICKY&apos;S
          </span>
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-secondary)] border-l border-white/20 pl-2.5">
            GYM · EST. 19
          </span>
        </Link>

        {/* Zone 2: Spaced Architectural Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setLocationsOpen((v) => !v)}
              aria-expanded={locationsOpen}
              aria-haspopup="true"
              className={cn(
                'inline-flex items-center gap-1 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.16em] transition-colors py-2',
                pathname.startsWith('/locations')
                  ? 'text-[var(--accent)]'
                  : 'text-[var(--text-primary)]/80 hover:text-[var(--text-primary)]'
              )}
            >
              <span>Branches</span>
              <ChevronDown
                className={cn(
                  'h-3.5 w-3.5 transition-transform duration-200',
                  locationsOpen && 'rotate-180'
                )}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {locationsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full mt-2 w-80 border border-white/15 bg-[#0B0B0A] shadow-2xl"
                >
                  <div className="border-b border-white/10 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                    Northern Mumbai Houses
                  </div>
                  <div className="divide-y divide-white/10">
                    {LOCATIONS.map((loc, idx) => (
                      <Link
                        key={loc.slug}
                        href={`/locations/${loc.slug}`}
                        className="group flex items-start justify-between gap-3 px-4 py-3.5 hover:bg-white/[0.04] transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] text-[var(--accent)]">
                              0{idx + 1}
                            </span>
                            <span className="font-display text-base font-bold uppercase tracking-[0.06em] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                              {loc.shortName}
                            </span>
                          </div>
                          <div className="mt-0.5 text-xs text-[var(--text-secondary)] truncate">
                            {loc.area} · {loc.hoursWeekday.replace('Mon–Sat: ', '')}
                          </div>
                        </div>
                        <ArrowUpRight
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--accent)]"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/locations"
                    className="block border-t border-white/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)] hover:bg-white/[0.04] transition-colors"
                  >
                    View All Branches →
                  </Link>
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
                  'whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.16em] transition-colors py-2',
                  active
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--text-primary)]/80 hover:text-[var(--text-primary)]'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Direct Desk Line + Sharp Architectural CTA */}
        <div className="flex shrink-0 items-center gap-4">
          <a
            href={SITE_CONFIG.primaryPhoneHref}
            onClick={() => trackEvent('call_click', { location: 'header' })}
            className="hidden xl:inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-[11px] tracking-[0.08em] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors tabular-nums"
          >
            <Phone className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>{SITE_CONFIG.primaryPhoneDisplay}</span>
          </a>

          <Link
            href="/free-trial"
            onClick={() => trackEvent('cta_click', { location: 'header_book_trial' })}
            className="group relative inline-flex h-10 shrink-0 items-center justify-center gap-1.5 overflow-hidden bg-[var(--accent)] px-4 sm:px-5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)] whitespace-nowrap"
          >
            <span>Free Trial</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[var(--text-primary)] hover:border-[var(--accent)] lg:hidden transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Fullscreen Architectural Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto bg-[#0B0B0A] border-t border-white/10 px-6 py-8 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="space-y-8 pb-12">
              <div className="space-y-1 border-b border-white/10 pb-6">
                {[
                  { label: 'Membership Plans', href: '/pricing' },
                  { label: 'Certified Coaches', href: '/trainers' },
                  { label: 'Floor & Equipment', href: '/gallery' },
                  { label: 'Transformations', href: '/transformations' },
                  { label: 'Fitness Journal', href: '/blog' },
                  { label: 'Our Story (Est. 2019)', href: '/about' },
                  { label: 'FAQ', href: '/faq' },
                  { label: 'Contact', href: '/contact' },
                ].map((item, idx) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex min-h-[46px] items-baseline justify-between py-2 border-b border-white/[0.06] last:border-b-0"
                  >
                    <span className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-[var(--text-primary)]">
                      {item.label}
                    </span>
                    <span className="font-mono text-[10px] text-[var(--text-secondary)]">
                      0{idx + 1}
                    </span>
                  </Link>
                ))}
              </div>

              <div>
                <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                  Mumbai Branches
                </div>
                <div className="divide-y divide-white/10 border-y border-white/10">
                  {LOCATIONS.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      className="flex items-center justify-between py-3.5 text-sm text-[var(--text-primary)]"
                    >
                      <span className="font-semibold">{loc.shortName}</span>
                      <span className="font-mono text-xs text-[var(--text-secondary)]">
                        {loc.area}
                      </span>
                    </Link>
                  ))}
                  <Link
                    href="/locations"
                    className="block py-3 font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]"
                  >
                    All 4+ Mumbai Locations →
                  </Link>
                </div>
              </div>

              <div className="space-y-3">
                <Link
                  href="/free-trial"
                  className="flex h-12 w-full items-center justify-center gap-2 bg-[var(--accent)] font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-fg)]"
                >
                  <span>Book Your Free Trial</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={SITE_CONFIG.primaryPhoneHref}
                  className="flex h-12 w-full items-center justify-center gap-2 border border-white/20 font-mono text-xs font-semibold tracking-[0.08em] text-[var(--text-primary)] tabular-nums"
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
