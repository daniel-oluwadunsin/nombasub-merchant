"use client";

import { useQuery } from "@tanstack/react-query";
import { getCustomer } from "@/features/customers/api/customers.api";

export function useCustomer(emailOrCode: string | null) {
  return useQuery({
    queryKey: ["customer", emailOrCode],
    queryFn: () => getCustomer(emailOrCode as string),
    enabled: Boolean(emailOrCode),
  });
}
