'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Pause, Phone, Play } from 'lucide-react';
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
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const headlineY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.15]);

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
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#0B0B0A] pt-16"
    >
      {/* Full-Bleed Architectural Video + Poster Cinema Layer */}
      <motion.div
        style={prefersReduced ? undefined : { scale: mediaScale, y: mediaY }}
        className="absolute inset-0 -z-20"
      >
        <Image
          src={SITE_CONFIG.hero.posterSrc}
          alt="Air-conditioned main strength training floor at Vicky's Gym Dahisar East"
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
            aria-label="Walkthrough film of Vicky's Gym training floor"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-88 scale-[1.09]"
          >
            <source src={SITE_CONFIG.hero.videoSrc} type="video/mp4" />
          </video>
        )}
      </motion.div>

      {/* Directional Contrast Scrim + Tactile Film Grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#0B0B0A]/75 via-[#0B0B0A]/38 to-[#0B0B0A]/94"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 film-grain opacity-70"
      />

      {/* ERA Residence-Inspired Architectural Perimeter Hairline Frame (Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-20 bottom-6 hidden lg:block border border-white/[0.11]"
      />

      {/* Top Metadata Strip inside Frame */}
      <div className="relative mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 pt-6 sm:px-8 lg:px-12 lg:pt-10">
        <div className="flex items-center gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[var(--text-primary)]/80">
          <span className="text-[var(--accent)]">FREE TRIAL THIS WEEK</span>
          <span aria-hidden="true" className="opacity-35">
            /
          </span>
          <span className="hidden sm:inline">KOKANIPADA · C.S. ROAD · MALAD EAST</span>
        </div>

        {!prefersReduced && (
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? 'Pause background gym walkthrough video' : 'Play background gym walkthrough video'}
            className="inline-flex h-9 items-center gap-2 border border-white/20 bg-[#0B0B0A]/60 px-3.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-primary)] backdrop-blur-sm hover:border-[var(--accent)] transition-colors"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                <span>Pause Film</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                <span>Play Film</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Center Monumental Typography with ERA Flanked Coordinates */}
      <motion.div
        style={prefersReduced ? undefined : { y: headlineY, opacity: headlineOpacity }}
        className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-4 py-12 text-center sm:px-8 lg:px-12"
      >
        <div className="flex w-full items-center justify-center lg:justify-between gap-8">
          <span className="hidden lg:block font-mono text-[11px] uppercase tracking-[0.26em] text-white/65">
            19.25° N · DAHISAR
          </span>

          <div className="max-w-5xl">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: ARCHITECTURAL_EASE }}
              className="mb-4 font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]"
            >
              VICKY&apos;S GYM &amp; FITNESS CENTRE · TM REG. 4116149
            </motion.p>

            <h1 className="font-display font-extrabold uppercase leading-[0.88] tracking-[-0.025em] text-[var(--text-primary)] text-[clamp(3.3rem,10vw,8.4rem)]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={prefersReduced ? false : { y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.72, delay: 0.06, ease: ARCHITECTURAL_EASE }}
                  className="block"
                >
                  BUILT FOR
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={prefersReduced ? false : { y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.78, delay: 0.16, ease: ARCHITECTURAL_EASE }}
                  className="block"
                >
                  REAL{' '}
                  <span className="font-editorial italic font-normal lowercase tracking-[-0.01em] text-[var(--accent)]">
                    Iron.
                  </span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: ARCHITECTURAL_EASE }}
              className="mx-auto mt-6 max-w-xl text-sm sm:text-base text-[var(--text-primary)]/85 leading-relaxed"
            >
              Northern Mumbai&apos;s serious neighbourhood training house since 2019. Full-floor AC,
              heavy free weights, outdoor conditioning turf, detox steam, and certified coaches from{' '}
              <span className="font-mono text-[var(--text-primary)] font-semibold">₹3,000/mo</span>.
            </motion.p>
          </div>

          <span className="hidden lg:block font-mono text-[11px] uppercase tracking-[0.26em] text-white/65">
            72.86° E · MUMBAI
          </span>
        </div>
      </motion.div>

      {/* Bottom Architectural Dock */}
      <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-8 sm:px-8 lg:px-12 lg:pb-12">
        <div className="flex flex-col gap-5 border-t border-white/15 pt-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
            <span className="text-[var(--text-primary)]">MON–SAT 06:00–23:00</span>
            <span aria-hidden="true" className="opacity-35">
              ·
            </span>
            <span>4 MUMBAI BRANCHES</span>
            <span aria-hidden="true" className="opacity-35">
              ·
            </span>
            <span>₹49 DAY PASS VIA FLEXINDIA</span>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/free-trial"
              onClick={() => trackEvent('cta_click', { location: 'hero_primary' })}
              className="group inline-flex h-12 items-center justify-center gap-2.5 bg-[var(--accent)] px-7 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors"
            >
              <span>Book Your Free Trial</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>

            <a
              href={SITE_CONFIG.primaryPhoneHref}
              onClick={() => trackEvent('call_click', { location: 'hero_secondary' })}
              className="inline-flex h-12 items-center justify-center gap-2 border border-white/25 bg-[#0B0B0A]/65 backdrop-blur-sm px-6 font-mono text-xs font-semibold tracking-[0.1em] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>{SITE_CONFIG.primaryPhoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
