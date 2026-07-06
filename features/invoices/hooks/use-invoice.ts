"use client";

import { useQuery } from "@tanstack/react-query";
import { getInvoice } from "@/features/invoices/api/invoices.api";

export function useInvoice(idOrCode: string | null) {
  return useQuery({
    queryKey: ["invoice", idOrCode],
    queryFn: () => getInvoice(idOrCode as string),
    enabled: Boolean(idOrCode),
    staleTime: 30_000,
  });
}
