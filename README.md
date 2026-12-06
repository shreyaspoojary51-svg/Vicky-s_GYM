# Vicky's Gym Website Demo

A premium, mobile-first Next.js website demo for Vicky's Gym & Fitness Centre. The build focuses on local decision support, accessible conversion flows and honest launch controls rather than unverified social proof.

## Stack

- Next.js App Router, React and TypeScript
- Motion for restrained interface animation
- React Hook Form and Zod for form handling
- Bun for install, tests and CI
- CSS design tokens, responsive layouts and reduced-motion support

## Current status

This is **not yet approved for public production traffic**. Business facts, branch media, trainer profiles, reviews, transformations, pricing inclusions and privacy operations require owner approval. The application is non-indexable by default.

## Local setup

```bash
cp .env.example .env.local
bun install
bun run dev
```

## Verification

```bash
bun run lint
bun run typecheck
bun run test
bun run build
```

## Required production configuration

- `NEXT_PUBLIC_PUBLIC_SITE_ENABLED=true` only on the approved production domain
- `NEXT_PUBLIC_VERIFIED_PUBLIC_CONTENT=true` only after claim and media approval
- `LEAD_DELIVERY_WEBHOOK_URL` to a durable CRM, database, email or sheet endpoint
- `LEAD_DELIVERY_WEBHOOK_SECRET` for HMAC-SHA256 request verification
- Optional analytics IDs; analytics remains disabled until visitor consent

Lead forms fail closed when no durable destination accepts the request. They never treat local or temporary filesystem writes as successful delivery.

See [`docs/PRODUCTION_READINESS.md`](docs/PRODUCTION_READINESS.md) for the launch gate and test plan.
