import { createHmac } from 'node:crypto';

export interface DeliverableLead {
  id: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email: string;
  branch: string;
  preferredTime: string;
  goal: string;
  heardFrom: string;
  formType: string;
  message?: string;
  consent: boolean;
}

export interface DeliveryResult {
  delivered: boolean;
  status?: number;
  reason?: 'not_configured' | 'timeout' | 'rejected' | 'network_error';
}

const DELIVERY_TIMEOUT_MS = 8_000;

export function buildWebhookSignature(secret: string, timestamp: string, body: string): string {
  return createHmac('sha256', secret).update(`${timestamp}.${body}`).digest('hex');
}

export async function deliverLead(
  lead: DeliverableLead,
  fetcher: typeof fetch = fetch
): Promise<DeliveryResult> {
  const endpoint = process.env.LEAD_DELIVERY_WEBHOOK_URL;
  const secret = process.env.LEAD_DELIVERY_WEBHOOK_SECRET;

  if (!endpoint) return { delivered: false, reason: 'not_configured' };

  const body = JSON.stringify(lead);
  const timestamp = Math.floor(Date.now() / 1000).toString();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), DELIVERY_TIMEOUT_MS);

  try {
    const response = await fetcher(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotency-Key': lead.id,
        'X-Vickys-Gym-Timestamp': timestamp,
        ...(secret
          ? { 'X-Vickys-Gym-Signature': buildWebhookSignature(secret, timestamp, body) }
          : {}),
      },
      body,
      cache: 'no-store',
      signal: controller.signal,
    });

    if (!response.ok) {
      console.error('Lead delivery rejected', { leadId: lead.id, status: response.status });
      return { delivered: false, status: response.status, reason: 'rejected' };
    }

    console.info('Lead delivered', { leadId: lead.id, status: response.status });
    return { delivered: true, status: response.status };
  } catch (error) {
    const timedOut = error instanceof Error && error.name === 'AbortError';
    console.error('Lead delivery failed', {
      leadId: lead.id,
      reason: timedOut ? 'timeout' : 'network_error',
    });
    return { delivered: false, reason: timedOut ? 'timeout' : 'network_error' };
  } finally {
    clearTimeout(timeout);
  }
}
