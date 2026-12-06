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

export const metadata = buildPageMetadata({
  title: "Vicky's Gym & Fitness Centre — Dahisar East & Malad East, Mumbai",
  description:
    'Compare Vicky’s Gym branches, facilities and published membership plans from ₹3,000/month. Choose a goal, inspect the floor and request a free trial before joining.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <StructuredData data={[buildOrganizationJsonLd(), buildFaqJsonLd(HOMEPAGE_FAQS)]} />
      <HeroSection />
      <TrustStrip />
      <ValueGrid />
      <GoalPlanner />
      <EquipmentShowcase />
      <PricingPreview />
      <DecisionChecklist />
      <BranchLocatorTeaser />
      <FaqAccordion items={HOMEPAGE_FAQS} showSeeAllLink />
      <TrialExperience />
      <FinalCtaBand />
    </>
  );
}
