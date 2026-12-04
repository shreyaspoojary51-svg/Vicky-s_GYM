'use client';

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BRANCH_OPTIONS,
  quickTrialSchema,
  type QuickTrialInput,
} from '@/lib/validations';
import { useAppContext } from '@/components/providers/AppProviders';
import { trackEvent } from '@/lib/analytics';

interface ModalResult {
  fullName: string;
  branch: string;
  whatsappUrl: string;
  duplicate?: boolean;
  message?: string;
}

export function QuickTrialModal() {
  const { isTrialModalOpen, closeTrialModal, preselectedBranch } = useAppContext();
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<ModalResult | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<QuickTrialInput>({
    resolver: zodResolver(quickTrialSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      branch: preselectedBranch,
      consent: true,
      website: '',
    },
  });

  useEffect(() => {
    setValue('branch', preselectedBranch);
  }, [preselectedBranch, setValue]);

  useEffect(() => {
    if (!isTrialModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeTrialModal();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isTrialModalOpen, closeTrialModal]);

  const handleClose = () => {
    setResult(null);
    setServerError(null);
    reset({
      fullName: '',
      phone: '',
      branch: preselectedBranch,
      consent: true,
      website: '',
    });
    closeTrialModal();
  };

  const onSubmit = async (data: QuickTrialInput) => {
    setServerError(null);
    trackEvent('book_trial_submit', { source: 'quick_modal', branch: data.branch });

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          preferredTime: 'Evening Peak (5:00 PM – 11:00 PM)',
          goal: 'General Fitness',
          formType: 'modal',
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setServerError(json.error || 'Could not book your trial right now. Please try again.');
        trackEvent('form_error', { source: 'quick_modal' });
        return;
      }
      trackEvent('generate_lead', { source: 'quick_modal', branch: data.branch });
      setResult({
        fullName: data.fullName,
        branch: data.branch,
        whatsappUrl: json.whatsappUrl,
        duplicate: json.duplicate,
        message: json.message,
      });
    } catch {
      setServerError('Network error. Please call +91 98334 87070 or try again.');
    }
  };

  return (
    <AnimatePresence>
      {isTrialModalOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-trial-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-md border border-[var(--surface-700)] bg-[var(--surface-900)] p-6 sm:p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-[var(--surface-700)]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                  30-SECOND PASS · ZERO OBLIGATION
                </p>
                <h2
                  id="quick-trial-title"
                  className="mt-1.5 font-display text-3xl font-extrabold uppercase tracking-[-0.01em] text-[var(--text-primary)] leading-none"
                >
                  Book Your <span className="font-editorial italic font-normal normal-case">Free Trial</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--surface-700)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)] transition-colors"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {result ? (
              <div className="space-y-5 py-2">
                <div className="flex items-center gap-2.5 text-[var(--success)]">
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span className="font-display text-2xl font-bold uppercase tracking-[0.02em] text-[var(--text-primary)]">
                    {result.duplicate
                      ? 'Trial Already Reserved'
                      : `You’re On The List, ${result.fullName}`}
                  </span>
                </div>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {result.message ||
                    `Our ${result.branch} reception desk will reach out within 2 hours during open hours (6:00 AM – 11:00 PM).`}
                </p>
                <a
                  href={result.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-full items-center justify-center gap-2 bg-[#25D366] font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#052410] hover:opacity-95 transition-opacity"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Confirm Faster on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  Close window
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="quick-website">Website</label>
                  <input id="quick-website" tabIndex={-1} autoComplete="off" {...register('website')} />
                </div>

                <div>
                  <label
                    htmlFor="quick-name"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="quick-name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g., Rohit Sharma"
                    aria-invalid={Boolean(errors.fullName)}
                    className="h-11 w-full border border-[var(--surface-700)] bg-[var(--surface-950)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:border-[var(--accent)] focus:outline-none"
                    {...register('fullName')}
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1 text-xs text-[var(--error)]">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quick-phone"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)] mb-1.5"
                  >
                    10-Digit Mobile (WhatsApp)
                  </label>
                  <input
                    id="quick-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="98334 87070"
                    aria-invalid={Boolean(errors.phone)}
                    className="h-11 w-full border border-[var(--surface-700)] bg-[var(--surface-950)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:border-[var(--accent)] focus:outline-none font-mono tabular-nums"
                    {...register('phone')}
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1 text-xs text-[var(--error)]">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quick-branch"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)] mb-1.5"
                  >
                    Preferred Branch
                  </label>
                  <select
                    id="quick-branch"
                    className="h-11 w-full border border-[var(--surface-700)] bg-[var(--surface-950)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                    {...register('branch')}
                  >
                    {BRANCH_OPTIONS.map((branch) => (
                      <option key={branch} value={branch}>
                        {branch}
                      </option>
                    ))}
                  </select>
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)] cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    className="mt-0.5 h-4 w-4 accent-[var(--accent)]"
                    {...register('consent')}
                  />
                  <span>
                    I agree to be contacted by Vicky&apos;s Gym via phone/WhatsApp regarding my free
                    trial.
                  </span>
                </label>
                {errors.consent && (
                  <p role="alert" className="text-xs text-[var(--error)]">
                    {errors.consent.message}
                  </p>
                )}

                {serverError && (
                  <p
                    role="alert"
                    className="border border-[var(--error)]/40 bg-[var(--error)]/10 px-3 py-2 text-xs text-[var(--error)]"
                  >
                    {serverError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex h-12 w-full items-center justify-center gap-2 bg-[var(--accent)] font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] disabled:opacity-60 transition-colors"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Confirming Slot...</span>
                    </>
                  ) : (
                    <span>Reserve Free Trial</span>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
