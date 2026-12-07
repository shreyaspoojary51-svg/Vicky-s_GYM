'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2, MessageCircle } from 'lucide-react';
import { BRANCH_OPTIONS, contactEnquirySchema, type ContactEnquiryInput } from '@/lib/validations';
import { SITE_CONFIG } from '@/lib/config/site';

export function ContactForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{ name: string; whatsappUrl: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactEnquiryInput>({
    resolver: zodResolver(contactEnquirySchema),
    defaultValues: {
      fullName: '',
      phone: '',
      branch: 'Kokanipada (Dahisar East)',
      message: '',
      consent: false,
      website: '',
    },
  });

  const onSubmit = async (data: ContactEnquiryInput) => {
    setServerError(null);
    setFallbackUrl(null);
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          preferredTime: 'Morning (6:00 AM – 11:00 AM)',
          goal: 'General Fitness',
          heardFrom: 'Other',
          formType: 'contact',
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setFallbackUrl(json.whatsappUrl ?? null);
        throw new Error(json.message || 'We could not deliver your enquiry.');
      }
      setSuccessInfo({ name: data.fullName, whatsappUrl: json.whatsappUrl });
      reset();
    } catch (error) {
      setServerError(error instanceof Error ? error.message : 'We could not deliver your enquiry.');
    }
  };

  if (successInfo) {
    return (
      <div role="status" className="border border-[var(--accent)]/30 bg-[var(--accent)]/5 p-8 text-center">
        <CheckCircle2 aria-hidden="true" className="mx-auto h-10 w-10 text-[var(--accent)]" />
        <h2 className="mt-4 font-display text-3xl font-bold uppercase text-[var(--text-primary)]">
          Request delivered
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          Thanks, {successInfo.name}. The gym team still needs to confirm availability before your visit.
        </p>
        <a
          href={successInfo.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex h-11 items-center gap-2 bg-[var(--accent)] px-5 font-mono text-xs font-bold uppercase tracking-wider text-black"
        >
          <MessageCircle aria-hidden="true" className="h-4 w-4" /> Follow up on WhatsApp
        </a>
      </div>
    );
  }

  const inputClass = 'mt-2 min-h-12 w-full border border-white/15 bg-white/[0.03] px-4 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)]';
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div>
        <label htmlFor="contact-name" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">Name</label>
        <input id="contact-name" autoComplete="name" className={inputClass} {...register('fullName')} />
        {errors.fullName && <p className="mt-1 text-xs text-red-400">{errors.fullName.message}</p>}
      </div>
      <div>
        <label htmlFor="contact-phone" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">Mobile number</label>
        <input id="contact-phone" type="tel" inputMode="tel" autoComplete="tel" className={inputClass} {...register('phone')} />
        {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>}
      </div>
      <div>
        <label htmlFor="contact-branch" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">Preferred branch</label>
        <select id="contact-branch" className={inputClass} {...register('branch')}>
          {BRANCH_OPTIONS.map((branch) => <option key={branch} value={branch} className="bg-black">{branch}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="contact-message" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">What would you like to know?</label>
        <textarea id="contact-message" rows={4} className={`${inputClass} py-3`} {...register('message')} />
      </div>
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>
      <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[var(--text-secondary)]">
        <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[var(--accent)]" {...register('consent')} />
        <span>I agree that Vicky&apos;s Gym may use these details to respond to this enquiry. This is not marketing consent.</span>
      </label>
      {errors.consent && <p className="text-xs text-red-400">{errors.consent.message}</p>}
      {serverError && (
        <div role="alert" className="border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-200">
          {serverError}
          {fallbackUrl && <a href={fallbackUrl} target="_blank" rel="noreferrer" className="ml-2 underline">Send via WhatsApp instead</a>}
        </div>
      )}
      <button type="submit" disabled={isSubmitting} className="inline-flex h-12 w-full items-center justify-center gap-2 bg-[var(--accent)] px-5 font-mono text-xs font-bold uppercase tracking-wider text-black disabled:opacity-60">
        {isSubmitting ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : null}
        {isSubmitting ? 'Delivering request…' : 'Request a callback'}
      </button>
      <p className="text-center text-[11px] text-[var(--text-muted)]">
        Prefer direct contact? Call {SITE_CONFIG.primaryPhoneDisplay} or use WhatsApp. A web submission does not reserve a slot.
      </p>
    </form>
  );
}
