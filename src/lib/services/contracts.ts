import type { Category, Currency, Gender, Product } from '../../types/domain';

export interface CatalogQuery {
  search?: string;
  gender?: Gender;
  category?: Category;
  collection?: string;
  sort?: 'name' | 'price';
  direction?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

export interface CatalogPage {
  products: Product[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  collections: string[];
}

export interface CatalogService {
  list(query?: CatalogQuery): Promise<CatalogPage>;
  getBySlug(slug: string): Promise<Product | null>;
}

export interface CartItemInput {
  sku: string;
  size: string;
  quantity: number;
}

export interface CartLine {
  key: string;
  product: Product;
  size: string;
  quantity: number;
  lineTotal: number;
}

export interface ServerCart {
  id: string;
  currency: Currency;
  items: CartLine[];
  itemCount: number;
  subtotal: number;
}

/** Session identity is server-derived; never accept it from the JSON body. */
export interface CartService {
  get(sessionId: string): Promise<ServerCart>;
  add(sessionId: string, item: CartItemInput): Promise<ServerCart>;
  setQuantity(sessionId: string, key: string, quantity: number): Promise<ServerCart>;
  remove(sessionId: string, key: string): Promise<ServerCart>;
  clear(sessionId: string): Promise<ServerCart>;
}

export interface ShippingQuoteInput {
  countryCode: string;
  state: string;
  city: string;
  /** Must be derived from a trusted server cart, not copied from client input. */
  subtotalNgn: number;
  itemCount: number;
}

export interface ShippingOption {
  provider: 'mock';
  serviceCode: string;
  serviceName: string;
  amount: number;
  currency: 'NGN';
  minDays: number;
  maxDays: number;
  complimentary: boolean;
  estimateOnly: true;
}

export interface ShippingService {
  quote(input: ShippingQuoteInput): Promise<ShippingOption[]>;
}

export type PaymentProvider = 'paystack' | 'stripe' | 'flutterwave';
export interface PaymentInitializationInput {
  orderId: string;
  provider: PaymentProvider;
  currency: Currency;
  amountMinor: number;
  idempotencyKey: string;
}

export interface PaymentInitializationResult {
  mode: 'mock';
  status: 'not_started';
  provider: PaymentProvider;
  reference: string;
  redirectUrl: null;
  charged: false;
}

export interface PaymentService {
  initialize(input: PaymentInitializationInput): Promise<PaymentInitializationResult>;
}

export interface PricingQuote {
  currency: 'NGN';
  amount: number;
  rate: 1;
  source: 'canonical';
}

export interface PricingService {
  quote(ngnAmount: number, currency: Currency): Promise<PricingQuote>;
}

export interface OrderDraft {
  cart: ServerCart;
  customer: { name: string; email: string; phone?: string };
  shippingMethodId: string;
  shippingAddress: { city: string; state: string; countryCode: string };
}

export interface SimulatedOrderResult {
  mode: 'mock';
  status: 'not_created';
  durable: false;
  orderId: null;
}

export interface OrderService {
  createPendingOrder(draft: OrderDraft): Promise<SimulatedOrderResult>;
}

export interface VerifiedPaymentEvent {
  provider: PaymentProvider;
  eventId: string;
  orderId: string;
  status: 'succeeded' | 'failed';
  amountMinor: number;
  currency: Currency;
}

export interface WebhookVerificationService {
  verify(provider: PaymentProvider, rawBody: Uint8Array, signature: string | null): Promise<VerifiedPaymentEvent>;
}

export interface WaitlistInput {
  email: string;
  productSlug: string;
  size?: string;
}

export interface BespokeEnquiryInput {
  contact: string;
  consultation: 'Lagos Atelier' | 'Virtual consultation';
  silhouette: string;
  fabricPreferences: string[];
  notes?: string;
}

/** Mock acknowledgements are explicitly simulations, never persisted submissions. */
export interface SimulatedSubmission {
  mode: 'mock';
  status: 'simulated';
  durable: false;
  reference: string;
}

export interface WaitlistService {
  submit(input: WaitlistInput): Promise<SimulatedSubmission>;
}

export interface BespokeService {
  submit(input: BespokeEnquiryInput): Promise<SimulatedSubmission>;
}

export interface CommerceServices {
  mode: 'mock';
  catalog: CatalogService;
  cart: CartService;
  shipping: ShippingService;
  payment: PaymentService;
  pricing: PricingService;
  orders: OrderService;
  webhooks: WebhookVerificationService;
  waitlist: WaitlistService;
  bespoke: BespokeService;
}
