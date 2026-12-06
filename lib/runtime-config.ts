function envFlag(value: string | undefined): boolean {
  return value === 'true' || value === '1';
}

/**
 * Public content remains in review mode unless the owner explicitly approves it.
 * The server-only LEAD_DELIVERY_WEBHOOK_URL is deliberately not exposed here.
 */
export const VERIFIED_PUBLIC_CONTENT = envFlag(
  process.env.NEXT_PUBLIC_VERIFIED_PUBLIC_CONTENT
);

export const PUBLIC_SITE_ENABLED = envFlag(process.env.NEXT_PUBLIC_PUBLIC_SITE_ENABLED);

export const LEAD_DELIVERY_CONFIGURED = Boolean(
  process.env.LEAD_DELIVERY_WEBHOOK_URL
);
