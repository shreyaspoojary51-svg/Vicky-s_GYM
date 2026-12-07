function envFlag(value: string | undefined): boolean {
  return value === 'true' || value === '1';
}

export function isPublicLaunchEnabled(
  publicSiteFlag: string | undefined,
  verifiedContentFlag: string | undefined
): boolean {
  return envFlag(publicSiteFlag) && envFlag(verifiedContentFlag);
}

/**
 * Public launch is atomic: indexing, owner-dependent content and public structured
 * data stay disabled unless both launch flags are deliberately enabled.
 * The server-only LEAD_DELIVERY_WEBHOOK_URL is deliberately not exposed here.
 */
export const VERIFIED_PUBLIC_CONTENT = envFlag(
  process.env.NEXT_PUBLIC_VERIFIED_PUBLIC_CONTENT
);

export const PUBLIC_SITE_REQUESTED = envFlag(
  process.env.NEXT_PUBLIC_PUBLIC_SITE_ENABLED
);

export const PUBLIC_LAUNCH_ENABLED = isPublicLaunchEnabled(
  process.env.NEXT_PUBLIC_PUBLIC_SITE_ENABLED,
  process.env.NEXT_PUBLIC_VERIFIED_PUBLIC_CONTENT
);

// Backwards-compatible name used by existing metadata and route helpers.
export const PUBLIC_SITE_ENABLED = PUBLIC_LAUNCH_ENABLED;

export const LEAD_DELIVERY_CONFIGURED = Boolean(
  process.env.LEAD_DELIVERY_WEBHOOK_URL
);
