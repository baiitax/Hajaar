export type CommerceMode = 'mock' | 'live' | 'unconfigured';

export interface RuntimeEnvironment {
  HAJAAR_COMMERCE_MODE?: string;
  NODE_ENV?: string;
}

/**
 * Server-side mode parser. This deliberately does not read NEXT_PUBLIC_* and
 * never selects a live adapter implicitly. No live adapter is implemented in Stage 1.
 */
export function resolveCommerceMode(env: RuntimeEnvironment): CommerceMode {
  const raw = env.HAJAAR_COMMERCE_MODE?.trim().toLowerCase();
  if (raw === 'mock' || raw === 'live') return raw;
  if (raw) throw new Error('HAJAAR_COMMERCE_MODE must be either "mock" or "live".');
  return env.NODE_ENV === 'production' ? 'unconfigured' : 'mock';
}

export function assertMockMode(mode: CommerceMode): asserts mode is 'mock' {
  if (mode !== 'mock') {
    throw new Error('Live commerce adapters are not implemented. No external commerce operation was attempted.');
  }
}
