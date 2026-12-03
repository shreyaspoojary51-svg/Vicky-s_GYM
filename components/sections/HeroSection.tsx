'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Pause, Phone, Play, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { SITE_CONFIG } from '@/lib/config/site';
import { trackEvent } from '@/lib/analytics';
import { ARCHITECTURAL_EASE } from '@/components/motion/MotionPrimitives';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(true);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (prefersReduced) {
      video.pause();
    } else {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [prefersReduced]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Hero"
      className="relative isolate flex min-h-[82vh] lg:min-h-[88vh] items-end overflow-hidden bg-[var(--surface-950)]"
    >
      {/* Full-bleed Architectural Video + Poster Backdrop with subtle parallax */}
      <motion.div
        style={prefersReduced ? undefined : { y: mediaY }}
        className="absolute inset-0 -z-10 scale-[1.03]"
      >
        <Image
          src={SITE_CONFIG.hero.posterSrc}
          alt="Air-conditioned training floor at Vicky's Gym Dahisar East"
          fill
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center"
        />
        {!prefersReduced && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={SITE_CONFIG.hero.posterSrc}
            aria-label="Walkthrough preview of Vicky's Gym training floor"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-90"
          >
            <source src={SITE_CONFIG.hero.videoSrc} type="video/mp4" />
          </video>
        )}

        {/* Cinematic directional scrim for crisp WCAG AA+ readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/70 to-[#0A0A0B]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B]/92 via-[#0A0A0B]/55 to-transparent"
        />
      </motion.div>

      <div className="mx-auto w-full max-w-[1280px] px-4 pt-24 pb-14 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
        <div className="max-w-3xl">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
            className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]"
          >
            <span>{SITE_CONFIG.hero.eyebrow}</span>
            <span aria-hidden="true" className="text-[var(--text-secondary)]">
              ·
            </span>
            <span className="text-[var(--text-secondary)] font-mono">
              DAHISAR EAST, WEST &amp; MALAD EAST
            </span>
          </motion.div>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: ARCHITECTURAL_EASE }}
            className="font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl lg:text-[4rem]"
          >
            {SITE_CONFIG.hero.headline}
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: ARCHITECTURAL_EASE }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-primary)]/85 sm:text-lg"
          >
            {SITE_CONFIG.hero.subhead}
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: ARCHITECTURAL_EASE }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link
              href="/free-trial"
              onClick={() => trackEvent('cta_click', { location: 'hero_primary' })}
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-7 text-sm font-bold text-[var(--accent-fg)] shadow-[0_0_32px_var(--accent-glow)] hover:bg-[var(--accent-hover)] transition-all hover:-translate-y-0.5"
            >
              <span>{SITE_CONFIG.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={SITE_CONFIG.primaryPhoneHref}
              onClick={() => trackEvent('call_click', { location: 'hero_secondary' })}
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-[var(--text-primary)]/25 bg-[var(--surface-950)]/65 backdrop-blur-sm px-7 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors font-mono tabular-nums"
            >
              <Phone className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span>{SITE_CONFIG.hero.secondaryCta}</span>
            </a>
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.34 }}
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs text-[var(--text-secondary)]"
          >
            <span className="inline-flex items-center gap-1.5 text-[var(--text-primary)]/90 font-medium">
              <ShieldCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span>Registered Trademark (App ID 4116149)</span>
            </span>
            <span aria-hidden="true" className="hidden sm:inline opacity-40">
              ·
            </span>
            <span className="font-mono tabular-nums">Mon–Sat 6:00 AM – 11:00 PM</span>
            <span aria-hidden="true" className="hidden sm:inline opacity-40">
              ·
            </span>
            <span>₹49 Day Pass via FlexIndia</span>
          </motion.div>
        </div>

        {/* Accessible video play/pause control */}
        {!prefersReduced && (
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? 'Pause background gym walkthrough video' : 'Play background gym walkthrough video'}
            className="absolute right-4 bottom-5 sm:right-8 sm:top-8 sm:bottom-auto inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-[#0A0A0B]/75 px-3.5 text-xs font-medium text-[var(--text-primary)] backdrop-blur-md hover:border-[var(--accent)] transition-colors"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span className="hidden sm:inline">Pause Tour</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span className="hidden sm:inline">Play Tour</span>
              </>
            )}
          </button>
        )}
      </div>
    </section>
  );
}
