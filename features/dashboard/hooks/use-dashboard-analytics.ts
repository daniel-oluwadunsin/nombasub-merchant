"use client";

import { useQuery } from "@tanstack/react-query";
import {
  getDashboardAnalytics,
  type DashboardAnalyticsFilters,
} from "@/features/dashboard/api/dashboard.api";

export function useDashboardAnalytics(filters: DashboardAnalyticsFilters = {}) {
  return useQuery({
    queryKey: ["dashboard", "analytics", filters],
    queryFn: () => getDashboardAnalytics(filters),
    staleTime: 60_000,
  });
}
