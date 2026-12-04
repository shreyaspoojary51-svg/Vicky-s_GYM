import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[78vh] items-center justify-center bg-[var(--surface-950)] px-4 pt-28 pb-20">
      <div className="max-w-lg text-center space-y-6 border border-[var(--surface-700)] bg-[var(--surface-900)] p-10">
        <div className="font-display text-7xl font-extrabold text-[var(--accent)] leading-none tabular-nums">
          404
        </div>
        <h1 className="font-display text-4xl font-extrabold uppercase text-[var(--text-primary)] sm:text-5xl leading-none">
          This page <span className="font-editorial italic font-normal normal-case">missed leg day.</span>
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          The route you followed doesn&apos;t exist — or has moved. Head back to the flagship home
          page or reserve your free trial directly.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center pt-2">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center gap-2 border border-[var(--surface-700)] px-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/free-trial"
            className="inline-flex h-12 items-center justify-center gap-2 bg-[var(--accent)] px-6 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors"
          >
            <span>Book Free Trial</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
