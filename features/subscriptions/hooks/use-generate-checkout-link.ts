"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { generateSubscriptionCheckoutLink } from "@/features/subscriptions/api/subscriptions.api";

export function useGenerateCheckoutLink() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ code, sendEmail }: { code: string; sendEmail: boolean }) =>
      generateSubscriptionCheckoutLink(code, { sendEmail }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["subscriptions"] });
      queryClient.invalidateQueries({ queryKey: ["subscription"] });
    },
  });
}
