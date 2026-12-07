import React from 'react';
import { SITE_CONFIG } from '@/lib/config/site';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Privacy Notice',
  description: 'How this Vicky’s Gym website demo handles enquiry details, analytics choices and data requests.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <article className="bg-[var(--surface-950)] pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-[var(--surface-700)] pb-6">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">PRIVACY NOTICE · DEMO OPERATIONS</p>
          <h1 className="mt-3 font-display text-5xl font-extrabold uppercase text-[var(--text-primary)] sm:text-6xl leading-[0.95]">Privacy Notice</h1>
          <p className="mt-3 font-mono text-xs text-[var(--text-secondary)]">Effective date: 7 December 2026</p>
        </div>
        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]"><h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">1. Current operating status</h2><p>This website is a client demo. Online forms report success only after a configured external delivery endpoint accepts the request. If delivery is unavailable, the form asks you to contact the gym directly instead.</p></section>
        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]"><h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">2. Details collected</h2><p>A trial or contact request may include your name, mobile number, optional email address, preferred branch, preferred time, training goal, referral source and message. A technical honeypot field is used to reduce automated spam.</p></section>
        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]"><h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">3. Why the details are used</h2><p>The details are used to respond to the request, confirm whether a visit is available and prevent repeated automated submissions. Submitting a request does not create a membership or reserve an appointment.</p></section>
        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]"><h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">4. Optional analytics</h2><p>Optional analytics stays disabled unless you accept it through the on-site privacy control. Your choice is stored in your browser and can be cleared through browser storage settings.</p></section>
        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]"><h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">5. Storage, access and deletion</h2><p>The final retention period, authorised staff list and deletion workflow must be approved before production launch. Until then, do not use this demo for public lead collection. To ask about access, correction or deletion, email <a className="text-[var(--accent)] underline" href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a> or call <a className="text-[var(--accent)] underline" href={SITE_CONFIG.primaryPhoneHref}>{SITE_CONFIG.primaryPhoneDisplay}</a>.</p></section>
        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]"><h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">6. Security and service providers</h2><p>The application validates input, rate-limits repeated requests and can sign delivery requests. No internet service is risk-free. Production deployment must document the hosting and lead-delivery providers that receive personal data.</p></section>
        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]"><h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">7. Changes</h2><p>This notice will be revised when the production domain, delivery provider, retention period and responsible contact are finalised.</p></section>
      </div>
    </article>
  );
}
