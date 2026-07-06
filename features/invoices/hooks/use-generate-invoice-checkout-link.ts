"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { generateInvoiceCheckoutLink } from "@/features/invoices/api/invoices.api";

export function useGenerateInvoiceCheckoutLink() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ idOrCode, sendEmail }: { idOrCode: string; sendEmail: boolean }) =>
      generateInvoiceCheckoutLink(idOrCode, { sendEmail }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["invoices"] });
      queryClient.invalidateQueries({ queryKey: ["invoice"] });
    },
  });
}
