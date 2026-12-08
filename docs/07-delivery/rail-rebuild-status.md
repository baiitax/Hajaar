# The Rail — implementation and limits

The requested blueprint images were not supplied; the user chose to proceed from the written specification and existing tokens. A visual match to the blueprints is therefore not verified.

## Implemented
- Native horizontal virtual track with a nine-item moving DOM window, a fixed-width scroll spacer, keyboard arrows, navigation buttons, mouse dragging, native touch scrolling and fine-pointer vertical wheel support. Hanger tilt responds to scroll deltas and settles without an idle animation loop; reduced motion disables the tilt.
- Matted official studio photographs, a wood-and-brass rail treatment, responsive collection/category/gender/in-stock controls, and a count. Product availability and sizes use the existing catalog data, not a verified per-variation stock feed.
- Existing GSAP Flip inspection and shared server-confirmed mock bag are retained; inspection now has size selection, wishlist, a standard demo-bag action, product photo inspection, showroom link and prefilled stylist link. The tote starts only after the server confirms the add. `sku` or `product` deep links resolve existing slug, SKU, or normalized product name; category and gender query filters are supported.
- Preload/decode attempts cover up to three neighbours on either side; this does not guarantee an image will decode before it enters view or eliminate blank flashes. Existing `next/image` optimization is disabled because the external image optimizer previously stalled; AVIF/WebP and 120 KB budgets are not guaranteed.

## Not implemented / not verified
- The specified desktop cursor badge, physically detached quick-drop gesture, hanger recoil on add, dedicated macro swatch, mobile sticky quick-bar, full detail focus trap, full query-state synchronization and waitlist modal are not implemented. The photo inspection is not genuine 2×/4× textile macro photography.
- Real WooCommerce cart, real waitlist storage, live FX rates, availability counts and verified shipping/payment data are not configured. Prices in unsupported currencies remain unavailable; there are no invented scarcity claims. The mock cart is process-local and non-durable.
- The existing Flip relies on the originating mounted card and is not verified for every fast-scroll, resize, filter, or deep-link edge case. Cursor interactions, real-device 4G performance, 60fps, zero blank flashes, and zero hydration warnings have not been established.

## Verification
Production build, typecheck, lint and 27 automated tests passed. Playwright at 390, 768 and 1440px scrolled through all 48 items with a maximum of nine mounted rail cards, without document overflow or page errors. Reduced-motion tests exercised inspection, Escape and a server-confirmed demo-bag add; `/rail?sku=oyisi-dress` opened the matching piece. These are not a substitute for real mobile-device or performance testing.
