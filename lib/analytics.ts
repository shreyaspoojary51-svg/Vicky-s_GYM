'use client';

export type AnalyticsEventName =
  | 'cta_click'
  | 'whatsapp_click'
  | 'call_click'
  | 'directions_click'
  | 'pricing_view'
  | 'book_trial_start'
  | 'book_trial_submit'
  | 'generate_lead'
  | 'form_error'
  | 'gallery_open'
  | 'goal_plan_select'
  | 'goal_plan_cta';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

const CONSENT_KEY = 'vickys-gym-analytics-consent-v1';

/**
 * Consent-aware GA4 / GTM dispatcher. Optional analytics are disabled until a visitor opts in.
 */
export function trackEvent(
  event: AnalyticsEventName,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;
  try {
    if (window.localStorage.getItem(CONSENT_KEY) !== 'accepted') return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...params });
    if (typeof window.gtag === 'function') {
      window.gtag('event', event, params);
    }
  } catch {
    // Analytics must never interrupt user interactions.
  }
}
