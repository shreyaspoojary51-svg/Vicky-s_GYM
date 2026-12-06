import React from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
import { TrustStrip } from '@/components/sections/TrustStrip';
import { ValueGrid } from '@/components/sections/ValueGrid';
import { GoalPlanner } from '@/components/sections/GoalPlanner';
import { EquipmentShowcase } from '@/components/sections/EquipmentShowcase';
import { PricingPreview } from '@/components/sections/PricingPreview';
import { DecisionChecklist } from '@/components/sections/DecisionChecklist';
import { BranchLocatorTeaser } from '@/components/sections/BranchLocatorTeaser';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { TrialExperience } from '@/components/sections/TrialExperience';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { HOMEPAGE_FAQS } from '@/lib/config/site';
import { buildFaqJsonLd, buildOrganizationJsonLd, buildPageMetadata } from '@/lib/seo';
import { VERIFIED_PUBLIC_CONTENT } from '@/lib/runtime-config';

export const metadata = buildPageMetadata({
  title: "Vicky's Gym & Fitness Centre — Website Demo",
  description: 'Preview branch comparison, membership information and a trial-request journey for Vicky’s Gym in Mumbai. Business facts require final owner approval.',
  path: '/',
});

export default function HomePage() {
  const structuredData = [buildOrganizationJsonLd()];
  if (VERIFIED_PUBLIC_CONTENT) structuredData.push(buildFaqJsonLd(HOMEPAGE_FAQS));
  return (
    <>
      <StructuredData data={structuredData} />
      {!VERIFIED_PUBLIC_CONTENT && <div role="note" className="fixed left-1/2 top-20 z-40 -translate-x-1/2 border border-amber-400/40 bg-[#171309]/95 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-amber-100 shadow-xl backdrop-blur">Client demo · facts and media pending owner approval</div>}
      <HeroSection />
      <TrustStrip />
      <ValueGrid />
      <GoalPlanner />
      <EquipmentShowcase />
      <PricingPreview />
      <DecisionChecklist />
      <BranchLocatorTeaser />
      <TrialExperience />
      <FaqAccordion items={HOMEPAGE_FAQS} />
      <FinalCtaBand />
    </>
  );
}
