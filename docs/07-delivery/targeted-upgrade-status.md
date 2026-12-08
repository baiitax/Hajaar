# Targeted upgrade status

## Implemented
- Responsive showroom/lookbook styling from the prior uncommitted work is retained.
- Classic `/catalog` route uses the current API/fallback catalog, with category, gender, in-stock, saved-only and price filters, wishlist, size selection, confirmed mock-bag additions and showroom/rail links.
- Showroom wardrobe is a bounded seven-card window; the existing curved carousel has at most six neighbours plus the featured piece, and rail pagination renders at most six pieces. A five-image neighbour preloader limits speculative loads.
- Desktop size selection uses a compact popover; small screens use a horizontal size rail. Availability reflects existing catalog data, which is not a verified per-variation stock feed.
- Search includes textile fields and debounces input; Cmd/Ctrl+K and Escape work in the existing storefront. The bag traps keyboard focus, offers an itemized WhatsApp message, and uses server-confirmed mock-cart responses. Showroom accepts product slugs, SKU values, and normalized name aliases in the `sku` parameter.
- `/checkout` and `/checkout/success` are explicitly non-purchasable simulations. They do not place, store, or confirm an order; they take no payment and do not reserve products. Production checkout initialization remains unavailable.
- `next/image` is used for product photography, but optimization remains disabled: the local image-optimization attempt caused requests to stall. AVIF/WebP delivery is not verified or enforced.

## Not complete / requires further work
- Decode-before-swap crossfade, delayed shimmer, zoom layer lifecycle, full GSAP audit, and zero-blank-flash/performance guarantees are not implemented or verified. The neighbour preloader does not provide these guarantees.
- Full synchronized URL state (including currency), Back/Forward coverage, and the full direct-link matrix require additional work. The example product-name alias was checked; other aliases are not guaranteed unique.
- The catalog uses the same mock-cart API but its add action does not play the tote animation or open the full drawer. The catalog bag link opens the showroom drawer. Search and wishlist do not yet have full standalone drawer parity across all routes.
- Sold-out waitlist modal, cross-sell, size-guide link, exact collapsed intro geometry, full single sub-bar, and real per-size inventory integration are not implemented. Existing waitlist API is mock-only and does not store submissions.
- WooCommerce cart integration, live exchange rates and non-NGN offers, authoritative shipping policy, payment gateways, durable orders, and verified delivery methods are absent. No live checkout should be enabled until independently configured and tested. The simulated success screen is not an order confirmation.
- Cutout/turntable assets, true macro assets, and their render integration are unavailable. All currently known product images are studio photos. Craft detail should be verified from product sources.
- No live shipping progress or threshold is displayed; no unverified scarcity claims are added.

Validation: build, typecheck, lint and 27 tests pass. Browser checks covered showroom/catalog behavior at representative widths and the explicitly simulated checkout at 390, 1280 and 1440 pixels. These checks do not establish zero CLS, zero hydration warnings in all environments, 60fps, or production commerce readiness.
