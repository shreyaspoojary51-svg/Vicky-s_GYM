'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';
import { buildWhatsAppUrl } from '@/lib/validations';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export function FloatingActions() {
  const pathname = usePathname();
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowStickyBar(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showDesktopWhatsApp = pathname !== '/' || showStickyBar;

  const whatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumber,
    "Hi Vicky's Gym, I saw your website and would like to book a free trial session."
  );

  return (
    <>
      {/* Desktop Architectural WhatsApp Trigger (hidden on Hero top fold to avoid dock overlap) */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('whatsapp_click', { location: 'floating_fab' })}
        aria-label="Chat with Vicky's Gym on WhatsApp"
        className={cn(
          'fixed bottom-6 right-6 z-40 hidden lg:inline-flex h-11 items-center gap-2 border border-white/15 bg-[#0B0B0A]/92 px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)] backdrop-blur-md shadow-2xl hover:border-[#25D366] hover:text-[#25D366] transition-all duration-300',
          showDesktopWhatsApp
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-3 pointer-events-none'
        )}
      >
        <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
        <span>WhatsApp Desk</span>
      </a>

      {/* Sticky Mobile Bottom CTA Bar (compact <=56px height, appears after 340px scroll) */}
      <div
        aria-label="Quick actions"
        className={cn(
          'fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#0B0B0A]/96 backdrop-blur-md px-3 py-2 lg:hidden transition-transform duration-200',
          showStickyBar ? 'translate-y-0' : 'translate-y-full pointer-events-none'
        )}
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
          <a
            href={SITE_CONFIG.primaryPhoneHref}
            onClick={() => trackEvent('call_click', { location: 'sticky_mobile_bar' })}
            className="inline-flex h-10 items-center justify-center gap-2 border border-white/20 bg-[#131311] font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)]"
          >
            <Phone className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>Call Desk</span>
          </a>
          <Link
            href="/free-trial"
            onClick={() => trackEvent('cta_click', { location: 'sticky_mobile_bar' })}
            className="inline-flex h-10 items-center justify-center bg-[var(--accent)] font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--accent-fg)]"
          >
            Free Trial
          </Link>
        </div>
      </div>
    </>
  );
}
