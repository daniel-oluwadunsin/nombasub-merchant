"use client";

import { useMutation } from "@tanstack/react-query";
import { signOutTenant } from "@/features/auth/api/auth.api";

export function useSignOut() {
  return useMutation({
    mutationFn: signOutTenant,
  });
}
