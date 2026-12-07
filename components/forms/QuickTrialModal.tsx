'use client';

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRANCH_OPTIONS, quickTrialSchema, type QuickTrialInput } from '@/lib/validations';
import { useAppContext } from '@/components/providers/AppProviders';
import { trackEvent } from '@/lib/analytics';

interface ModalResult { fullName: string; branch: string; whatsappUrl: string; message?: string }

export function QuickTrialModal() {
  const { isTrialModalOpen, closeTrialModal, preselectedBranch } = useAppContext();
  const [serverError, setServerError] = useState<string | null>(null);
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);
  const [result, setResult] = useState<ModalResult | null>(null);
  const { register, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm<QuickTrialInput>({
    resolver: zodResolver(quickTrialSchema),
    defaultValues: { fullName: '', phone: '', branch: preselectedBranch, consent: false, website: '' },
  });

  useEffect(() => { setValue('branch', preselectedBranch); }, [preselectedBranch, setValue]);
  useEffect(() => {
    if (!isTrialModalOpen) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') closeTrialModal(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isTrialModalOpen, closeTrialModal]);

  const dismiss = () => { closeTrialModal(); setTimeout(() => { setResult(null); setServerError(null); setFallbackUrl(null); reset(); }, 250); };
  const onSubmit = async (data: QuickTrialInput) => {
    setServerError(null); setFallbackUrl(null);
    try {
      const response = await fetch('/api/lead', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        // formType must be one of the values accepted by freeTrialSchema ('full' | 'modal' | 'contact').
        body: JSON.stringify({ ...data, email: '', preferredTime: 'Morning (6:00 AM – 11:00 AM)', goal: 'General Fitness', heardFrom: 'Other', formType: 'modal' }),
      });
      const json = await response.json();
      if (!response.ok || !json.success) { setFallbackUrl(json.whatsappUrl ?? null); throw new Error(json.message || 'We could not deliver your request.'); }
      setResult({ ...json, fullName: data.fullName, branch: data.branch });
      trackEvent('generate_lead', { branch: data.branch, form: 'quick-trial' });
    } catch (error) { setServerError(error instanceof Error ? error.message : 'We could not deliver your request.'); }
  };

  const inputClass = 'mt-2 min-h-12 w-full border border-white/15 bg-white/[0.03] px-4 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent)]';
  return (
    <AnimatePresence>
      {isTrialModalOpen && (
        <motion.div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) dismiss(); }}>
          <motion.section role="dialog" aria-modal="true" aria-labelledby="quick-trial-title" className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto border border-white/15 bg-[#11110f] p-6 shadow-2xl sm:p-8" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }}>
            <button type="button" onClick={dismiss} aria-label="Close trial request" className="absolute right-4 top-4 grid h-10 w-10 place-items-center border border-white/15 text-[var(--text-secondary)]"><X className="h-4 w-4" /></button>
            {result ? (
              <div role="status" className="pr-8"><CheckCircle2 className="h-10 w-10 text-[var(--accent)]" /><h2 id="quick-trial-title" className="mt-5 font-display text-4xl font-extrabold uppercase text-[var(--text-primary)]">Request delivered</h2><p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">{result.message} This does not reserve a slot.</p><a href={result.whatsappUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex h-11 items-center gap-2 bg-[var(--accent)] px-5 font-mono text-xs font-bold uppercase tracking-wider text-black"><MessageCircle className="h-4 w-4" /> Follow up on WhatsApp</a></div>
            ) : (
              <><p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">Quick request</p><h2 id="quick-trial-title" className="mt-3 pr-10 font-display text-4xl font-extrabold uppercase text-[var(--text-primary)]">Request a trial visit</h2><p className="mt-3 text-sm text-[var(--text-secondary)]">Send your preferred branch. The team will confirm availability manually.</p>
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-7 space-y-5">
                <div><label htmlFor="quick-name" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">Full name</label><input id="quick-name" autoComplete="name" className={inputClass} {...register('fullName')} />{errors.fullName && <p className="mt-1 text-xs text-red-400">{errors.fullName.message}</p>}</div>
                <div><label htmlFor="quick-phone" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">Mobile number</label><input id="quick-phone" type="tel" inputMode="tel" autoComplete="tel" className={inputClass} {...register('phone')} />{errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>}</div>
                <div><label htmlFor="quick-branch" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">Preferred branch</label><select id="quick-branch" className={inputClass} {...register('branch')}>{BRANCH_OPTIONS.map((branch) => <option key={branch} value={branch} className="bg-black">{branch}</option>)}</select></div>
                <div className="absolute left-[-9999px]" aria-hidden="true"><label htmlFor="quick-website">Website</label><input id="quick-website" tabIndex={-1} autoComplete="off" {...register('website')} /></div>
                <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[var(--text-secondary)]"><input type="checkbox" className="mt-0.5 h-4 w-4 accent-[var(--accent)]" {...register('consent')} /><span>I agree that Vicky&apos;s Gym may use these details to respond to this request.</span></label>{errors.consent && <p className="text-xs text-red-400">{errors.consent.message}</p>}
                {serverError && <div role="alert" className="border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-200">{serverError}{fallbackUrl && <a href={fallbackUrl} target="_blank" rel="noreferrer" className="ml-2 underline">Use WhatsApp instead</a>}</div>}
                <button type="submit" disabled={isSubmitting} className="inline-flex h-12 w-full items-center justify-center gap-2 bg-[var(--accent)] px-5 font-mono text-xs font-bold uppercase tracking-wider text-black disabled:opacity-60">{isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}{isSubmitting ? 'Delivering…' : 'Send request'}</button>
              </form></>
            )}
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
