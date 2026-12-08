# HAJAAR Spatial Commerce

Current implementation: Phase 01 foundation and Phase 02 spatial showroom/lookbook/rail experiences. Product names, NGN prices, stock flags and official photography are sourced from Hajaar’s public WooCommerce Store API (five-minute refresh with a local catalog fallback). Shopping links hand customers to the official Hajaar product/cart pages for authoritative size, stock and checkout. This project does not operate an independent production cart or payment flow. See `phase-02-report.md` for scope and verification.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Optional public flag: `NEXT_PUBLIC_USE_MOCK_DATA=true` (default behavior is mock data). No external credentials are needed to explore the UI.

## Implemented now
- Next.js App Router + React + TypeScript; warm ivory/indigo/terracotta design system and responsive navigation.
- Showroom with category and gender filters, garment rail browsing, size selection, 3-detent loupe controls, purchase dock.
- Lookbook chapter switcher, piece-level bridge to showroom, contextual cross-sell, complete-look adding.
- Rail inspection panel, provenance, wishlist, add-to-bag; persisted browser cart and currency preference.
- Cart drawer, quantities/removal, shipping-threshold progress, search, mobile navigation, bespoke four-stage UI.
- Seeded products and central media adapter; product artwork is a CSS editorial illustration, explicitly not authentic campaign photography.
- Zod-validated mock catalog, add-item, bespoke, waitlist, shipping endpoints. Checkout returns 503 until secure provider/cart session setup. Webhook placeholders reject events.

## Production blockers / environment
- Configure real WooCommerce/WPGraphQL, Cloudinary, Paystack, Stripe, DHL, WhatsApp, exchange-rate source, secure cookie/cart session, webhook secrets and persistent bespoke/waitlist storage.
- Current cart is browser-persisted UI state, not server authoritative. Do not accept real payment/order from it.
- Display-only FX rates are illustrative; never use for payment.
- Two men's seed products, production prices, fiber compositions, stock and product media are explicitly unverified sample records. Replace through the catalog adapter.
- Installable manifest exists, but service worker/offline caching and icon assets are still pending.
- Blueprint-01 through Blueprint-06 were not supplied. Supplied UX PDF specifies a 55/45 editorial split; adopted over the prompt's later 60/40 prose pending blueprint reconciliation.

## Engineering checks
`npm run typecheck`, `npm run lint`, `npm run test`, `npm run build`.

## Planned modules / architecture
- `src/app`: App Router and BFF.
- `src/components`: experience/shell components (current visual work is consolidated at app entry, to be decomposed as work proceeds).
- `src/features`: commerce/catalog/currency adapters.
- `src/lib`: currency, media and validation utilities.
- `src/stores`: interaction state only; server cart remains required for production.
- `src/data`, `src/types`: seed and strict domain model.
