"use client";

import { useQuery } from "@tanstack/react-query";
import { getSubscriptions } from "@/features/subscriptions/api/subscriptions.api";
import type { SubscriptionsFilters } from "@/features/subscriptions/types/subscription.types";

export function useSubscriptions(filters: SubscriptionsFilters) {
  return useQuery({
    queryKey: ["subscriptions", filters],
    queryFn: () => getSubscriptions(filters),
    placeholderData: (previous) => previous,
    staleTime: 30_000,
  });
}
