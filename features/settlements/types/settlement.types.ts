export type SettlementPayoutStatus =
  | "queued"
  | "pending"
  | "completed"
  | "failed"
  | string;

export type SettlementPayout = {
  id: string;
  amount: number;
  currency: string;
  reference: string;
  status: SettlementPayoutStatus;
  nombaTransactionId: string | null;
  failureReason: string | null;
  processedAt: string | null;
  createdAt: string;
  settlementCount: number;
  recipientAccountId: string | null;
  isVirtual: boolean;
};

export type Settlement = {
  id: string;
  amount: number;
  currency: string;
  settlementDate: string;
  status: string;
  reference: string;
  failureReason: string | null;
  purpose: string;
  subscriptionId: string | null;
  invoiceId: string | null;
  settlementPayoutId: string | null;
  createdAt: string;
  updatedAt: string;
};

export type SettlementPayoutDetail = SettlementPayout & {
  updatedAt: string;
  settlements: Settlement[];
};

export type SettlementMetrics = {
  totalPaidOut: number;
  pendingSettlementAmount: number;
  pendingSettlementTransactionCount: number;
  lastPaidOutDate: string | null;
  currency: string;
};

export type SettlementPayoutsResponse = {
  data: SettlementPayout[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  metrics: SettlementMetrics;
};

export type SettlementFilters = {
  page: number;
  limit: number;
  search?: string;
  status?: string;
  from?: string;
  to?: string;
};
