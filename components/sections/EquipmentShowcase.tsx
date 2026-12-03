'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { EQUIPMENT_GALLERY, type GalleryItem } from '@/lib/config/site';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

interface EquipmentShowcaseProps {
  items?: GalleryItem[];
  showHeader?: boolean;
  showSeeAllLink?: boolean;
}

export function EquipmentShowcase({
  items = EQUIPMENT_GALLERY,
  showHeader = true,
  showSeeAllLink = true,
}: EquipmentShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
  }, [items.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section
      aria-labelledby={showHeader ? 'equipment-heading' : undefined}
      className="bg-[var(--surface-900)] py-20 lg:py-28 border-t border-[var(--surface-700)]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                INSIDE THE FLOOR
              </p>
              <h2
                id="equipment-heading"
                className="mt-3 font-display text-3xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl"
              >
                Real iron, functional turf, and steam recovery
              </h2>
            </div>
            {showSeeAllLink && (
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline whitespace-nowrap"
              >
                <span>Explore Full Gallery</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </Reveal>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                trackEvent('gallery_open', { image_id: item.id });
              }}
              aria-label={`Open full view: ${item.title}`}
              className={cn(
                'group relative overflow-hidden rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-950)] text-left focus-visible:ring-2 focus-visible:ring-[var(--accent)]',
                idx === 0 && 'sm:col-span-2 lg:col-span-2 aspect-[16/10]',
                idx !== 0 && 'aspect-[4/3]'
              )}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes={idx === 0 ? '(max-width: 1024px) 100vw, 66vw' : '(max-width: 640px) 100vw, 33vw'}
                referrerPolicy="no-referrer"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/92 via-[#0A0A0B]/25 to-transparent"
              />
              <div className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white opacity-90 group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-fg)] transition-colors">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent)]">
                  {item.category} · {item.branch}
                </div>
                <h3 className="mt-1 font-display text-lg font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Photo lightbox: ${activeItem.title}`}
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              className="relative z-10 w-full max-w-4xl overflow-hidden rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-900)] shadow-2xl"
            >
              <div className="relative aspect-[16/10] w-full bg-black">
                <Image
                  src={activeItem.image}
                  alt={activeItem.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent)]">
                    {activeItem.category} · {activeItem.branch} ({activeIndex + 1}/{items.length})
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-[var(--text-primary)]">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">{activeItem.caption}</p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--surface-700)] text-[var(--text-primary)] hover:border-[var(--accent)]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--surface-700)] text-[var(--text-primary)] hover:border-[var(--accent)]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={closeLightbox}
                    aria-label="Close photo lightbox"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-fg)]"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
