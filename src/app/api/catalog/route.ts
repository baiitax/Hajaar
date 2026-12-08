import { NextResponse } from 'next/server';
import { products as fallbackProducts } from '@/data/products';
import type { Product, Category } from '@/types/domain';

export const revalidate = 300;
const STORE_API = 'https://hajaar.com/wp-json/wc/store/v1/products?per_page=100';
const asText = (value: unknown) => typeof value === 'string' ? value : '';
const categoryFor = (name: string, categories: string[]): Category => {
  const source = `${name} ${categories.join(' ')}`.toLowerCase();
  if (source.includes('bubu')) return 'Bubu';
  if (source.includes('kaftan')) return 'Kaftan';
  if (source.includes('dress')) return 'Dress';
  if (source.includes('jumpsuit')) return 'Jumpsuit';
  if (source.includes('set') || source.includes('suit')) return 'Sets';
  return 'Accessory';
};

export async function GET() {
  try {
    const response = await fetch(STORE_API, { next: { revalidate: 300 }, signal: AbortSignal.timeout(9000) });
    if (!response.ok) throw new Error(`Hajaar Store API returned ${response.status}`);
    const payload: unknown = await response.json();
    if (!Array.isArray(payload)) throw new Error('Unexpected Hajaar catalog response');

    const data: Product[] = payload.flatMap((raw: unknown) => {
      if (!raw || typeof raw !== 'object') return [];
      const item = raw as Record<string, unknown>;
      const images = Array.isArray(item.images) ? item.images as Array<Record<string, unknown>> : [];
      const image = images.find(entry => typeof entry.src === 'string')?.src;
      const prices = item.prices && typeof item.prices === 'object' ? item.prices as Record<string, unknown> : {};
      const priceMinor = Number(prices.price);
      const minorUnit = Number(prices.currency_minor_unit ?? 2);
      const price = priceMinor / (10 ** minorUnit);
      const name = asText(item.name), slug = asText(item.slug), permalink = asText(item.permalink);
      if (!name || !slug || !image || !permalink || !Number.isFinite(price) || price <= 0) return [];
      const cats = Array.isArray(item.categories) ? (item.categories as Array<Record<string, unknown>>).map(c => asText(c.name)).filter(Boolean) : [];
      const sizeTerms = Array.isArray(item.attributes)
        ? (item.attributes as Array<Record<string, unknown>>).find(a => asText(a.name).toLowerCase() === 'size')?.terms
        : undefined;
      const sizes = Array.isArray(sizeTerms) ? sizeTerms.map(term => asText((term as Record<string, unknown>).name)).filter(Boolean) : [];
      const inStock = item.is_in_stock === true;
      const gallery = images.map(entry => asText(entry.src)).filter(src => src.startsWith('https://hajaar.com/'));
      const description = asText(item.short_description).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
      const collection = cats.find(c => !['women', 'men', 'dress', 'set', 'kaftan', 'bubu', 'accessories'].includes(c.toLowerCase())) || 'HAJAAR Collection';
      return [{
        sku: asText(item.sku) || `HJ-${slug.toUpperCase().slice(0, 14)}`, slug, name,
        category: categoryFor(name, cats), gender: cats.some(c => c.toLowerCase() === 'men') ? 'men' : 'women',
        collection, price, currency: 'NGN', sizes, availableSizes: inStock ? sizes : [],
        inventory: inStock ? 'in_stock' : 'sold_out', image: String(image), macroImage: String(image),
        alt: asText(images.find(entry => entry.src === image)?.alt) || `${name} — official Hajaar product photography`,
        permalink, gallery, composition: 'See official product details', technique: 'See official product details',
        dye: 'See official product details', provenance: 'See official product details',
        edition: inStock ? 'Available from HAJAAR' : 'Currently sold out', related: [],
        story: description || 'View official product details on Hajaar.'
      } as Product];
    });
    if (!data.length) throw new Error('Hajaar catalog did not contain usable products');
    return NextResponse.json({ ok: true, data, meta: { source: 'hajaar.com', fetchedAt: new Date().toISOString() } }, { headers: { 'Cache-Control': 's-maxage=300, stale-while-revalidate=600' } });
  } catch {
    return NextResponse.json({ ok: true, data: fallbackProducts, meta: { source: 'cached-catalog', stale: true } }, { headers: { 'Cache-Control': 'no-store' } });
  }
}
