"use client";

import { useQuery } from "@tanstack/react-query";
import { getSubscription } from "@/features/subscriptions/api/subscriptions.api";

export function useSubscription(code: string | null) {
  return useQuery({
    queryKey: ["subscription", code],
    queryFn: () => getSubscription(code as string),
    enabled: Boolean(code),
    staleTime: 30_000,
  });
}
