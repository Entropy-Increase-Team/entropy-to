import { z } from 'zod';

const stripeCustomerIdRegex = /^cus_[\w-]+$/;
/** Expire abandoned recovery entries after 24 hours so stale identifiers do not linger in Web Storage. */
export const pendingPurchaseTtlMs = 24 * 60 * 60 * 1000;

const pendingPurchaseGuard = z.object({
  /** The `Idempotency-Key` of every Checkout request of this purchase. */
  key: z.string().min(1),
  /**
   * The Stripe Customer choice sent with every Checkout request for `key`; `{}` means the default
   * Customer. Validated to an opaque `cus_…` identifier before persisting.
   */
  customerChoice: z
    .object({
      customerId: z.string().regex(stripeCustomerIdRegex).optional(),
      newCustomer: z.literal(true).optional(),
    })
    .optional(),
  sessionId: z.string().min(1).optional(),
  licenseId: z.string().min(1).optional(),
});

const storedPendingPurchaseEnvelopeGuard = z.object({
  data: pendingPurchaseGuard,
  expiresAt: z.number(),
});

export type PendingPurchase = z.infer<typeof pendingPurchaseGuard>;

const getPendingPurchaseStorageKey = (userId: string) => `self-hosted-licenses:purchase:${userId}`;

/** Persist before any Checkout request, so a reload resumes with the same `Idempotency-Key`. */
export const savePendingPurchase = (userId: string, purchase: PendingPurchase) => {
  const validated = pendingPurchaseGuard.parse(purchase);
  localStorage.setItem(
    getPendingPurchaseStorageKey(userId),
    JSON.stringify({
      data: validated,
      expiresAt: Date.now() + pendingPurchaseTtlMs,
    })
  );
  return validated;
};

/** Recover only the same user's purchase; the server resolves Customer and session ownership. */
export const readPendingPurchase = (userId: string): PendingPurchase | undefined => {
  try {
    const stored = localStorage.getItem(getPendingPurchaseStorageKey(userId));
    if (!stored) {
      return;
    }
    const parsed: unknown = JSON.parse(stored);
    const enveloped = storedPendingPurchaseEnvelopeGuard.safeParse(parsed);
    if (enveloped.success) {
      if (Date.now() > enveloped.data.expiresAt) {
        clearPendingPurchase(userId);
        return;
      }
      return enveloped.data.data;
    }
    const legacy = pendingPurchaseGuard.safeParse(parsed);
    return legacy.success ? legacy.data : undefined;
  } catch {}
};

export const getOrCreatePendingPurchase = (userId: string) =>
  readPendingPurchase(userId) ?? savePendingPurchase(userId, { key: crypto.randomUUID() });

export const clearPendingPurchase = (userId: string) => {
  localStorage.removeItem(getPendingPurchaseStorageKey(userId));
};

/** Clear only the purchase of this Checkout session, never one started again in another tab. */
export const clearPendingPurchaseOfSession = (userId: string, sessionId: string) => {
  if (readPendingPurchase(userId)?.sessionId === sessionId) {
    clearPendingPurchase(userId);
  }
};
