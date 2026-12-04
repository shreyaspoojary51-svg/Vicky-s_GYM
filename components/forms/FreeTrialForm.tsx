'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowUpRight, CheckCircle2, Loader2, MessageCircle, Phone, RotateCcw } from 'lucide-react';
import {
  BRANCH_OPTIONS,
  GOAL_OPTIONS,
  SOURCE_OPTIONS,
  TIME_OPTIONS,
  freeTrialSchema,
  type FreeTrialInput,
} from '@/lib/validations';
import { SITE_CONFIG } from '@/lib/config/site';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

interface SubmissionResult {
  id: string;
  fullName: string;
  branch: string;
  preferredTime: string;
  whatsappUrl: string;
  duplicate: boolean;
  message: string;
}

interface FreeTrialFormProps {
  defaultBranch?: (typeof BRANCH_OPTIONS)[number];
}

export function FreeTrialForm({
  defaultBranch = 'Kokanipada (Dahisar East)',
}: FreeTrialFormProps) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmissionResult | null>(null);
  const [started, setStarted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FreeTrialInput>({
    resolver: zodResolver(freeTrialSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      branch: defaultBranch,
      preferredTime: 'Morning (6:00 AM – 11:00 AM)',
      goal: 'Fat Loss',
      heardFrom: '',
      consent: false,
      website: '',
      formType: 'full',
    },
  });

  const handleFirstInteraction = () => {
    if (!started) {
      setStarted(true);
      trackEvent('book_trial_start', { form: 'full_page' });
    }
  };

  const onSubmit = async (data: FreeTrialInput) => {
    setServerError(null);
    trackEvent('book_trial_submit', { branch: data.branch, goal: data.goal });

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, formType: 'full' }),
      });

      const json = await response.json();

      if (!response.ok || !json.ok) {
        setServerError(json.error || 'Please verify your details and try again.');
        trackEvent('form_error', { form: 'full_page' });
        return;
      }

      trackEvent('generate_lead', {
        branch: data.branch,
        duplicate: Boolean(json.duplicate),
      });

      setSubmitted({
        id: json.id,
        fullName: data.fullName,
        branch: data.branch,
        preferredTime: data.preferredTime,
        whatsappUrl: json.whatsappUrl,
        duplicate: Boolean(json.duplicate),
        message: json.message,
      });
    } catch {
      setServerError(
        `Network error while booking. Please call ${SITE_CONFIG.primaryPhoneDisplay} directly.`
      );
      trackEvent('form_error', { form: 'full_page', reason: 'network' });
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[var(--accent)] bg-[#131311] p-7 sm:p-9 space-y-6"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[var(--success)]" aria-hidden="true" />
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
              {submitted.duplicate ? 'EXISTING BOOKING FOUND' : `BOOKING REF · ${submitted.id}`}
            </div>
            <h2 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-[0.01em] text-[var(--text-primary)]">
              {submitted.duplicate
                ? `We already have your slot, ${submitted.fullName}.`
                : `You’re booked, ${submitted.fullName}.`}
            </h2>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{submitted.message}</p>

        <div className="border-y border-white/10 py-4 text-xs space-y-2">
          <div className="flex justify-between gap-2">
            <span className="font-mono uppercase tracking-[0.12em] text-[var(--text-secondary)]">
              Branch
            </span>
            <span className="font-semibold text-[var(--text-primary)]">{submitted.branch}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="font-mono uppercase tracking-[0.12em] text-[var(--text-secondary)]">
              Window
            </span>
            <span className="font-mono text-[var(--text-primary)]">{submitted.preferredTime}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="font-mono uppercase tracking-[0.12em] text-[var(--text-secondary)]">
              Pack
            </span>
            <span className="text-[var(--text-primary)]">Indoor shoes, towel &amp; water bottle</span>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={submitted.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: 'trial_success' })}
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 bg-[#25D366] px-6 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#052410] hover:brightness-105 transition-all"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Open WhatsApp Now</span>
          </a>
          <a
            href={SITE_CONFIG.primaryPhoneHref}
            className="inline-flex h-12 items-center justify-center gap-2 border border-white/20 px-6 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)] hover:border-[var(--accent)] tabular-nums"
          >
            <Phone className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>Call Desk</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmitted(null);
            reset({
              fullName: '',
              phone: '',
              email: '',
              branch: defaultBranch,
              preferredTime: 'Morning (6:00 AM – 11:00 AM)',
              goal: 'Fat Loss',
              heardFrom: '',
              consent: false,
              website: '',
              formType: 'full',
            });
          }}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Book another slot</span>
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      onFocus={handleFirstInteraction}
      noValidate
      className="border border-white/15 bg-[#131311] p-6 sm:p-8 space-y-5"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="trial-website">Leave this blank</label>
        <input id="trial-website" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div>
        <label
          htmlFor="trial-fullName"
          className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)] mb-2"
        >
          Full Name <span className="text-[var(--accent)]">*</span>
        </label>
        <input
          id="trial-fullName"
          type="text"
          autoComplete="name"
          placeholder="e.g., Rohan Patil"
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? 'trial-fullName-err' : undefined}
          className={cn(
            'h-12 w-full border bg-[#0B0B0A] px-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:border-[var(--accent)] focus:outline-none transition-colors',
            errors.fullName ? 'border-[var(--error)]' : 'border-white/15'
          )}
          {...register('fullName')}
        />
        {errors.fullName && (
          <p id="trial-fullName-err" role="alert" className="mt-1.5 text-xs text-[var(--error)]">
            {errors.fullName.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="trial-phone"
            className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)] mb-2"
          >
            Mobile Number (WhatsApp) <span className="text-[var(--accent)]">*</span>
          </label>
          <input
            id="trial-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="98334 87070"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'trial-phone-err' : 'trial-phone-hint'}
            className={cn(
              'h-12 w-full border bg-[#0B0B0A] px-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:border-[var(--accent)] focus:outline-none font-mono tabular-nums transition-colors',
              errors.phone ? 'border-[var(--error)]' : 'border-white/15'
            )}
            {...register('phone')}
          />
          {errors.phone ? (
            <p id="trial-phone-err" role="alert" className="mt-1.5 text-xs text-[var(--error)]">
              {errors.phone.message}
            </p>
          ) : (
            <p id="trial-phone-hint" className="mt-1 text-[11px] text-[var(--text-secondary)]">
              10-digit Indian mobile number (+91 optional).
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="trial-email"
            className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)] mb-2"
          >
            Email <span className="opacity-60">(Optional)</span>
          </label>
          <input
            id="trial-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'trial-email-err' : undefined}
            className={cn(
              'h-12 w-full border bg-[#0B0B0A] px-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:border-[var(--accent)] focus:outline-none transition-colors',
              errors.email ? 'border-[var(--error)]' : 'border-white/15'
            )}
            {...register('email')}
          />
          {errors.email && (
            <p id="trial-email-err" role="alert" className="mt-1.5 text-xs text-[var(--error)]">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="trial-branch"
          className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)] mb-2"
        >
          Preferred Branch <span className="text-[var(--accent)]">*</span>
        </label>
        <select
          id="trial-branch"
          aria-invalid={Boolean(errors.branch)}
          className="h-12 w-full border border-white/15 bg-[#0B0B0A] px-4 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
          {...register('branch')}
        >
          {BRANCH_OPTIONS.map((branch) => (
            <option key={branch} value={branch}>
              {branch}
            </option>
          ))}
        </select>
        {errors.branch && (
          <p role="alert" className="mt-1.5 text-xs text-[var(--error)]">
            {errors.branch.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="trial-time"
            className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)] mb-2"
          >
            Preferred Time <span className="text-[var(--accent)]">*</span>
          </label>
          <select
            id="trial-time"
            className="h-12 w-full border border-white/15 bg-[#0B0B0A] px-4 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
            {...register('preferredTime')}
          >
            {TIME_OPTIONS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="trial-goal"
            className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)] mb-2"
          >
            Primary Goal <span className="text-[var(--accent)]">*</span>
          </label>
          <select
            id="trial-goal"
            className="h-12 w-full border border-white/15 bg-[#0B0B0A] px-4 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
            {...register('goal')}
          >
            {GOAL_OPTIONS.map((goal) => (
              <option key={goal} value={goal}>
                {goal}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="trial-source"
          className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)] mb-2"
        >
          How did you hear about us? <span className="opacity-60">(Optional)</span>
        </label>
        <select
          id="trial-source"
          className="h-12 w-full border border-white/15 bg-[#0B0B0A] px-4 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
          {...register('heardFrom')}
        >
          <option value="">Select an option</option>
          {SOURCE_OPTIONS.map((src) => (
            <option key={src} value={src}>
              {src}
            </option>
          ))}
        </select>
      </div>

      <div className="pt-1">
        <label className="flex items-start gap-3 text-xs leading-relaxed text-[var(--text-secondary)] cursor-pointer">
          <input
            type="checkbox"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'trial-consent-err' : undefined}
            className="mt-0.5 h-4 w-4 accent-[var(--accent)] shrink-0"
            {...register('consent')}
          />
          <span>
            I agree to be contacted by Vicky&apos;s Gym &amp; Fitness Centre via phone/WhatsApp
            about my free trial and acknowledge the{' '}
            <Link href="/privacy" className="text-[var(--accent)] underline underline-offset-2">
              Privacy Policy
            </Link>
            . We never sell or share your number.
          </span>
        </label>
        {errors.consent && (
          <p id="trial-consent-err" role="alert" className="mt-1.5 text-xs text-[var(--error)]">
            {errors.consent.message}
          </p>
        )}
      </div>

      {serverError && (
        <div
          role="alert"
          className="border border-[var(--error)]/50 bg-[var(--error)]/10 px-4 py-3 text-xs text-[var(--error)]"
        >
          {serverError}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex h-13 w-full items-center justify-center gap-2 bg-[var(--accent)] font-mono text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] disabled:opacity-60 transition-colors"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Reserving Your Slot...</span>
          </>
        ) : (
          <>
            <span>Reserve Free Trial Slot</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
