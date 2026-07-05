"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { remindCardExpiry } from "@/features/customers/api/customers.api";

export function useRemindCardExpiry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      emailOrCode,
      paymentSourceId,
    }: {
      emailOrCode: string;
      paymentSourceId: string;
    }) => remindCardExpiry(emailOrCode, paymentSourceId),
    onSuccess: (_response, variables) => {
      toast.success("Card expiry reminder sent");
      queryClient.invalidateQueries({
        queryKey: ["customer", variables.emailOrCode],
      });
    },
    onError: (error) => {
      toast.error(
        error instanceof Error ? error.message : "Unable to queue reminder",
      );
    },
  });
}
