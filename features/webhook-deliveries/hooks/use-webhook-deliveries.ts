"use client";

import { useQuery } from "@tanstack/react-query";
import { getWebhookDeliveries } from "@/features/webhook-deliveries/api/webhook-deliveries.api";
import type { WebhookDeliveryFilters } from "@/features/webhook-deliveries/types/webhook-delivery.types";

export function useWebhookDeliveries(filters: WebhookDeliveryFilters) {
  return useQuery({
    queryKey: ["webhook-deliveries", filters],
    queryFn: () => getWebhookDeliveries(filters),
    placeholderData: (previous) => previous,
    staleTime: 30_000,
  });
}
