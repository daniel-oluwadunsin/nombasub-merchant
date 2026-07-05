"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { updateCustomer } from "@/features/customers/api/customers.api";
import type { CustomerPayload } from "@/features/customers/types/customer.types";

export function useUpdateCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ emailOrCode, payload }: { emailOrCode: string; payload: CustomerPayload }) =>
      updateCustomer(emailOrCode, payload),
    onSuccess: (_response, variables) => {
      toast.success("Customer updated successfully");
      queryClient.invalidateQueries({ queryKey: ["customers"] });
      queryClient.invalidateQueries({ queryKey: ["customer", variables.emailOrCode] });
    },
  });
}
