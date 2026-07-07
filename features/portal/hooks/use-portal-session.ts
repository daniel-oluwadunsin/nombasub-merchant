"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import {
  getPortalSession,
  initiatePortalSession,
  verifyPortalSession,
} from "@/features/portal/api/portal.api";

export function useInitiatePortalSession() {
  return useMutation({
    mutationFn: initiatePortalSession,
  });
}

export function useVerifyPortalSession() {
  return useMutation({
    mutationFn: verifyPortalSession,
  });
}

export function usePortalSession(enabled: boolean) {
  return useQuery({
    queryKey: ["portal-session"],
    queryFn: getPortalSession,
    enabled,
    retry: false,
    staleTime: 30_000,
  });
}
