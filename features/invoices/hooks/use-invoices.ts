"use client";

import { useQuery } from "@tanstack/react-query";
import { getInvoices } from "@/features/invoices/api/invoices.api";
import type { InvoicesFilters } from "@/features/invoices/types/invoice.types";

export function useInvoices(filters: InvoicesFilters) {
  return useQuery({
    queryKey: ["invoices", filters],
    queryFn: () => getInvoices(filters),
    placeholderData: (previous) => previous,
    staleTime: 30_000,
  });
}
