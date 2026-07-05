"use client";

import { useMutation } from "@tanstack/react-query";
import { signUpTenant } from "@/features/auth/api/auth.api";

export function useSignUp() {
  return useMutation({
    mutationFn: signUpTenant,
  });
}
