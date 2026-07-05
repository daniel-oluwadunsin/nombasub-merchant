"use client";

import { useQuery } from "@tanstack/react-query";
import { getSettlementPayouts } from "@/features/settlements/api/settlements.api";
import type { SettlementFilters } from "@/features/settlements/types/settlement.types";

export function useSettlementPayouts(filters: SettlementFilters) {
  return useQuery({
    queryKey: ["settlement-payouts", filters],
    queryFn: () => getSettlementPayouts(filters),
    placeholderData: (previous) => previous,
    staleTime: 30_000,
  });
}
