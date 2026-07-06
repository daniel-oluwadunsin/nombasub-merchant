import { apiRequest } from "@/lib/api/client";
import type {
  CreateSubscriptionPayload,
  GenerateCheckoutLinkPayload,
  GenerateCheckoutLinkResponse,
  PaginatedSubscriptions,
  Subscription,
  SubscriptionsFilters,
} from "@/features/subscriptions/types/subscription.types";

function queryString(filters: SubscriptionsFilters) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.set(key, String(value));
    }
  });
  return params.toString();
}

export function getSubscriptions(filters: SubscriptionsFilters) {
  return apiRequest<PaginatedSubscriptions>(`/v1/subscription/?${queryString(filters)}`);
}

export function getSubscription(code: string) {
  return apiRequest<Subscription>(`/v1/subscription/${code}`);
}

export function createSubscription(payload: CreateSubscriptionPayload) {
  return apiRequest<unknown>("/v1/subscription/", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function generateSubscriptionCheckoutLink(code: string, payload: GenerateCheckoutLinkPayload) {
  return apiRequest<GenerateCheckoutLinkResponse>(`/v1/subscription/${code}/checkout-link`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function cancelSubscription(code: string) {
  return apiRequest<null>(`/v1/subscription/${code}/cancel`, {
    method: "POST",
  });
}
