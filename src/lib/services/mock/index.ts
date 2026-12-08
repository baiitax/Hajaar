import { products as defaultCatalog } from '../../../data/products';
import type { Currency, Product } from '../../../types/domain';
import type {
  CartItemInput,
  CartLine,
  CatalogPage,
  CatalogQuery,
  CommerceServices,
  PaymentInitializationInput,
  ServerCart,
  ShippingOption,
  ShippingQuoteInput,
} from '../contracts';
import { CommerceError } from '../errors';

const copyProduct = (product: Product): Product => ({ ...product, sizes: [...product.sizes], availableSizes: [...product.availableSizes], gallery: [...product.gallery], related: [...product.related] });

function createCatalogService(catalog: Product[]) {
  return {
    async list(query: CatalogQuery = {}): Promise<CatalogPage> {
      const needle = query.search?.trim().toLocaleLowerCase();
      const rows = catalog.filter(product =>
        (!needle || `${product.name} ${product.collection} ${product.story}`.toLocaleLowerCase().includes(needle)) &&
        (!query.gender || product.gender === query.gender) &&
        (!query.category || product.category === query.category) &&
        (!query.collection || product.collection === query.collection),
      );
      const direction = query.direction === 'desc' ? -1 : 1;
      if (query.sort === 'name') rows.sort((a, b) => direction * a.name.localeCompare(b.name));
      if (query.sort === 'price') rows.sort((a, b) => direction * (a.price - b.price));
      const pageSize = Math.max(1, Math.min(100, Math.floor(query.pageSize ?? 24)));
      const total = rows.length;
      const totalPages = Math.ceil(total / pageSize);
      const page = Math.max(1, Math.min(totalPages || 1, Math.floor(query.page ?? 1)));
      const start = (page - 1) * pageSize;
      return {
        products: rows.slice(start, start + pageSize).map(copyProduct),
        total,
        page,
        pageSize,
        totalPages,
        collections: [...new Set(rows.map(product => product.collection))].sort((a, b) => a.localeCompare(b)),
      };
    },
    async getBySlug(slug: string): Promise<Product | null> {
      const product = catalog.find(item => item.slug === slug);
      return product ? copyProduct(product) : null;
    },
  };
}

function createCartService(catalog: Product[]) {
  // Instance-scoped, ephemeral mock state for unit/dev simulation only.
  // Never use this adapter in live mode or rely on it in a serverless deployment.
  const sessions = new Map<string, Map<string, CartLine>>();
  const getLines = (sessionId: string) => {
    if (!sessionId || sessionId.length > 200) throw new CommerceError('INVALID_INPUT', 'A valid server cart session is required.');
    let lines = sessions.get(sessionId);
    if (!lines) { lines = new Map(); sessions.set(sessionId, lines); }
    return lines;
  };
  const snapshot = (sessionId: string): ServerCart => {
    const items = [...getLines(sessionId).values()].map(line => ({ ...line, product: copyProduct(line.product) }));
    return { id: sessionId, currency: 'NGN' as Currency, items, itemCount: items.reduce((sum, line) => sum + line.quantity, 0), subtotal: items.reduce((sum, line) => sum + line.lineTotal, 0) };
  };
  return {
    async get(sessionId: string) { return snapshot(sessionId); },
    async add(sessionId: string, item: CartItemInput) {
      const product = catalog.find(entry => entry.sku === item.sku);
      if (!product) throw new CommerceError('PRODUCT_NOT_FOUND', 'This product is not in the catalog.');
      if (product.inventory !== 'in_stock' || !product.availableSizes.includes(item.size)) throw new CommerceError('VARIANT_UNAVAILABLE', 'This product option is currently unavailable.');
      if (!Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 10) throw new CommerceError('QUANTITY_LIMIT', 'Quantity must be between 1 and 10.');
      const lines = getLines(sessionId);
      const key = `${product.sku}:${item.size}`;
      const current = lines.get(key);
      const quantity = (current?.quantity ?? 0) + item.quantity;
      if (quantity > 10) throw new CommerceError('QUANTITY_LIMIT', 'A cart line cannot exceed 10 items.');
      lines.set(key, { key, product: copyProduct(product), size: item.size, quantity, lineTotal: product.price * quantity });
      return snapshot(sessionId);
    },
    async setQuantity(sessionId: string, key: string, quantity: number) {
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) throw new CommerceError('QUANTITY_LIMIT', 'Quantity must be between 1 and 10.');
      const lines = getLines(sessionId);
      const current = lines.get(key);
      if (!current) throw new CommerceError('CART_ITEM_NOT_FOUND', 'The cart item was not found.');
      lines.set(key, { ...current, quantity, lineTotal: current.product.price * quantity });
      return snapshot(sessionId);
    },
    async remove(sessionId: string, key: string) {
      const lines = getLines(sessionId);
      if (!lines.delete(key)) throw new CommerceError('CART_ITEM_NOT_FOUND', 'The cart item was not found.');
      return snapshot(sessionId);
    },
    async clear(sessionId: string) { getLines(sessionId).clear(); return snapshot(sessionId); },
  };
}

function createShippingService() {
  return {
    async quote(input: ShippingQuoteInput): Promise<ShippingOption[]> {
      if (!/^[A-Za-z]{2}$/.test(input.countryCode) || !Number.isFinite(input.subtotalNgn) || input.subtotalNgn < 0 || !Number.isInteger(input.itemCount) || input.itemCount < 0) {
        throw new CommerceError('INVALID_INPUT', 'A valid destination and server-derived cart summary are required.');
      }
      const complimentary = input.subtotalNgn >= 250_000;
      const domestic = input.countryCode.toUpperCase() === 'NG';
      const rates = domestic
        ? [{ code: 'lagos-express', name: 'Lagos Express', amount: 8_500, min: 1, max: 2 }, { code: 'nigeria-standard', name: 'Nigeria Standard', amount: 6_000, min: 3, max: 7 }]
        : [{ code: 'dhl-worldwide-estimate', name: 'DHL Worldwide (mock estimate)', amount: 35_000, min: 5, max: 14 }];
      return rates.map(rate => ({ provider: 'mock' as const, serviceCode: rate.code, serviceName: rate.name, amount: complimentary ? 0 : rate.amount, currency: 'NGN' as const, minDays: rate.min, maxDays: rate.max, complimentary, estimateOnly: true as const }));
    },
  };
}

function createPaymentService() {
  return {
    async initialize(input: PaymentInitializationInput) {
      if (!input.orderId || !input.idempotencyKey || !Number.isSafeInteger(input.amountMinor) || input.amountMinor <= 0) {
        throw new CommerceError('INVALID_INPUT', 'A valid order, idempotency key and positive amount are required.');
      }
      const providerMatchesCurrency = input.currency === 'NGN'
        ? input.provider === 'paystack' || input.provider === 'flutterwave'
        : input.provider === 'stripe';
      if (!providerMatchesCurrency) throw new CommerceError('CURRENCY_UNSUPPORTED', 'The selected mock provider does not support this currency.');
      // A deterministic, non-authorizing result. No network request, redirect, or charge is possible.
      return {
        mode: 'mock' as const,
        status: 'not_started' as const,
        provider: input.provider,
        reference: `mock_${input.provider}_${input.orderId}_${input.idempotencyKey}`,
        redirectUrl: null,
        charged: false as const,
      };
    },
  };
}

function createMockPricingService() {
  return {
    async quote(ngnAmount: number, currency: Currency) {
      if (!Number.isFinite(ngnAmount) || ngnAmount < 0) throw new CommerceError('INVALID_INPUT', 'A valid non-negative amount is required.');
      if (currency !== 'NGN') throw new CommerceError('SERVICE_NOT_CONFIGURED', 'No approved FX rate source is configured; no converted offer was generated.');
      return { currency: 'NGN' as const, amount: ngnAmount, rate: 1 as const, source: 'canonical' as const };
    },
  };
}

function createMockOrderService() {
  return {
    async createPendingOrder() {
      // Explicitly does not create or persist an order.
      return { mode: 'mock' as const, status: 'not_created' as const, durable: false as const, orderId: null };
    },
  };
}

function createMockWebhookVerificationService() {
  return {
    async verify() {
      // Never accept simulated webhook signatures or move payment/order state.
      throw new CommerceError('SERVICE_NOT_CONFIGURED', 'Webhook verification is unavailable in the mock-only stage.');
    },
  };
}

function createMockWaitlistService() {
  return {
    async submit() {
      return { mode: 'mock' as const, status: 'simulated' as const, durable: false as const, reference: 'mock-waitlist-simulation' };
    },
  };
}

function createMockBespokeService() {
  return {
    async submit() {
      return { mode: 'mock' as const, status: 'simulated' as const, durable: false as const, reference: 'mock-bespoke-simulation' };
    },
  };
}

/** Explicit mock-only service bundle. Each factory call receives an isolated cart fixture. */
export function createMockCommerceServices(catalog: Product[] = defaultCatalog): CommerceServices {
  const safeCatalog = catalog.map(copyProduct);
  return {
    mode: 'mock',
    catalog: createCatalogService(safeCatalog),
    cart: createCartService(safeCatalog),
    shipping: createShippingService(),
    payment: createPaymentService(),
    pricing: createMockPricingService(),
    orders: createMockOrderService(),
    webhooks: createMockWebhookVerificationService(),
    waitlist: createMockWaitlistService(),
    bespoke: createMockBespokeService(),
  };
}
