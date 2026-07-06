"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cancelSubscription } from "@/features/subscriptions/api/subscriptions.api";

export function useCancelSubscription() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelSubscription,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["subscriptions"] });
      queryClient.invalidateQueries({ queryKey: ["subscription"] });
    },
  });
}
