import type { CustomerPaymentSource } from "@/features/customers/types/customer.types";
import type { PlanInterval } from "@/features/plans/types/plan.types";

export type CreateSubscriptionPayload = {
  customerEmailOrCode: string;
  planCode: string;
  allowRetries: boolean;
};

export type SubscriptionStatus = "active" | "canceled" | "expired" | "attention" | "paused" | "past_due";

export type Subscription = {
  id: string;
  code: string;
  status: SubscriptionStatus | string;
  amount: number;
  currency: string;
  interval: PlanInterval | string;
  intervalCount: number | null;
  startedAt: string | null;
  cancelledAt: string | null;
  pausedAt: string | null;
  currentBillingCycleStart: string | null;
  currentBillingCycleEnd: string | null;
  latestInvoiceId: string | null;
  allowRetries: boolean;
  canGenerateCheckoutLink: boolean;
  payments: number;
  lifetimeValue: number;
  subscribedForDays: number;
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
  };
  paymentSource: CustomerPaymentSource | null;
  latestInvoice: {
    id: string;
    code: string;
    status: string;
    checkoutLink: string | null;
  } | null;
  createdAt: string;
  updatedAt: string;
};

export type SubscriptionsFilters = {
  page: number;
  limit: number;
  customer?: string;
  plan?: string;
};

export type PaginatedSubscriptions = {
  data: Subscription[];
  totalCount: number;
  page?: number;
  limit?: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

export type GenerateCheckoutLinkResponse = {
  checkoutLink: string;
};

export type GenerateCheckoutLinkPayload = {
  sendEmail: boolean;
};
