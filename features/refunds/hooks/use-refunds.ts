"use client";

import { useQuery } from "@tanstack/react-query";
import { getRefunds } from "@/features/refunds/api/refunds.api";
import type { RefundFilters } from "@/features/refunds/types/refund.types";

export function useRefunds(filters: RefundFilters) {
  return useQuery({
    queryKey: ["refunds", filters],
    queryFn: () => getRefunds(filters),
    placeholderData: (previous) => previous,
    staleTime: 30_000,
  });
}
