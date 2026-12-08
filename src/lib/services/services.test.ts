import { describe, expect, it } from 'vitest';
import { products } from '../../data/products';
import { createCommerceServices } from './index';
import { resolveCommerceMode } from './environment';
import { cartItemInputSchema, bespokeEnquiryInputSchema, waitlistInputSchema, checkoutRequestSchema, catalogQuerySchema } from './validation';
import { CommerceError, toApiError } from './errors';

const services = () => createCommerceServices({ HAJAAR_COMMERCE_MODE: 'mock', NODE_ENV: 'test' });

describe('Phase 3 Stage 1 mock service boundaries', () => {
  it('defaults safely to mock outside production and fails closed in production without an explicit mode', () => {
    expect(resolveCommerceMode({ NODE_ENV: 'test' })).toBe('mock');
    expect(resolveCommerceMode({ NODE_ENV: 'production' })).toBe('unconfigured');
    expect(resolveCommerceMode({ HAJAAR_COMMERCE_MODE: 'mock', NODE_ENV: 'production' })).toBe('mock');
    expect(() => resolveCommerceMode({ HAJAAR_COMMERCE_MODE: 'true' })).toThrow(/must be either/);
  });

  it('does not let public mock flags or a live mode select an unimplemented adapter', () => {
    expect(resolveCommerceMode({ NEXT_PUBLIC_USE_MOCK_DATA: 'false' } as never)).toBe('mock');
    expect(() => createCommerceServices({ HAJAAR_COMMERCE_MODE: 'live', NODE_ENV: 'production' })).toThrow(/Only deterministic mock/);
    expect(() => createCommerceServices({ NODE_ENV: 'production' })).toThrow(/Only deterministic mock/);
  });

  it('filters, sorts and paginates catalog data deterministically', async () => {
    const catalog = services().catalog;
    const first = await catalog.list({ gender: 'women', sort: 'name', direction: 'asc', page: 1, pageSize: 5 });
    const second = await catalog.list({ gender: 'women', sort: 'name', direction: 'asc', page: 1, pageSize: 5 });
    expect(first).toEqual(second);
    expect(first.products).toHaveLength(5);
    expect(first.total).toBeGreaterThan(5);
    expect(first.products.every(p => p.gender === 'women')).toBe(true);
    expect(first.products.map(p => p.name)).toEqual([...first.products.map(p => p.name)].sort((a, b) => a.localeCompare(b)));
    expect(first.collections.length).toBeGreaterThan(0);
    expect((await catalog.getBySlug('not-a-hajaar-product'))).toBeNull();
  });

  it('uses catalog prices, keeps cart fixtures isolated by service instance and session', async () => {
    const a = services().cart;
    const b = services().cart;
    const product = products.find(p => p.inventory === 'in_stock' && p.availableSizes.length > 0)!;
    const size = product.availableSizes[0];
    const cart = await a.add('session-a', { sku: product.sku, size, quantity: 2 });
    expect(cart.subtotal).toBe(product.price * 2);
    expect(cart.items[0]?.lineTotal).toBe(product.price * 2);
    expect((await a.get('session-b')).itemCount).toBe(0);
    expect((await b.get('session-a')).itemCount).toBe(0);
    expect(await a.setQuantity('session-a', `${product.sku}:${size}`, 3)).toMatchObject({ itemCount: 3, subtotal: product.price * 3 });
    expect((await a.remove('session-a', `${product.sku}:${size}`)).items).toHaveLength(0);
  });

  it('rejects missing, unavailable and excessive cart variants', async () => {
    const cart = services().cart;
    await expect(cart.add('s', { sku: 'missing', size: 'M', quantity: 1 })).rejects.toMatchObject({ code: 'PRODUCT_NOT_FOUND' });
    const soldOut = products.find(p => p.inventory !== 'in_stock')!;
    await expect(cart.add('s', { sku: soldOut.sku, size: soldOut.sizes[0] || 'UK 6', quantity: 1 })).rejects.toMatchObject({ code: 'VARIANT_UNAVAILABLE' });
    const inStock = products.find(p => p.inventory === 'in_stock' && p.availableSizes.length > 0)!;
    const size = inStock.availableSizes[0];
    await expect(cart.add('s', { sku: inStock.sku, size, quantity: 11 })).rejects.toMatchObject({ code: 'QUANTITY_LIMIT' });
    await cart.add('s', { sku: inStock.sku, size, quantity: 8 });
    await expect(cart.add('s', { sku: inStock.sku, size, quantity: 3 })).rejects.toMatchObject({ code: 'QUANTITY_LIMIT' });
  });

  it('returns explicit mock shipping estimates and applies the NGN threshold deterministically', async () => {
    const shipping = services().shipping;
    const below = await shipping.quote({ countryCode: 'NG', state: 'Kano', city: 'Kano', subtotalNgn: 249_999, itemCount: 1 });
    const at = await shipping.quote({ countryCode: 'NG', state: 'Kano', city: 'Kano', subtotalNgn: 250_000, itemCount: 1 });
    expect(below.every(rate => rate.estimateOnly && rate.amount > 0)).toBe(true);
    expect(at.every(rate => rate.complimentary && rate.amount === 0)).toBe(true);
    expect((await shipping.quote({ countryCode: 'GB', state: 'London', city: 'London', subtotalNgn: 1, itemCount: 1 }))[0]?.provider).toBe('mock');
  });

  it('never initiates or charges a payment in mock mode', async () => {
    const result = await services().payment.initialize({ orderId: 'order-test-1', provider: 'paystack', currency: 'NGN', amountMinor: 250_000_00, idempotencyKey: 'test-key-1' });
    expect(result).toMatchObject({ mode: 'mock', status: 'not_started', charged: false, redirectUrl: null });
    await expect(services().payment.initialize({ orderId: 'order-test-2', provider: 'stripe', currency: 'NGN', amountMinor: 100, idempotencyKey: 'test-key-2' })).rejects.toMatchObject({ code: 'CURRENCY_UNSUPPORTED' });
  });

  it('returns canonical NGN pricing only and does not invent FX', async () => {
    expect(await services().pricing.quote(123_000, 'NGN')).toEqual({ currency: 'NGN', amount: 123_000, rate: 1, source: 'canonical' });
    await expect(services().pricing.quote(123_000, 'USD')).rejects.toMatchObject({ code: 'SERVICE_NOT_CONFIGURED' });
  });

  it('does not create mock orders or accept unverified webhook events', async () => {
    const bundle = services();
    const cart = await bundle.cart.get('server-session');
    expect(await bundle.orders.createPendingOrder({ cart, customer: { name: 'Test Buyer', email: 'test@example.com' }, shippingMethodId: 'mock-rate', shippingAddress: { city: 'Kano', state: 'Kano', countryCode: 'NG' } })).toEqual({ mode: 'mock', status: 'not_created', durable: false, orderId: null });
    await expect(bundle.webhooks.verify('paystack', new Uint8Array([1, 2, 3]), 'invalid')).rejects.toMatchObject({ code: 'SERVICE_NOT_CONFIGURED' });
  });

  it('marks customer submissions simulated and non-durable', async () => {
    const bundle = services();
    expect(await bundle.waitlist.submit({ email: 'test@example.com', productSlug: 'hala-kaftan' })).toMatchObject({ status: 'simulated', durable: false, mode: 'mock' });
    expect(await bundle.bespoke.submit({ contact: 'test@example.com', consultation: 'Virtual consultation', silhouette: 'Kaftan', fabricPreferences: [] })).toMatchObject({ status: 'simulated', durable: false, mode: 'mock' });
  });

  it('validates request shapes and emits safe standardized errors', () => {
    expect(cartItemInputSchema.safeParse({ sku: 'HJ-001', size: 'UK 6', quantity: 1 }).success).toBe(true);
    expect(cartItemInputSchema.safeParse({ sku: 'HJ-001', size: 'UK 6', quantity: 1, price: 1 }).success).toBe(false);
    expect(waitlistInputSchema.safeParse({ email: 'bad', productSlug: 'hala-kaftan' }).success).toBe(false);
    expect(bespokeEnquiryInputSchema.safeParse({ contact: 'x', consultation: 'Virtual consultation', silhouette: 'Kaftan', fabricPreferences: [] }).success).toBe(false);
    expect(catalogQuerySchema.safeParse({ page: '1', pageSize: '24', sort: 'price' }).success).toBe(true);
    const checkout = { currency: 'NGN', paymentProvider: 'paystack', customer: { name: 'Test Buyer', email: 'test@example.com' }, shippingAddress: { city: 'Kano', state: 'Kano', countryCode: 'NG' }, shippingMethodId: 'nigeria-standard' };
    expect(checkoutRequestSchema.safeParse(checkout).success).toBe(true);
    expect(checkoutRequestSchema.safeParse({ ...checkout, amount: 1 }).success).toBe(false);
    expect(checkoutRequestSchema.safeParse({ ...checkout, paymentProvider: 'stripe' }).success).toBe(false);
    const error = toApiError(new CommerceError('VARIANT_UNAVAILABLE', 'Unavailable'), 'req-123');
    expect(error).toEqual({ status: 409, body: { error: { code: 'VARIANT_UNAVAILABLE', message: 'Unavailable', requestId: 'req-123' } } });
    expect(toApiError(new Error('sensitive stack / secret'), 'req-456').body.error.message).toBe('An unexpected error occurred.');
  });
});
