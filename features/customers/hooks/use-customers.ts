"use client";

import { useQuery } from "@tanstack/react-query";
import { getCustomers } from "@/features/customers/api/customers.api";
import type { CustomersFilters } from "@/features/customers/types/customer.types";

export function useCustomers(filters: CustomersFilters) {
  return useQuery({
    queryKey: ["customers", filters],
    queryFn: () => getCustomers(filters),
    placeholderData: (previous) => previous,
    staleTime: 30_000,
  });
}
