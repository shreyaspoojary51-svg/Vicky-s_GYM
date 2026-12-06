# Production Readiness Gate

This repository is a client demo, not a substantiated public launch. The interface is production-shaped; the content and lead operations still need owner-supplied evidence and infrastructure.

## Launch decision

**Do not point paid traffic or the public domain at this build until every P0 gate below is closed.** The website can collect a valid lead, but local or temporary JSON storage is not durable on a multi-instance or serverless deployment. Several photos, trainer profiles, transformation stories and review-style statements are explicitly demo material rather than publishable proof.

## P0 gates

| Area | Current state | Required launch evidence or action | Owner |
|---|---|---|---|
| Lead delivery | API validates, rate-limits and writes locally or to temporary storage | Connect one durable destination, submit five test leads, confirm delivery and export | Developer + gym owner |
| Branch facts | Three detailed branch routes plus two network-area options | Owner signs off address, landmark, phone, hours, facilities and map pin for every selectable branch | Gym owner |
| Pricing | Fee cards are populated from the client brief | Owner signs off current GST treatment, joining fees, freezes, refunds and optional coaching charges | Gym owner |
| Photography | Editorial demo assets are in the repository | Replace with owned branch photography or retain only assets with written commercial rights | Gym owner |
| Trainers | Demo profiles and credential labels exist | Supply names, headshots, branch allocation and certificate copies; remove anything not evidenced | Gym owner |
| Reviews | Demo review and transformation areas are labelled | Replace with source URLs or written member consent; never publish sample identities as genuine proof | Gym owner |
| Privacy | Consent UI and policy routes exist | Confirm retention period, data processor, deletion contact and production analytics IDs | Gym owner + counsel |
| Domain | Canonical URL is `https://www.vickysgym.in` | Verify DNS, TLS, redirect policy and ownership before indexing | Developer + gym owner |

## Evidence standard

Use one of these labels for every factual claim during handoff:

- **Verified:** supported by an owner-signed record, invoice, certificate, public registry or source URL.
- **Owner-attested:** confirmed in writing by the proprietor but not independently checked.
- **Demo:** fictional or illustrative content that must not appear as real customer proof.
- **Derived:** calculated from verified prices or operating data, with the formula retained.

Claims such as “best”, “most trusted”, exact ratings, member counts, trainer certification, years of experience and outcome guarantees require evidence. If evidence is not available, remove the claim rather than soften it with vague wording.

## Lead-delivery acceptance test

1. Configure the durable lead destination in the production environment.
2. Submit one full trial form for each detailed branch.
3. Submit one quick-modal lead and one contact enquiry.
4. Confirm every record contains timestamp, name, normalized phone, branch, source form and consent state.
5. Confirm the front desk receives an alert without relying on server logs.
6. Export the five records and delete the test data.
7. Test duplicate handling and the rate-limit response from a non-production number.
8. Document the fallback process if the destination is unavailable.

## Content handoff pack

The gym owner should supply one folder per branch containing:

- 12 to 20 current landscape photos, including entrance, full floor, cardio, strength, changing area and any recovery facility.
- One 10 to 20 second silent hero clip in 16:9, 1080p, compressed for web.
- Exact address, map pin, public phone, WhatsApp number and operating hours.
- Equipment and facility list with exceptions noted by branch.
- Trainer headshots, role, specialties and credential evidence.
- Review source URLs or signed consent for attributed testimonials.
- Pricing sheet with effective date and all mandatory charges.

Do not add a heavy WebGL or Three.js layer merely to make the site feel expensive. For a local gym, real floor media, rapid mobile loading and a clear branch-to-trial path create more commercial value than a decorative 3D scene.

## Release checks

Run before every production deployment:

```bash
bun install --frozen-lockfile
bun run lint
bun run typecheck
bun run test
bun run build
```

Then check the deployed site on a low-end Android device and an iPhone-width viewport:

- Hero content and primary CTA visible without layout shift.
- Navigation, branch selector, modal and forms usable by keyboard.
- Reduced-motion mode pauses video and removes non-essential movement.
- Phone, WhatsApp and directions links open the correct destination.
- Form errors are announced and focus is visible.
- No demo review, trainer or transformation is presented as verified fact.
- Consent choice is respected before optional analytics events are sent.
- A real lead reaches the front desk and survives a redeploy.

## Go-live approval

Go live only when the proprietor and developer both sign off the branch facts, price sheet, proof assets, lead-delivery test and privacy configuration. Archive the signed source pack with the release commit so future edits can be checked against evidence.
