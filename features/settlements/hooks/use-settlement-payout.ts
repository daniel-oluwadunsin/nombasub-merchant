"use client";

import { useQuery } from "@tanstack/react-query";
import { getSettlementPayout } from "@/features/settlements/api/settlements.api";

export function useSettlementPayout(id: string | null) {
  return useQuery({
    queryKey: ["settlement-payout", id],
    queryFn: () => getSettlementPayout(id as string),
    enabled: Boolean(id),
  });
}
