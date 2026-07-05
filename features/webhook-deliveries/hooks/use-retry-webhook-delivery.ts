"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { retryWebhookDelivery } from "@/features/webhook-deliveries/api/webhook-deliveries.api";

export function useRetryWebhookDelivery() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: retryWebhookDelivery,
    onSuccess: (response, id) => {
      toast.success(response.message || "Webhook retry queued successfully");
      queryClient.setQueryData(["webhook-delivery", id], response);
      queryClient.invalidateQueries({ queryKey: ["webhook-deliveries"] });
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : "Unable to retry webhook delivery");
    },
  });
}
