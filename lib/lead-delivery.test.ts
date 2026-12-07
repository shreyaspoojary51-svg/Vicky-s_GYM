import test from 'node:test';
import assert from 'node:assert/strict';
import { buildWebhookSignature, deliverLead, type DeliverableLead } from './lead-delivery.ts';

const lead: DeliverableLead = {
  id: 'lead-123',
  createdAt: '2026-12-07T00:00:00.000Z',
  fullName: 'Rohan Patil',
  phone: '9833487070',
  email: '',
  branch: 'Kokanipada (Dahisar East)',
  preferredTime: 'Morning (6:00 AM – 11:00 AM)',
  goal: 'General Fitness',
  heardFrom: 'Other',
  formType: 'trial',
  consent: true,
};

test('deliverLead fails closed when no durable destination is configured', async () => {
  const previous = process.env.LEAD_DELIVERY_WEBHOOK_URL;
  delete process.env.LEAD_DELIVERY_WEBHOOK_URL;
  const result = await deliverLead(lead);
  assert.deepEqual(result, { delivered: false, reason: 'not_configured' });
  if (previous) process.env.LEAD_DELIVERY_WEBHOOK_URL = previous;
});

test('deliverLead sends an idempotency key and signed request', async () => {
  process.env.LEAD_DELIVERY_WEBHOOK_URL = 'https://example.com/leads';
  process.env.LEAD_DELIVERY_WEBHOOK_SECRET = 'test-secret';
  let captured: RequestInit | undefined;
  const fakeFetch = (async (_input: string | URL | Request, init?: RequestInit) => {
    captured = init;
    return new Response(null, { status: 202 });
  }) as typeof fetch;

  const result = await deliverLead(lead, fakeFetch);
  assert.equal(result.delivered, true);
  const headers = captured?.headers as Record<string, string>;
  assert.equal(headers['Idempotency-Key'], lead.id);
  assert.match(headers['X-Vickys-Gym-Signature'], /^[a-f0-9]{64}$/);
  assert.equal(captured?.body, JSON.stringify(lead));

  delete process.env.LEAD_DELIVERY_WEBHOOK_URL;
  delete process.env.LEAD_DELIVERY_WEBHOOK_SECRET;
});

test('webhook signatures are deterministic', () => {
  assert.equal(
    buildWebhookSignature('secret', '123', '{"ok":true}'),
    buildWebhookSignature('secret', '123', '{"ok":true}')
  );
});
