"use client";

import { useQuery } from "@tanstack/react-query";
import { getPlan } from "@/features/plans/api/plans.api";

export function usePlan(planCode: string | null) {
  return useQuery({
    queryKey: ["plan", planCode],
    queryFn: () => getPlan(planCode as string),
    enabled: Boolean(planCode),
  });
}
