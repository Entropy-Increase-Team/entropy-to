import { SsoProviderName } from '@logto/schemas';
import { z } from 'zod';

const stripeCustomerIdRegex = /^cus_[\w-]+$/;
/** Expire abandoned recovery entries after 24 hours so stale identifiers do not linger in Web Storage. */
export const pendingConnectorCreationTtlMs = 24 * 60 * 60 * 1000;

const pendingConnectorCreationGuard = z.object({
  key: z.string().min(1),
  providerName: z.nativeEnum(SsoProviderName),
  funding: z.enum(['included', 'personal']).optional(),
  enterpriseId: z.string().min(1).optional(),
  subscriptionId: z.string().optional(),
  checkoutKey: z.string().optional(),
  /**
   * The Stripe Customer choice sent with every Checkout request for `checkoutKey`; `{}` means the
   * default Customer. Validated to an opaque `cus_…` identifier before persisting.
   */
  customerChoice: z
    .object({
      customerId: z.string().regex(stripeCustomerIdRegex).optional(),
      newCustomer: z.literal(true).optional(),
    })
    .optional(),
  sessionId: z.string().optional(),
});

const storedPendingConnectorCreationEnvelopeGuard = z.object({
  data: pendingConnectorCreationGuard,
  expiresAt: z.number(),
});

export type PendingConnectorCreation = z.infer<typeof pendingConnectorCreationGuard>;

/** Persist recovery before any Checkout or connector write. */
export const savePendingConnectorCreation = (
  userId: string,
  operation: PendingConnectorCreation
) => {
  const validated = pendingConnectorCreationGuard.parse(operation);
  localStorage.setItem(
    getPendingConnectorCreationStorageKey(userId),
    JSON.stringify({
      data: validated,
      expiresAt: Date.now() + pendingConnectorCreationTtlMs,
    })
  );
  return validated;
};

export const getPendingConnectorCreationStorageKey = (userId: string) =>
  `console-sso:create:${userId}`;

/** Recover only the same user's operation; the server resolves customer ownership. */
export const readPendingConnectorCreation = (userId: string) => {
  try {
    const stored = localStorage.getItem(getPendingConnectorCreationStorageKey(userId));
    if (!stored) {
      return;
    }
    const parsed: unknown = JSON.parse(stored);
    const enveloped = storedPendingConnectorCreationEnvelopeGuard.safeParse(parsed);
    if (enveloped.success) {
      if (Date.now() > enveloped.data.expiresAt) {
        clearPendingConnectorCreation(userId);
        return;
      }
      return enveloped.data.data;
    }
    const legacy = pendingConnectorCreationGuard.safeParse(parsed);
    return legacy.success ? legacy.data : undefined;
  } catch {}
};

const isSameCustomerChoice = (
  left: PendingConnectorCreation['customerChoice'],
  right: PendingConnectorCreation['customerChoice']
) =>
  left === right ||
  (left !== undefined &&
    right !== undefined &&
    left.customerId === right.customerId &&
    left.newCustomer === right.newCustomer);

/** Ignore results from an operation or payment attempt replaced in another tab. */
export const isPendingConnectorCreationCurrent = (
  userId: string,
  operation: PendingConnectorCreation
) => {
  const current = readPendingConnectorCreation(userId);
  return (
    current?.key === operation.key &&
    current.providerName === operation.providerName &&
    current.funding === operation.funding &&
    current.enterpriseId === operation.enterpriseId &&
    current.checkoutKey === operation.checkoutKey &&
    isSameCustomerChoice(current.customerChoice, operation.customerChoice) &&
    current.sessionId === operation.sessionId &&
    current.subscriptionId === operation.subscriptionId
  );
};

/** Persist before sending a request so a lost response or reload cannot create a duplicate. */
export const getOrCreatePendingConnectorCreation = (
  userId: string,
  providerName: SsoProviderName
) => {
  const existing = readPendingConnectorCreation(userId);
  if (existing) {
    return existing;
  }
  const operation = { key: crypto.randomUUID(), providerName };
  return savePendingConnectorCreation(userId, operation);
};

export const clearPendingConnectorCreation = (userId: string) => {
  localStorage.removeItem(getPendingConnectorCreationStorageKey(userId));
};
