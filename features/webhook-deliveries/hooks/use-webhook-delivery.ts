"use client";

import { useQuery } from "@tanstack/react-query";
import { getWebhookDelivery } from "@/features/webhook-deliveries/api/webhook-deliveries.api";

export function useWebhookDelivery(id: string | null) {
  return useQuery({
    queryKey: ["webhook-delivery", id],
    queryFn: () => getWebhookDelivery(id as string),
    enabled: Boolean(id),
  });
}
