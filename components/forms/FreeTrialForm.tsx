'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowUpRight, CheckCircle2, Loader2, MessageCircle, Phone, RotateCcw } from 'lucide-react';
import { BRANCH_OPTIONS, GOAL_OPTIONS, SOURCE_OPTIONS, TIME_OPTIONS, freeTrialSchema, type FreeTrialInput, type FreeTrialPayload } from '@/lib/validations';
import { SITE_CONFIG } from '@/lib/config/site';
import { trackEvent } from '@/lib/analytics';

interface SubmissionResult {
  id: string;
  fullName: string;
  branch: string;
  preferredTime: string;
  whatsappUrl: string;
  message: string;
}

interface FreeTrialFormProps { defaultBranch?: (typeof BRANCH_OPTIONS)[number] }

export function FreeTrialForm({ defaultBranch = 'Kokanipada (Dahisar East)' }: FreeTrialFormProps) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmissionResult | null>(null);
  const [started, setStarted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FreeTrialInput, unknown, FreeTrialPayload>({
    resolver: zodResolver(freeTrialSchema),
    defaultValues: {
      fullName: '', phone: '', email: '', branch: defaultBranch,
      preferredTime: 'Morning (6:00 AM – 11:00 AM)', goal: 'General Fitness',
      heardFrom: 'Google', consent: false, website: '', formType: 'full',
    },
  });

  const onSubmit = async (data: FreeTrialPayload) => {
    setServerError(null);
    setFallbackUrl(null);
    trackEvent('book_trial_submit', { branch: data.branch, goal: data.goal });
    try {
      const response = await fetch('/api/lead', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
      });
      const json = await response.json();
      if (!response.ok || !json.success) {
        setFallbackUrl(json.whatsappUrl ?? null);
        throw new Error(json.message || 'We could not deliver your request.');
      }
      setSubmitted(json);
      trackEvent('generate_lead', { branch: data.branch, form: 'trial' });
    } catch (error) {
      setServerError(error instanceof Error ? error.message : 'We could not deliver your request.');
      trackEvent('form_error', { form: 'trial' });
    }
  };

  const startAgain = () => { setSubmitted(null); setServerError(null); setFallbackUrl(null); reset(); };

  if (submitted) {
    return (
      <div role="status" className="border border-[var(--accent)]/30 bg-[var(--accent)]/5 p-7 sm:p-9">
        <CheckCircle2 aria-hidden="true" className="h-11 w-11 text-[var(--accent)]" />
        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">Request {submitted.id}</p>
        <h2 className="mt-2 font-display text-4xl font-extrabold uppercase text-[var(--text-primary)]">Request delivered</h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">{submitted.message}</p>
        <dl className="mt-6 grid gap-3 border-y border-white/10 py-5 text-sm sm:grid-cols-2">
          <div><dt className="text-[var(--text-muted)]">Branch</dt><dd className="mt-1 text-[var(--text-primary)]">{submitted.branch}</dd></div>
          <div><dt className="text-[var(--text-muted)]">Preferred window</dt><dd className="mt-1 text-[var(--text-primary)]">{submitted.preferredTime}</dd></div>
        </dl>
        <p className="mt-5 text-xs leading-relaxed text-[var(--text-muted)]">This is a request, not a reserved appointment. Wait for the gym team to confirm availability.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={submitted.whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center justify-center gap-2 bg-[var(--accent)] px-5 font-mono text-xs font-bold uppercase tracking-wider text-black"><MessageCircle className="h-4 w-4" /> Follow up on WhatsApp</a>
          <button type="button" onClick={startAgain} className="inline-flex h-11 items-center justify-center gap-2 border border-white/20 px-5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]"><RotateCcw className="h-4 w-4" /> New request</button>
        </div>
      </div>
    );
  }

  const inputClass = 'mt-2 min-h-12 w-full border border-white/15 bg-white/[0.03] px-4 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)]';
  return (
    <form onSubmit={handleSubmit(onSubmit)} onFocus={() => { if (!started) { setStarted(true); trackEvent('book_trial_start'); } }} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label htmlFor="trial-name" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">Full name</label><input id="trial-name" autoComplete="name" className={inputClass} {...register('fullName')} />{errors.fullName && <p className="mt-1 text-xs text-red-400">{errors.fullName.message}</p>}</div>
        <div><label htmlFor="trial-phone" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">Mobile number</label><input id="trial-phone" type="tel" inputMode="tel" autoComplete="tel" className={inputClass} {...register('phone')} />{errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>}</div>
      </div>
      <div><label htmlFor="trial-email" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">Email <span className="normal-case text-[var(--text-muted)]">(optional)</span></label><input id="trial-email" type="email" autoComplete="email" className={inputClass} {...register('email')} />{errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}</div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label htmlFor="trial-branch" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">Preferred branch</label><select id="trial-branch" className={inputClass} {...register('branch')}>{BRANCH_OPTIONS.map((item) => <option key={item} value={item} className="bg-black">{item}</option>)}</select></div>
        <div><label htmlFor="trial-time" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">Preferred time</label><select id="trial-time" className={inputClass} {...register('preferredTime')}>{TIME_OPTIONS.map((item) => <option key={item} value={item} className="bg-black">{item}</option>)}</select></div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label htmlFor="trial-goal" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">Primary goal</label><select id="trial-goal" className={inputClass} {...register('goal')}>{GOAL_OPTIONS.map((item) => <option key={item} value={item} className="bg-black">{item}</option>)}</select></div>
        <div><label htmlFor="trial-source" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">How did you find us?</label><select id="trial-source" className={inputClass} {...register('heardFrom')}>{SOURCE_OPTIONS.map((item) => <option key={item} value={item} className="bg-black">{item}</option>)}</select></div>
      </div>
      <input type="hidden" {...register('formType')} />
      <div className="absolute left-[-9999px]" aria-hidden="true"><label htmlFor="trial-website">Website</label><input id="trial-website" tabIndex={-1} autoComplete="off" {...register('website')} /></div>
      <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[var(--text-secondary)]"><input type="checkbox" className="mt-0.5 h-4 w-4 accent-[var(--accent)]" {...register('consent')} /><span>I agree that Vicky&apos;s Gym may use these details to respond to this trial request. See the <Link href="/privacy" className="underline">privacy notice</Link>.</span></label>
      {errors.consent && <p className="text-xs text-red-400">{errors.consent.message}</p>}
      {serverError && <div role="alert" className="border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-200">{serverError}{fallbackUrl && <a href={fallbackUrl} target="_blank" rel="noreferrer" className="ml-2 underline">Send via WhatsApp instead</a>}</div>}
      <button type="submit" disabled={isSubmitting} className="inline-flex h-13 w-full items-center justify-center gap-2 bg-[var(--accent)] px-6 font-mono text-xs font-bold uppercase tracking-[0.14em] text-black disabled:opacity-60">{isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowUpRight className="h-4 w-4" />}{isSubmitting ? 'Delivering request…' : 'Request a trial visit'}</button>
      <div className="flex flex-col items-center justify-between gap-3 text-[11px] text-[var(--text-muted)] sm:flex-row"><span>No card details. No automatic membership. Confirmation is manual.</span><a href={SITE_CONFIG.primaryPhoneHref} className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]"><Phone className="h-3.5 w-3.5" /> Call instead</a></div>
    </form>
  );
}
