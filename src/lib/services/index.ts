import type { CommerceServices } from './contracts';
import { assertMockMode, resolveCommerceMode, type RuntimeEnvironment } from './environment';
import { CommerceError } from './errors';
import { createMockCommerceServices } from './mock';

/**
 * Stage 1 intentionally exposes only explicit mocks. Live adapters remain unavailable
 * until their provider, session and persistence boundaries are implemented and verified.
 */
export function createCommerceServices(env: RuntimeEnvironment): CommerceServices {
  const mode = resolveCommerceMode(env);
  try {
    assertMockMode(mode);
  } catch {
    throw new CommerceError('SERVICE_NOT_CONFIGURED', 'Only deterministic mock commerce services are available in this stage. No external operation was attempted.');
  }
  return createMockCommerceServices();
}

export type * from './contracts';
export { CommerceError, toApiError } from './errors';
export { resolveCommerceMode } from './environment';
export { catalogQuerySchema, checkoutRequestSchema, cartItemInputSchema, cartQuantitySchema, shippingDestinationSchema, waitlistInputSchema, bespokeEnquiryInputSchema } from './validation';
export { createMockCommerceServices } from './mock';
