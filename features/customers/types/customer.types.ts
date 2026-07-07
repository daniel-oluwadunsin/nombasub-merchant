export type Customer = {
  id: string;
  code: string;
  name: string | null;
  email: string;
  tenantId: string;
  phoneNumber: string | null;
  externalRef: string | null;
  createdAt: string;
  updatedAt: string;
};

export type CustomersFilters = {
  page: number;
  limit: number;
  search?: string;
  from?: string;
  to?: string;
};

export type PaginatedCustomers = {
  data: Customer[];
  totalCount: number;
  page?: number;
  limit?: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

export type CustomerFormValues = {
  name?: string;
  email: string;
  phoneNumber?: string;
};

export type CustomerPayload = {
  name?: string;
  email: string;
  phoneNumber?: string;
};

export type CustomerCardSource = {
  type: string;
  pan: string | null;
  last4Digits: string | null;
  currency: string | null;
  expiryMonth: string | null;
  expiryYear: string | null;
};

export type CustomerBankSource = {
  bankName: string | null;
  bankCode: string | null;
  last4: string | null;
  mandateId: string | null;
  accountName: string | null;
  accountNumber: string | null;
};

export type CustomerPaymentSource = {
  id: string;
  type: "card" | "bank" | string;
  status: string;
  createdAt: string;
  card?: CustomerCardSource | null;
  bank?: CustomerBankSource | null;
  expiresSoon: boolean;
  expirationMailSent: boolean;
};

export type CustomerSubscription = {
  id: string;
  code: string;
  status: string;
  amount: number;
  currency: string;
  interval: string;
  intervalCount: number | null;
  startedAt: string | null;
  nextChargeAt: string | null;
  lastChargedAt: string | null;
  totalInvoicesPaid: number;
  plan: {
    id: string;
    name: string;
    code: string;
  };
  paymentSource: CustomerPaymentSource | null;
};

export type CustomerDetail = {
  customer: Customer;
  summary: {
    lifetimeValue: number;
    currency: string;
    activeSubscriptions: number;
    earliestInvoicePaidAt: string | null;
    dateJoined: string;
    totalPaidInvoices: number;
    totalSubscriptions: number;
    totalPaymentSources: number;
  };
  subscriptions: CustomerSubscription[];
  paymentSources: CustomerPaymentSource[];
};
