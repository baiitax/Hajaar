# Showroom customizer prototype

## Scope
This is a prototype using the existing catalog and its real product photos, not a live-rendered virtual fitting room. Fabric, cut, length, accent and styling selections are **discussion ideas**, not verified purchasable variations. They do not alter the garment photo or price and the demo bag contains the standard catalog item only. The stylist link requests that HAJAAR confirm availability and pricing. A shareable link restores the approved brief options and product slug; arbitrary brief query values are ignored.

The gallery and 1× / 1.4× / 2× / 4× zoom magnify existing product photographs. They do not provide genuine 360° views or macro weave imagery. Atmosphere settings are visual overlays on the supplied concept background. No motion, fitting accuracy, product provenance or custom pricing is simulated.

## Implementation
- `src/components/showroom/ConfiguratorPanel.tsx` — responsive design-brief panel, share link and WhatsApp handoff.
- `src/lib/showroom/brief.ts` — bounded share-link serialization; `brief.test.ts` validates round-trip and rejects unknown values.
- `src/components/spatial/SpatialStorefront.tsx` and `src/app/globals.css` — 4-stop digital photo zoom, fixed image viewport, stage-local controls and responsive layout. The existing cart, gallery, lighting and tote animation remain shared with the rest of the application.

## Verification and limitations
- Typecheck, lint, production build and unit tests passed (23 tests).
- Exploratory Chromium tests at 390 and 768 widths confirmed brief selection, WhatsApp link content, share-link restoration, 4× image transform and no document-level horizontal overflow. At 1440, a targeted repeat confirmed brief selection, share URL generation, 4× image transform and no document-level overflow after adjusting a zoom-control overlap. Full desktop share-link restoration remains unverified. Screenshots in `docs/07-delivery/screenshots/` are exploratory, not formal visual acceptance.
- A production-ready 360°/walk experience, true textile macro, actual custom rendering, verified pricing and standard or bespoke checkout require approved assets and commerce data; iOS Safari and Android Chrome were not tested. Server-side WooCommerce cart integration remains unavailable. No production payment or order operation was performed.
