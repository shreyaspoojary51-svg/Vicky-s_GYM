'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';
import { buildWhatsAppUrl } from '@/lib/validations';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export function FloatingActions() {
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowStickyBar(window.scrollY > 300);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumber,
    "Hi Vicky's Gym, I saw your website and would like to book a free trial session."
  );

  return (
    <>
      {/* Desktop/Tablet Floating WhatsApp Button */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('whatsapp_click', { location: 'floating_fab' })}
        aria-label="Chat with Vicky's Gym on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden lg:inline-flex h-13 items-center gap-2.5 rounded-full bg-[#25D366] px-5 text-sm font-bold text-[#052410] shadow-xl hover:brightness-105 transition-transform hover:-translate-y-0.5"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      {/* Sticky Mobile Bottom CTA Bar (compact <=56px height, appears after 300px scroll) */}
      <div
        aria-label="Quick actions"
        className={cn(
          'fixed inset-x-0 bottom-0 z-40 border-t border-[var(--surface-700)] bg-[var(--surface-950)]/95 backdrop-blur-md px-3 py-2 lg:hidden transition-transform duration-200',
          showStickyBar ? 'translate-y-0' : 'translate-y-full pointer-events-none'
        )}
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={SITE_CONFIG.primaryPhoneHref}
            onClick={() => trackEvent('call_click', { location: 'sticky_mobile_bar' })}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[var(--surface-700)] bg-[var(--surface-900)] text-xs font-semibold text-[var(--text-primary)]"
          >
            <Phone className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <Link
            href="/free-trial"
            onClick={() => trackEvent('cta_click', { location: 'sticky_mobile_bar' })}
            className="inline-flex h-10 items-center justify-center rounded-full bg-[var(--accent)] text-xs font-bold text-[var(--accent-fg)]"
          >
            Book Free Trial
          </Link>
        </div>
      </div>
    </>
  );
}
