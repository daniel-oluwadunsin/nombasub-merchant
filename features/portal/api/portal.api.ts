import { apiRequest } from "@/lib/api/client";
import { getPersistedPortalToken } from "@/features/portal/store/portal-session.store";
import type { CustomerPaymentSource } from "@/features/customers/types/customer.types";
import type { Invoice, InvoicesFilters, PaginatedInvoices } from "@/features/invoices/types/invoice.types";
import type { RefundFilters, RefundsResponse } from "@/features/refunds/types/refund.types";
import type { PaginatedSubscriptions, Subscription, SubscriptionsFilters } from "@/features/subscriptions/types/subscription.types";

export type PortalSessionResponse = {
  accessToken: string;
  expiresAt: string | null;
  tenant: {
    id: string;
    businessName: string | null;
    accountId: string;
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
};

export type PortalSessionInitiatedResponse = {
  sessionId: string;
  customerEmail: string;
  codeExpiresAt: string | null;
};

export type PortalAnalytics = {
  currency: string;
  totalSubscriptions: number;
  activeSubscriptions: number;
  totalCards: number;
  totalDirectDebits: number;
  totalSpent: number;
  amountSpentTrend: Array<{ date: string; amount: number }>;
  subscriptionStatusData: Array<{ label: string; count: number }>;
  paymentSourceData: Array<{ label: string; count: number }>;
};

export type PortalCardUpdateResponse = {
  checkoutLink: string;
};

function portalHeaders() {
  const token = getPersistedPortalToken();
  return token ? { Authorization: `Bearer ${token}` } : undefined;
}

function queryString(filters: Record<string, string | number | undefined>) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.set(key, String(value));
    }
  });
  return params.toString();
}

export function initiatePortalSession(payload: { tenantId: string; customerId: string }) {
  return apiRequest<PortalSessionInitiatedResponse>("/portal/session/initiate", {
    method: "POST",
    auth: false,
    body: JSON.stringify(payload),
  });
}

export function verifyPortalSession(payload: { tenantId: string; customerId: string; code: string }) {
  return apiRequest<PortalSessionResponse>("/portal/session/verify", {
    method: "POST",
    auth: false,
    body: JSON.stringify(payload),
  });
}

export function getPortalSession() {
  return apiRequest<PortalSessionResponse>("/portal/me", {
    auth: false,
    headers: portalHeaders(),
  });
}

export function updatePortalProfile(payload: { name?: string; phoneNumber?: string }) {
  return apiRequest<PortalSessionResponse>("/portal/profile", {
    method: "PATCH",
    auth: false,
    headers: portalHeaders(),
    body: JSON.stringify(payload),
  });
}

export function getPortalAnalytics() {
  return apiRequest<PortalAnalytics>("/portal/analytics", {
    auth: false,
    headers: portalHeaders(),
  });
}

export function getPortalPaymentSources() {
  return apiRequest<CustomerPaymentSource[]>("/portal/payment-sources", {
    auth: false,
    headers: portalHeaders(),
  });
}

export function initiatePortalCardUpdate(paymentSourceId: string) {
  return apiRequest<PortalCardUpdateResponse>(`/portal/payment-sources/${paymentSourceId}/card-update`, {
    method: "POST",
    auth: false,
    headers: portalHeaders(),
  });
}

export function disablePortalPaymentSource(paymentSourceId: string) {
  return apiRequest<null>(`/portal/payment-sources/${paymentSourceId}/disable`, {
    method: "POST",
    auth: false,
    headers: portalHeaders(),
  });
}

export function getPortalSubscriptions(filters: SubscriptionsFilters) {
  return apiRequest<PaginatedSubscriptions>(`/portal/subscriptions?${queryString(filters)}`, {
    auth: false,
    headers: portalHeaders(),
  });
}

export function getPortalSubscription(idOrCode: string) {
  return apiRequest<Subscription>(`/portal/subscriptions/${idOrCode}`, {
    auth: false,
    headers: portalHeaders(),
  });
}

export function cancelPortalSubscription(idOrCode: string) {
  return apiRequest<null>(`/portal/subscriptions/${idOrCode}/cancel`, {
    method: "POST",
    auth: false,
    headers: portalHeaders(),
  });
}

export function updatePortalSubscriptionPaymentMethod(idOrCode: string, payload: { paymentSourceId: string }) {
  return apiRequest<Subscription>(`/portal/subscriptions/${idOrCode}/payment-method`, {
    method: "PATCH",
    auth: false,
    headers: portalHeaders(),
    body: JSON.stringify(payload),
  });
}

export function getPortalInvoices(filters: InvoicesFilters) {
  return apiRequest<PaginatedInvoices>(`/portal/invoices?${queryString(filters)}`, {
    auth: false,
    headers: portalHeaders(),
  });
}

export function getPortalInvoice(idOrCode: string) {
  return apiRequest<Invoice>(`/portal/invoices/${idOrCode}`, {
    auth: false,
    headers: portalHeaders(),
  });
}

export function retryPortalInvoicePayment(idOrCode: string) {
  return apiRequest<Invoice>(`/portal/invoices/${idOrCode}/retry`, {
    method: "POST",
    auth: false,
    headers: portalHeaders(),
  });
}

export function getPortalRefunds(filters: RefundFilters) {
  return apiRequest<RefundsResponse>(`/portal/refunds?${queryString(filters)}`, {
    auth: false,
    headers: portalHeaders(),
  });
}
