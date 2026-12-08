# HAJAAR Phase 02 — Engineering Report

**Status:** Core spatial implementation delivered; acceptance is **not fully signed off** because authenticated visual assets and desktop/tablet/mobile browser interaction testing were unavailable. Phase 03 has not been started.

## A. Implementation summary

The storefront now uses the three spatial environments on direct routes (`/showroom`, `/lookbook`, `/rail`) with a common shell and shared Zustand context for selected product, variant, collection, currency, wishlist, environment, and bag count. Navigation writes product/collection/variant context to URLs where appropriate so direct route loads and refreshes can restore a garment.

- **Global shell:** responsive editorial header, announcement, currency selector, wishlist count, bag trigger, active environment states, and explicit Phase 03 Classic Grid integration label.
- **Showroom:** sandstone/terracotta stage, pointer parallax via GSAP quickTo, category and gender controls, dynamic adjacent-card carousel, arrow-key and touch navigation, model/garment placeholder transition, 1×/1.4×/2× loupe and provenance panel, selected-size dock, sold/archive message and empty category state.
- **Lookbook:** data-driven four-look carousel, blurred adjacent looks, progress and keyboard/touch controls, terracotta custom desktop cursor, selected sizes, dynamic available-piece total, showroom deep link, URL-encoded WhatsApp stylist link, and one coordinated multi-item bag-drop request.
- **Rail:** data-driven collection selector and pagination, horizontal pointer/touch drag, separate hanger/garment DOM layers, restrained sway and recoil, GSAP Flip opening/closing shared-element clones with cleanup, detail/provenance/size/quantity, wishlist, showroom bridge and add-to-bag.
- **Bag animation:** one root-level controller/provider is shared across environments. It reserves one animation synchronously, then the Zustand cart is updated once; visual interruption does not reverse the cart commit. A multi-piece look is added in one request with staggered visual garment entry. Reduced-motion uses a short opacity response.
- **Currency truthfulness:** no trusted exchange-rate source or table exists. NGN remains fully formatted; USD/GBP/EUR show a clear unavailable-price state rather than an invented conversion. Announcement shipping threshold remains transparently shown in NGN for non-NGN preferences.

## B. Files created

- `src/components/layout/AnnouncementBar.tsx` — currency-aware threshold message with NGN fallback.
- `src/components/layout/SiteHeader.tsx` — navigation, utility controls and shared shell.
- `src/components/motion/BagDropProvider.tsx` — single global, synchronous-lock animation controller and tote overlay.
- `src/components/motion/bagDropTypes.ts` — reusable request/controller contracts.
- `src/components/motion/bagDropAnimations.ts` — layered tote/garment choreography and reduced-motion path.
- `src/components/product/GarmentVisual.tsx` — one catalog-driven stylized garment visual used across environments.
- `src/components/showroom/AtelierStage.tsx` — stage and cleaned-up GSAP pointer parallax.
- `src/components/showroom/ShowroomFilters.tsx` — accessible category and gender filters.
- `src/components/showroom/TextileMacroViewer.tsx` — macro fallback viewer and structured provenance.
- `src/components/lookbook/LookbookCursor.tsx` — desktop quickTo cursor with touch/reduced-motion fallback.
- `src/components/rail/HangerAnimation.tsx` — reusable hanger sway/recoil.
- `src/components/rail/RailGarmentItem.tsx` — independent hanger and garment rail item.
- `src/components/rail/RailPagination.tsx` — accessible dynamic pagination.
- `src/components/spatial/SpatialStorefront.tsx` — shared environment orchestration and product continuity.
- `src/data/looks.ts` — four editorial look records referencing product slugs, not copied product data.
- `src/lib/gsap.ts` — central GSAP/Flip/ScrollTrigger registration.
- `src/lib/spatial/productSelection.ts` — data filtering, product resolution and purchasable-look validation.
- `src/lib/spatial/productSelection.test.ts` — selection/availability tests.
- `src/hooks/useReducedMotion.ts` — reduced-motion preference hook.
- `src/app/showroom/page.tsx`, `src/app/lookbook/page.tsx`, `src/app/rail/page.tsx` — direct-access route entries.

## C. Files modified

- `src/app/page.tsx` — root storefront now uses shared spatial orchestrator.
- `src/app/layout.tsx` — global bag provider and local `next/font` font files.
- `src/app/globals.css` — HAJAAR tokens, Tailwind v4 source-limited import, spatial/mobile styling, reduced motion and tote layering.
- `src/stores/shop.ts` — shared spatial/product/variant/collection/cart-open fields and bounded multi-quantity add action; preserved one existing store.
- `src/data/products.ts` — `One size` parsing and explicit inventory-state mapping.
- `src/lib/currency.ts` and `src/lib/currency.test.ts` — removed unsupported illustrative FX values; added honest unavailable foreign-price state.
- `postcss.config.mjs` — Tailwind v4 PostCSS plugin with explicit CSS `@source` paths.
- `package.json` / lockfile — local font assets and lint/type/test/build tooling already used by this project.

## D. Functional verification

Executed successfully:

- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm run test` — passed: 2 test files, 7 tests.
- `npm run build` — passed on Next.js 16.5.1/Turbopack; generated `/`, `/showroom`, `/lookbook`, `/rail`, `/bespoke` and API routes.
- HTTP smoke checks: `/showroom`, `/lookbook`, `/rail`, a men’s showroom product deep link, and a lookbook product/size deep link each returned HTTP 200.
- API smoke checks: catalog returned HTTP 200; valid mock add-item returned HTTP 201 with server-side catalog price.
- Live dev preview is running as **HAJAAR Spatial Storefront**.

Not performed:

- Playwright/browser automation (Playwright is not installed in this workspace).
- Visual viewport inspection at 1440px, 768px, 390px; keyboard-only end-to-end inspection; animation capture; console/hydration diagnostics from an actual browser. HTTP checks are not substitutes for those tests.

## E. Engineering verification

- Strict TypeScript and ESLint pass.
- GSAP Flip, ScrollTrigger and quickTo are centrally registered; `useGSAP` scopes stage/cursor animations and explicit event cleanup is present.
- Tailwind v4 initially auto-scanned too broadly in this workspace; production builds stalled. Explicit `source(none)` and narrow source paths fixed the build. Both webpack diagnostic build and the required default `npm run build` subsequently passed.
- API/commerce provider security was not changed beyond Phase 02. Existing mock commerce remains non-production.

## F. Known limitations / remaining acceptance items

1. Official Hajaar product photos now populate showroom, lookbook and rail from the public catalog. No separate licensed editorial/model campaign pack or dedicated textile-macro assets were supplied; the close-up view therefore uses official product photography and is labelled as such. This is not a virtual fitting system.
2. Product actions now hand off to official Hajaar product pages, where size, availability and checkout are authoritative; the previous local bag animation is not presented as a purchase.
3. No approved FX source/table is configured; foreign-currency product offers are intentionally marked unavailable until trusted prices exist.
4. The public product feed had no off-the-rack men's products when checked. The men's view links to Hajaar's official bespoke service; it does not invent men's SKUs or prices.
5. Browser-level interaction/performance/accessibility and responsive verification remain outstanding; there is no Playwright dependency or E2E suite yet.
6. The current Rail uses native horizontal scroll plus pointer drag, not a measured physical simulation. Rail Flip is implemented as a controlled cloned shared-element transition and should receive visual QA on real product assets.
7. Waitlist persistence remains a future integration. Sold-out products link to the official listing for current information; no non-functional local waitlist is claimed. Classic Grid is staged for Phase 03.
8. Hajaar is the system of record for cart and checkout. The app links to Hajaar's official cart and does not synchronize or represent its former local mock cart as a live cart.

## G. Phase 03 readiness

- **Cart:** product actions open official Hajaar product pages; the Shop link opens Hajaar's cart. No cart API/session synchronization is configured, so all authoritative order and payment work remains on Hajaar.
- **Search:** header trigger is wired to the existing basic catalog overlay; a production search provider/index remains future work.
- **Waitlist:** archive interactions have a clear staged message; connect to the existing `/api/waitlist` contract in Phase 03, after provider persistence is decided.
- **Payment:** no new checkout/payment changes. Existing `/api/checkout/init` refuses payment until verified provider setup.
- **Foreign pricing:** plug trusted rate/pricing-table service into `formatPrice` before enabling USD, GBP or EUR offers.

## Live catalog and branding follow-up (2026-12-08)

Product information now comes from Hajaar's public WooCommerce Store API (`https://hajaar.com/wp-json/wc/store/v1/products`). The server endpoint revalidates every five minutes and falls back to a captured official catalog if the source is temporarily unavailable. During verification it returned 48 products, including official image URLs, NGN prices, product links, descriptions, size terms and stock state. Product photography points to Hajaar's own media library.

Primary product actions and Shop open Hajaar's official product/cart pages. Variant state, inventory, order totals and payment remain authoritative there; this application does not claim that its old mock cart is connected. The public feed exposed no off-the-rack men's items, so the men's environment routes to Hajaar's bespoke service. “HAJAAR LAGOS” branding was changed to “HAJAAR”.

Follow-up verification: `npm run typecheck`, `npm run lint`, `npm run test` (7 passing), `npm run build`, catalog API smoke check (48 products, source `hajaar.com`) and showroom HTTP check (200). Browser visual/interaction acceptance is still unverified. The app requires network access to load the official remote product photos.
