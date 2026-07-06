export type RefundCard = {
  type: string;
  pan: string | null;
  last4Digits: string | null;
  currency: string | null;
  expiryMonth: string | null;
  expiryYear: string | null;
};

export type RefundBank = {
  bankName: string | null;
  bankCode: string | null;
  last4: string | null;
  mandateId: string | null;
  accountName: string | null;
  accountNumber: string | null;
};

export type RefundInvoice = {
  id: string;
  code: string;
  status: string;
  amountDue: number;
  amountPaid: number;
  amountRemaining: number;
  currency: string;
  paidAt: string | null;
  refundedAt: string | null;
  createdAt: string;
};

export type Refund = {
  id: string;
  paymentId: string | null;
  invoiceId: string | null;
  nombaTransactionId: string | null;
  amount: number;
  currency: string;
  reason: string | null;
  initiatedAt: string;
  etaFrom: string;
  etaTo: string;
  metadata: Record<string, unknown> | null;
  card?: RefundCard | null;
  bank?: RefundBank | null;
  createdAt: string;
  updatedAt: string;
  invoice: RefundInvoice | null;
};

export type RefundsResponse = {
  data: Refund[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type RefundFilters = {
  page: number;
  limit: number;
  search?: string;
  from?: string;
  to?: string;
};
