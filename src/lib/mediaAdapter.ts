import type { Product } from '@/types/domain';
/** Central media resolver. Missing campaign photography is intentionally represented by an editorial fallback, never passed off as authentic HAJAAR imagery. */
export function productMedia(product: Product, kind: 'hero'|'macro'='hero') {
  return kind==='macro' ? product.macroImage : product.image;
}
export const editorialFallback = (name: string) => `/media/editorial-placeholder.svg#${encodeURIComponent(name)}`;

/** Until separately approved transparent assets are supplied, each catalog image is a studio photograph. */
export function productRenderMode(): 'studio' | 'cutout' { return 'studio'; }
