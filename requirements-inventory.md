# HAJAAR — Phase 01 Requirements Inventory & Engineering Log

## Repository and source inspection (2026-12-08)
- Starting repository: empty except `/uploads` containing the three supplied PDFs; no existing app/configuration to preserve.
- Inspected all supplied PDFs (8-page PRD, 7-page TRD/API, 7-page UI/UX). Blueprint-01 through Blueprint-06 were not supplied. Screenshots embedded in PDFs are visual references, not reusable source assets.
- No real HAJAAR campaign or product photography was supplied; all initial visuals are explicitly editorial placeholders, replaceable via `mediaAdapter`.

## Confirmed requirements
- Next.js 16 App Router, React 19, strict TypeScript, Tailwind v4 intention, GSAP spatial interactions, Zustand, Zod; headless WooCommerce/WPGraphQL source of truth.
- One connected storefront: Saharan Atelier/showroom, editorial Lookbook, tactile Rail, bespoke consultation, persistent navigation/cart/currency.
- Exact palette: #B85333, #D8B28A, #1B365D, #1E1E1E, #F7F3EB. 64px desktop hero reference; mobile first, warm editorial serif + sans.
- Local NGN/Paystack; international USD/GBP/EUR/Stripe; DHL estimates; secure server-side payment initiation and verified, idempotent webhooks.
- Mock mode without credentials; no mock confirmation represented as paid. WCAG 2.1 AA, reduced motion, responsive PWA, privacy/security controls.
- Shipping threshold ₦250,000. Catalog SKUs/prices per user spec, structured textile provenance and availability. Exact visual/type/routing details in PDFs govern where the user prompt is less specific.

## Modules and API surface
- Shell/navigation/search/currency/wishlist/bag; showroom, loupe, lookbook/bundles, rail, product, cart/checkout/shipping; bespoke and concierge; waitlist; catalog/media; PWA/accessibility/SEO.
- GET `/api/catalog`, GET `/api/cart`; POST `/api/cart/items`, `/api/checkout/init`, `/api/shipping/rates`, `/api/concierge/bespoke`, `/api/waitlist`; PATCH/DELETE `/api/cart/items/[key]`; POST Paystack and Stripe webhooks.
- All contracts require Zod validation, consistent errors, server-only secrets, cookie session protection, request limiting, CSRF as applicable, replay/idempotency protection, sanitized operational logging.

## External dependencies / unresolved decisions
- Production credentials and endpoints absent: WooCommerce Store API/WPGraphQL, Cloudinary, Paystack, Stripe, DHL, WhatsApp Business; live exchange rates and inventory data also pending.
- No blueprint-01…06 files supplied. PRD shows a 55/45 lookbook layout, while user prompt says 60/40. Governed by the supplied UI/UX spec (55/45) pending clarification/assets; the prose-specific prompt states all six blueprint references are missing.
- Seed product naming conflict: user specifies ASA-OBI Set at ₦320,000 while PRD example uses Asa-Obi Set ₦320,000; canonicalized to user's exact product list. Two men's kaftans need names/prices/inventory, so clearly labeled sample records are not represented as verified merchandise.
- Checkout requirements for taxes/returns, international FX price tables, stock reservation and order fulfillment are not defined in supplied documents; production policy confirmation required.

## Proposed ownership structure
`src/app` routes + BFF; `src/components` experience and shell; `src/features` commerce/catalog/currency; `src/lib` adapters/validation/security; `src/stores` client-persisted interaction state only; `src/data` typed seed; `src/types` domain types; `public` manifest/offline/media placeholders. Server remains authoritative for inventory, cart/payment totals and checkout.

## Acceptance criteria
- Phase 01: app starts, exact tokens/domain catalog/currency/media adapter/stores exist, catalog validates, typecheck and production build pass.
- Full platform: connected discovery paths; synchronized active product and bag; valid sizes/inventory; no fake production payment; validated APIs and verified webhooks; responsive keyboard/touch operation, reduced motion; mock mode works offline from providers; tests and production build are actually run.

## Implementation log
- 2026-12-08: Inspected empty repository and three PDFs. Blueprints absent. Began Next.js foundation; no production keys/assets available.
- 2026-12-08: Phase 02 implementation added shared shell, routes, synchronized spatial product/variant context, GSAP showroom/parallax and lookbook cursor, GSAP Flip rail transitions, shared tote controller, responsive foundations, and tests. `npm run typecheck`, `npm run lint`, `npm run test` (7 tests) and `npm run build` passed. HTTP smoke routes returned 200; catalog and mock cart-item endpoints returned 200/201. No Playwright/browser viewport verification or HAJAAR media supplied. Full phase report: `phase-02-report.md`.
