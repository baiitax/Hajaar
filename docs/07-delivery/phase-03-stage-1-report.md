# HAJAAR Phase 3 — Stage 1 Service Boundaries & Mock Adapters

**Branch:** `phase-3/commerce-engine`
**Branch base:** `3f1fa71789d05c43e992f7b9ee875797e876d0f7` (audit report committed on `main` per user choice; this advances the original `4765d08` base by one documentation commit).
**Scope authorization:** User approved the proposed architecture and authorized mock-only Stage 1.
**Status:** Stage 1 service contracts and deterministic mocks implemented; no provider integration or route wiring.

## What changed

Added `src/lib/services/` with:

- `contracts.ts` — typed boundaries for catalog, cart, shipping, pricing, order, payment, webhook verification, waitlist and bespoke services.
- `environment.ts` — server-side mode parsing. It ignores the `NEXT_PUBLIC_USE_MOCK_DATA` flag; production without an explicit supported mode is `unconfigured`.
- `index.ts` — service factory that exposes only mock mode; live/unconfigured modes fail closed with a safe service-unavailable domain error.
- `errors.ts` — safe domain errors and a consistent API error-body mapper that does not expose stack/provider details.
- `validation.ts` — strict Zod shapes for catalog query, checkout intent (no client amount), cart mutations, shipping destination, waitlist and bespoke inputs.
- `mock/index.ts` — deterministic catalog, isolated instance-scoped in-memory cart simulation, mock shipping estimates, no-charge payment initialization result, NGN-only pricing, explicit non-created order result, rejecting webhook verifier, and non-durable waitlist/bespoke simulations.
- `services.test.ts` — unit coverage for service mode, catalog filtering/sorting/pagination, cart session isolation and server-derived prices, invalid/unavailable variants and quantity bounds, shipping threshold, payment non-charge/provider rules, no-FX behavior, non-created orders, rejected webhooks, non-durable submissions, schemas and safe errors.

## Safety boundaries

- No production environment credentials were added/read, no database project was selected, and no database schema/data was inspected or changed.
- No routes were switched to these adapters. Existing API behavior remains as recorded in the baseline audit; the new services are a Stage 1 foundation, not a live cart/checkout.
- The mock cart uses an instance-local `Map` only for isolated mock/unit simulation. It is explicitly not durable, not serverless-safe, and is not selected for live operation.
- Mock payment produces no authorization URL and always reports `charged:false` / `not_started`; no provider request is made.
- Mock order returns `not_created`, webhook verification always fails closed, and waitlist/bespoke responses say `simulated` and `durable:false`.
- NGN pricing is identity-only. Foreign currency conversion fails closed until an approved FX source is implemented.
- Shipping numbers remain mock estimates and are not connected to checkout or order creation.
- The Supabase connector revealed existing projects but no project could be identified as the approved HAJAAR database. Database availability/ownership remains unresolved.

## Verification performed

| Command | Result |
|---|---|
| `npm run lint` | PASS |
| `npm run typecheck` | PASS |
| `npm run test` | PASS — 3 files, 18 tests (11 new service tests + 7 existing tests) |
| `npm run build` | PASS — Next.js 16.5.1/Turbopack; existing routes generated |
| `git diff --check` | PASS |

No API write requests, browser tests, payment calls, shipping-provider requests, Supabase database operations, or production actions were performed.

## Not in Stage 1 / not accepted

- No catalog/cart/shipping/checkout/waitlist/bespoke API route integration with the new services.
- No WordPress GraphQL or WooCommerce Cart-Token adapter.
- No durable session, order, waitlist, bespoke, FX or webhook-idempotency persistence.
- No DHL/dispatch, Paystack, Stripe or Flutterwave network adapter; all production live mode currently fails closed.
- No cart UI synchronization, checkout route, payment success lifecycle, webhook handler, Classic Grid, search improvements or browser E2E work.

## Next gate

Before Stage 2, identify and explicitly authorize the HAJAAR Supabase/Postgres project (or approve an alternative durable store), confirm deployment environment/session-cookie constraints, and approve a schema/migration plan. No migrations or external writes are authorized by this Stage 1 report.