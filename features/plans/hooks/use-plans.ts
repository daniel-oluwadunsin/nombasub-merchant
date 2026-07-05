"use client";

import { useQuery } from "@tanstack/react-query";
import { getPlans } from "@/features/plans/api/plans.api";
import type { PlansFilters } from "@/features/plans/types/plan.types";

export function usePlans(filters: PlansFilters) {
  return useQuery({
    queryKey: ["plans", filters],
    queryFn: () => getPlans(filters),
    placeholderData: (previous) => previous,
    staleTime: 30_000,
  });
}
