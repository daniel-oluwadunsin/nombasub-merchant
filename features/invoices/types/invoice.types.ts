import type { Refund } from "@/features/refunds/types/refund.types";

export type InvoiceStatus = "draft" | "open" | "paid" | "failed" | "refunded";

export type InvoiceCardSource = {
  type: string | null;
  pan: string | null;
  last4Digits: string | null;
  currency: string | null;
  expiryMonth: string | null;
  expiryYear: string | null;
};

export type InvoiceBankSource = {
  bankName: string | null;
  bankCode: string | null;
  last4: string | null;
  mandateId: string | null;
  accountName: string | null;
  accountNumber: string | null;
};

export type InvoicePaymentSource = {
  id: string;
  type: "card" | "bank" | string;
  status: string;
  createdAt: string;
  card?: InvoiceCardSource | null;
  bank?: InvoiceBankSource | null;
  expiresSoon: boolean;
  expirationMailSent: boolean;
};

export type Invoice = {
  id: string;
  code: string;
  status: InvoiceStatus | string;
  amountDue: number;
  amountPaid: number;
  amountRemaining: number;
  currency: string;
  billingPeriodStart: string | null;
  billingPeriodEnd: string | null;
  dueAt: string | null;
  paidAt: string | null;
  failedAt: string | null;
  refundedAt: string | null;
  checkoutLink: string | null;
  failureReason: string | null;
  canBeRefunded: boolean;
  plan: {
    id: string;
    name: string;
    code: string;
  };
  customer: {
    id: string;
    code: string;
    name: string | null;
    email: string;
    phoneNumber: string | null;
    externalRef: string | null;
    createdAt: string;
    updatedAt: string;
  };
  subscription: {
    id: string;
    code: string;
  };
  paymentIntent: {
    id: string;
    code: string;
    status: string;
    providerTransactionId: string | null;
    providerTransactionReference: string | null;
    paymentSource: InvoicePaymentSource | null;
  } | null;
  refund: Refund | null;
  createdAt: string;
  updatedAt: string;
};

export type InvoicesFilters = {
  page: number;
  limit: number;
  search?: string;
  status?: string;
};

export type PaginatedInvoices = {
  data: Invoice[];
  totalCount: number;
  page?: number;
  limit?: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

export type GenerateInvoiceCheckoutLinkPayload = {
  sendEmail: boolean;
};

export type GenerateInvoiceCheckoutLinkResponse = {
  checkoutLink: string;
  sent: boolean;
};
