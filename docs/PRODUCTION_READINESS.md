# Production Readiness Gate

This repository is a polished client demo, not a substantiated public launch. Lead delivery fails closed and the site remains non-indexable by default.

## Launch decision

**Do not merge to a public production branch or point paid traffic at this build yet.** Merge only after every P0 gate below passes on the real deployment domain.

## Controls implemented

| Control | Current behaviour |
|---|---|
| Atomic launch gate | Public indexing, sitemap output, HSTS and JSON-LD require both `NEXT_PUBLIC_PUBLIC_SITE_ENABLED=true` and `NEXT_PUBLIC_VERIFIED_PUBLIC_CONTENT=true`. One flag cannot expose an unverified site. |
| Lead delivery | Success is returned only after `LEAD_DELIVERY_WEBHOOK_URL` responds with 2xx. Local and temporary file persistence is not treated as delivery. |
| Delivery integrity | Each delivery has a UUID idempotency key, an eight-second timeout and optional HMAC-SHA256 signature. Logs contain lead ID and status, not contact details. |
| Consent | Every lead form starts unchecked and requires an affirmative action. |
| Search exposure | Safe-demo builds block robots, return an empty sitemap, add noindex metadata and send an `X-Robots-Tag` header. |
| Structured data | Safe-demo builds emit no JSON-LD. Public JSON-LD is enabled only by the atomic launch gate. |
| Claim tests | CI scans public source for prohibited review, certification, compliance and obsolete-capability claims. |
| Security headers | CSP, MIME sniffing protection, frame protection, referrer policy and permissions policy are set. HSTS is added only by the atomic launch gate in production. |
| Dependency reproducibility | CI installs the committed Bun lockfile with Bun 1.4.5 and `--frozen-lockfile`. |
| Secret scanning | CI scans full Git history with the pinned Gitleaks action. |

## P0 evidence required before launch

1. **Owner-approved claim register**
   - Confirm every branch name, address, phone number, map destination and opening hour.
   - Confirm every displayed price, tax treatment, inclusion, day-pass condition, cancellation term and trial promise.
   - Confirm facility and equipment availability branch by branch.
   - Confirm the proprietor and trademark details against source documents.
   - Remove or rewrite anything the owner cannot prove.

2. **Approved media and people**
   - Replace demonstration or stock media with current branch photographs.
   - Record source, branch, capture date and approval status for every image and video.
   - Publish trainer names, images, credentials and experience only with written approval.
   - Publish member stories, reviews or transformation material only with source links and documented consent.

3. **Durable lead operations**
   - Connect the webhook to a durable CRM, database, email service or controlled sheet workflow.
   - Require HMAC signature verification at the receiver.
   - Store and reject duplicate `Idempotency-Key` values.
   - Confirm ownership, access control, backup, retention and deletion procedures.
   - Add shared rate limiting before paid traffic. The current in-process limiter resets across instances.

4. **Legal and privacy operations**
   - Approve the privacy notice, terms, disclaimer and contact details with the client.
   - Define enquiry retention, deletion, correction and access-request procedures.
   - Verify consent records and analytics behaviour in production.

## Deployed-domain test plan

Run these checks against the final HTTPS domain, not a preview URL:

1. Submit valid, invalid, duplicate, rejected and timed-out enquiries.
2. Verify the webhook signature, idempotency key and receiver acknowledgement.
3. Verify that no contact information appears in application or platform logs.
4. Test keyboard-only use, focus order, error summaries and modal focus return.
5. Test VoiceOver on Safari and TalkBack on Chrome.
6. Test current iPhone and Android breakpoints on a constrained mobile connection.
7. Run Lighthouse for performance, accessibility, best practices and SEO.
8. Confirm CSP has no unexpected violations; add only the exact analytics or media origins required.
9. Confirm HSTS, `X-Robots-Tag`, robots.txt, sitemap.xml, canonical URLs and JSON-LD.
10. Confirm every telephone, WhatsApp, map and email action reaches the approved destination.
11. Check video and image loading, layout shift and reduced-motion behaviour.
12. Capture screenshots for the client’s final visual and content approval.

## Launch sequence

1. Complete and sign the claim register.
2. Replace or approve every owner-dependent asset and statement.
3. Connect and test durable lead delivery with shared abuse controls.
4. Complete privacy and legal operating procedures.
5. Deploy with both public launch flags still false and run the full test plan.
6. Set both flags true only after written approval.
7. Re-run robots, sitemap, headers, JSON-LD, forms and analytics checks.
8. Record the deployment URL, commit SHA, approver and launch date.

## Current merge recommendation

The branch may be reviewed as a safe demo after CI passes. It is **not approved for public launch** until all P0 evidence and deployed-domain checks are complete.
