import { apiRequest } from "@/lib/api/client";
import type {
  WebhookDeliveryDetail,
  WebhookDeliveryFilters,
  WebhookDeliveryListResponse,
} from "@/features/webhook-deliveries/types/webhook-delivery.types";

function queryString(filters: WebhookDeliveryFilters) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.set(key, String(value));
    }
  });
  return params.toString();
}

export function getWebhookDeliveries(filters: WebhookDeliveryFilters) {
  return apiRequest<WebhookDeliveryListResponse>(
    `/v1/webhook-deliveries/?${queryString(filters)}`,
  );
}

export function getWebhookDelivery(id: string) {
  return apiRequest<WebhookDeliveryDetail>(`/v1/webhook-deliveries/${id}`);
}

export function retryWebhookDelivery(id: string) {
  return apiRequest<WebhookDeliveryDetail>(`/v1/webhook-deliveries/${id}/retry`, {
    method: "POST",
  });
}
