# Production Readiness Gate

This repository is a polished client demo, not a substantiated public launch. It now fails closed for lead delivery and remains non-indexable by default.

## Launch decision

**Do not merge to the public production branch or point paid traffic at this build yet.** Merge only after the P0 evidence below exists and a deployed-domain verification passes.

## Controls now implemented

| Control | Current behaviour |
|---|---|
| Lead delivery | Success is returned only after `LEAD_DELIVERY_WEBHOOK_URL` responds with 2xx. Local and temporary file persistence has been removed. |
| Delivery integrity | Each delivery has a UUID idempotency key, eight-second timeout and optional HMAC-SHA256 signature. Logs contain lead ID and status, not contact details. |
| Consent | Every lead form starts unchecked and requires an affirmative action. |
| Search exposure | `NEXT_PUBLIC_PUBLIC_SITE_ENABLED=false` blocks robots, returns an empty sitemap and adds noindex headers and metadata. |
| Claim gating | `NEXT_PUBLIC_VERIFIED_PUBLIC_CONTENT=false` keeps proof-oriented routes out of the sitemap and labels demo material. |
| Structured data | Unsupported review scores and review counts are removed. |
| Security | CSP, MIME sniffing protection, frame protection, referrer policy and permissions policy are set. HSTS is added only when the approved public-site flag is enabled in production. |
| Dependency surface | Unused AI and Firebase dependencies are removed. |
| Secret scanning | CI runs Gitleaks against repository history. |

## P0 gates before launch

| Area | Required evidence or action | Owner | Pass condition |
|---|---|---|---|
| Durable lead destination | Deploy CRM, database, email or sheet webhook and configure the URL | Developer + gym owner | Five unique test leads arrive once each with correct fields |
| Webhook security | Configure a strong signing secret and verify timestamp plus HMAC at destination | Developer | Invalid signatures are rejected; replayed idempotency keys are ignored |
| Branch facts | Approve address, map pin, phone, hours, facilities, photos and accessibility details per branch | Gym owner | Signed source sheet and matching public pages |
| Pricing | Approve fees, GST, joining fee, freezes, refunds, coaching charges and offer end dates | Gym owner | Signed pricing sheet and page comparison |
| Training team | Approve names, photographs, employment status, branch, role, experience and credentials | Gym owner | Source evidence stored; page copy matches it |
| Reviews | Supply public source URLs and permission for quoted text | Gym owner | Every quote has a traceable source; no aggregate score is hand-entered |
| Transformations | Obtain explicit member permission and approve exact claims and dates | Gym owner | Consent record plus approved assets and captions |
| Privacy operations | Set retention period, responsible contact, access/deletion workflow and processors | Gym owner + developer | One test data request completed end to end |
| Public indexing | Set both public flags only after all evidence gates pass | Developer | Robots, sitemap, metadata and response headers verified on production domain |
| Browser QA | Test current Chrome, Safari, Firefox, Android and iPhone | Developer | No P0/P1 defects; forms deliver on real devices |
| Performance | Test the deployed domain, not localhost | Developer | Mobile LCP ≤2.5s, CLS ≤0.1 and INP ≤200ms at p75 where field data exists |
| Security | Validate CSP on the deployed stack and scan dependencies and Git history | Developer | No critical/high unresolved finding; required third-party origins documented |

## Environment contract

```bash
NEXT_PUBLIC_PUBLIC_SITE_ENABLED=false
NEXT_PUBLIC_VERIFIED_PUBLIC_CONTENT=false
LEAD_DELIVERY_WEBHOOK_URL=
LEAD_DELIVERY_WEBHOOK_SECRET=
```

Production may set the two public flags to `true` only after the owner approves all public claims. The lead webhook is mandatory before forms can display success.

## Verification commands

```bash
bun install
bun run lint
bun run typecheck
bun run test
bun run build
```

CI also runs Gitleaks. After deployment, inspect response headers, `/robots.txt`, `/sitemap.xml`, form delivery, webhook replay handling and analytics consent in a real browser.

## Rollback

If lead delivery, privacy handling or claim evidence fails after launch:

1. Set `NEXT_PUBLIC_PUBLIC_SITE_ENABLED=false` and redeploy.
2. Remove paid campaign links.
3. Keep phone and WhatsApp direct-contact routes available.
4. Export and reconcile accepted webhook IDs.
5. Restore public indexing only after the failed control is retested.
