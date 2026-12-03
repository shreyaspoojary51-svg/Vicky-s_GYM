'use client';

import React, { useState } from 'react';
import { EQUIPMENT_GALLERY, type GalleryItem } from '@/lib/config/site';
import { EquipmentShowcase } from '@/components/sections/EquipmentShowcase';
import { cn } from '@/lib/utils';

type GalleryCategory = 'All' | GalleryItem['category'];

const CATEGORIES: GalleryCategory[] = ['All', 'Floor', 'Strength', 'Turf', 'Cardio', 'Recovery'];

export function GalleryFilterGrid() {
  const [category, setCategory] = useState<GalleryCategory>('All');

  const items =
    category === 'All'
      ? EQUIPMENT_GALLERY
      : EQUIPMENT_GALLERY.filter((item) => item.category === category);

  return (
    <div>
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pb-4">
        <div
          role="tablist"
          aria-label="Filter gym photos by zone"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={cn(
                  'h-10 rounded-full px-4 text-xs sm:text-sm font-semibold transition-colors',
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                    : 'border border-[var(--surface-700)] bg-[var(--surface-900)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <EquipmentShowcase items={items} showHeader={false} showSeeAllLink={false} />
    </div>
  );
}
