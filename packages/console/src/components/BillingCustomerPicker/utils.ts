import { type BillingCustomer, type CheckoutCustomerChoice } from '@/cloud/types/router';

/** The picker value that stands for "New Stripe Customer"; Stripe Customer ids are `cus_…`, so it cannot collide. */
export const newCustomerOption = 'new';

export const defaultCustomerChoice = (customers: readonly BillingCustomer[]) =>
  customers.find(({ isDefault }) => isDefault)?.customerId ?? newCustomerOption;

/** The default Customer is sent as nothing, since an absent choice already means it. */
export const toCustomerChoice = (
  defaultChoice: string,
  selected: string
): CheckoutCustomerChoice => {
  if (selected === newCustomerOption) {
    return { newCustomer: true };
  }

  return selected === defaultChoice ? {} : { customerId: selected };
};
