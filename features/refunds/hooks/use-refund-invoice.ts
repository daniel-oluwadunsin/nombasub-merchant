"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { refundInvoice } from "@/features/refunds/api/refunds.api";

export function useRefundInvoice() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: refundInvoice,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["invoices"] });
      queryClient.invalidateQueries({ queryKey: ["invoice"] });
      queryClient.invalidateQueries({ queryKey: ["refunds"] });
    },
  });
}
