import React from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
import { TrustStrip } from '@/components/sections/TrustStrip';
import { ValueGrid } from '@/components/sections/ValueGrid';
import { GoalPlanner } from '@/components/sections/GoalPlanner';
import { EquipmentShowcase } from '@/components/sections/EquipmentShowcase';
import { PricingPreview } from '@/components/sections/PricingPreview';
import { TransformationShowcase } from '@/components/sections/TransformationShowcase';
import { BranchLocatorTeaser } from '@/components/sections/BranchLocatorTeaser';
import { TestimonialCarousel } from '@/components/sections/TestimonialCarousel';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { TrialExperience } from '@/components/sections/TrialExperience';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { HOMEPAGE_FAQS } from '@/lib/config/site';
import { buildFaqJsonLd, buildOrganizationJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "Vicky's Gym & Fitness Centre — Dahisar East & Malad East, Mumbai",
  description:
    'Dahisar’s most trusted gym since 2019. Air-conditioned floors, certified trainers, functional turf lane, steam recovery & honest plans from ₹3,000/month. Book your free trial.',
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
      <TransformationShowcase compact />
      <BranchLocatorTeaser />
      <TestimonialCarousel />
      <FaqAccordion items={HOMEPAGE_FAQS} showSeeAllLink />
      <TrialExperience />
      <FinalCtaBand />
    </>
  );
}
