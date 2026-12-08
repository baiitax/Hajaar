export type CommerceErrorCode =
  | 'INVALID_INPUT'
  | 'PRODUCT_NOT_FOUND'
  | 'VARIANT_UNAVAILABLE'
  | 'QUANTITY_LIMIT'
  | 'CART_ITEM_NOT_FOUND'
  | 'CURRENCY_UNSUPPORTED'
  | 'SERVICE_NOT_CONFIGURED'
  | 'MOCK_PAYMENT_DISABLED';

const statusByCode: Record<CommerceErrorCode, number> = {
  INVALID_INPUT: 400,
  PRODUCT_NOT_FOUND: 404,
  VARIANT_UNAVAILABLE: 409,
  QUANTITY_LIMIT: 422,
  CART_ITEM_NOT_FOUND: 404,
  CURRENCY_UNSUPPORTED: 422,
  SERVICE_NOT_CONFIGURED: 503,
  MOCK_PAYMENT_DISABLED: 503,
};

/** Safe, public-facing domain error. Do not put secrets or raw provider payloads here. */
export class CommerceError extends Error {
  readonly status: number;
  constructor(readonly code: CommerceErrorCode, message: string) {
    super(message);
    this.name = 'CommerceError';
    this.status = statusByCode[code];
  }
}

export interface ApiErrorBody {
  error: {
    code: string;
    message: string;
    requestId?: string;
  };
}

export function toApiError(error: unknown, requestId?: string): { status: number; body: ApiErrorBody } {
  if (error instanceof CommerceError) {
    return {
      status: error.status,
      body: { error: { code: error.code, message: error.message, ...(requestId ? { requestId } : {}) } },
    };
  }
  return {
    status: 500,
    body: { error: { code: 'INTERNAL_ERROR', message: 'An unexpected error occurred.', ...(requestId ? { requestId } : {}) } },
  };
}
