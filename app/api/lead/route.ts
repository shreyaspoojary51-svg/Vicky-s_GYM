import { randomUUID } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { deliverLead, type DeliverableLead } from '@/lib/lead-delivery';
import {
  buildWhatsAppUrl,
  createDuplicateGuard,
  createRateLimiter,
  freeTrialSchema,
} from '@/lib/validations';
import { SITE_CONFIG } from '@/lib/config/site';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const rateLimiter = createRateLimiter(5, 60_000);
const duplicateGuard = createDuplicateGuard(24 * 60 * 60 * 1000);

function clientKey(request: NextRequest): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  );
}

function deliveryFailureMessage(reason?: string): string {
  if (reason === 'not_configured') {
    return 'Online requests are not connected yet. Please call or WhatsApp the gym directly.';
  }
  return 'We could not deliver your request. Please try again or contact the gym by phone or WhatsApp.';
}

export async function POST(request: NextRequest) {
  const ip = clientKey(request);
  const rateLimit = rateLimiter.check(ip);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { success: false, message: 'Too many requests. Please wait one minute and try again.' },
      {
        status: 429,
        headers: { 'Retry-After': rateLimit.retryAfterSec.toString() },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: 'Please submit a valid form.' },
      { status: 400 }
    );
  }

  const parsed = freeTrialSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        message: 'Please check the highlighted fields and try again.',
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const duplicateScope = `${data.branch}:${data.formType}`;
  if (duplicateGuard.isDuplicate(data.phone, duplicateScope)) {
    return NextResponse.json(
      {
        success: false,
        duplicate: true,
        message: 'We already received this request in the last 24 hours. Call or WhatsApp for an update.',
        whatsappUrl: buildWhatsAppUrl(
          SITE_CONFIG.whatsappNumber,
          `Hi Vicky's Gym, I am following up on my request for ${data.branch}.`
        ),
      },
      { status: 409 }
    );
  }

  const lead: DeliverableLead = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    fullName: data.fullName,
    phone: data.phone,
    email: data.email ?? '',
    branch: data.branch,
    preferredTime: data.preferredTime,
    goal: data.goal,
    heardFrom: data.heardFrom || 'Other',
    formType: data.formType,
    ...(data.message ? { message: data.message } : {}),
    consent: data.consent,
  };

  const delivery = await deliverLead(lead);
  if (!delivery.delivered) {
    return NextResponse.json(
      {
        success: false,
        deliveryConfigured: delivery.reason !== 'not_configured',
        message: deliveryFailureMessage(delivery.reason),
        whatsappUrl: buildWhatsAppUrl(
          SITE_CONFIG.whatsappNumber,
          `Hi Vicky's Gym, I would like to request a ${lead.formType === 'contact' ? 'callback' : 'trial'} at ${lead.branch}. My name is ${lead.fullName}.`
        ),
      },
      { status: 503 }
    );
  }

  duplicateGuard.record(data.phone, duplicateScope);

  return NextResponse.json(
    {
      success: true,
      id: lead.id,
      fullName: lead.fullName,
      branch: lead.branch,
      preferredTime: lead.preferredTime,
      duplicate: false,
      message: 'Request delivered. The gym team will confirm availability before your visit.',
      whatsappUrl: buildWhatsAppUrl(
        SITE_CONFIG.whatsappNumber,
        `Hi Vicky's Gym, I submitted request ${lead.id} for ${lead.branch}. Please confirm availability.`
      ),
    },
    { status: 201 }
  );
}
