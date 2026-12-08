import { z } from 'zod';

export const catalogQuerySchema = z.object({
  search: z.string().trim().max(120).optional(),
  gender: z.enum(['women', 'men']).optional(),
  category: z.enum(['Kaftan', 'Bubu', 'Dress', 'Sets', 'Jumpsuit', 'Accessory']).optional(),
  collection: z.string().trim().max(120).optional(),
  sort: z.enum(['name', 'price']).optional(),
  direction: z.enum(['asc', 'desc']).optional(),
  page: z.coerce.number().int().min(1).max(10_000).optional(),
  pageSize: z.coerce.number().int().min(1).max(100).optional(),
}).strict();

export const checkoutRequestSchema = z.object({
  currency: z.enum(['NGN', 'USD', 'GBP', 'EUR']),
  paymentProvider: z.enum(['paystack', 'stripe', 'flutterwave']),
  customer: z.object({ name: z.string().trim().min(2).max(120), email: z.string().trim().email().max(254), phone: z.string().trim().min(7).max(30).optional() }).strict(),
  shippingAddress: z.object({ city: z.string().trim().min(1).max(100), state: z.string().trim().min(1).max(100), countryCode: z.string().trim().length(2).regex(/^[A-Za-z]{2}$/) }).strict(),
  shippingMethodId: z.string().trim().min(1).max(100),
}).strict().superRefine((value, context) => {
  const supported = value.currency === 'NGN'
    ? value.paymentProvider === 'paystack' || value.paymentProvider === 'flutterwave'
    : value.paymentProvider === 'stripe';
  if (!supported) context.addIssue({ code: 'custom', path: ['paymentProvider'], message: 'Provider does not support the selected currency.' });
});

export const cartItemInputSchema = z.object({
  sku: z.string().trim().min(1).max(80),
  size: z.string().trim().min(1).max(40),
  quantity: z.number().int().min(1).max(10),
}).strict();

export const cartQuantitySchema = z.object({ quantity: z.number().int().min(1).max(10) }).strict();

export const shippingDestinationSchema = z.object({
  countryCode: z.string().trim().length(2).regex(/^[A-Za-z]{2}$/),
  state: z.string().trim().min(1).max(100),
  city: z.string().trim().min(1).max(100),
}).strict();

export const waitlistInputSchema = z.object({
  email: z.string().trim().email().max(254),
  productSlug: z.string().trim().min(1).max(100),
  size: z.string().trim().max(40).optional(),
}).strict();

export const bespokeEnquiryInputSchema = z.object({
  contact: z.string().trim().min(5).max(254),
  consultation: z.enum(['Lagos Atelier', 'Virtual consultation']),
  silhouette: z.string().trim().min(1).max(120),
  fabricPreferences: z.array(z.string().trim().min(1).max(80)).max(8),
  notes: z.string().trim().max(2000).optional(),
}).strict();
