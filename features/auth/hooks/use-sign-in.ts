"use client";

import { useMutation } from "@tanstack/react-query";
import { signInTenant } from "@/features/auth/api/auth.api";

export function useSignIn() {
  return useMutation({
    mutationFn: signInTenant,
  });
}
