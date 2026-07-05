"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type TenantSession = {
  accountId: string;
  businessName?: string;
};

type AuthState = {
  tenant: TenantSession | null;
  accessToken: string | null;
  expiresAt: string | null;
  isAuthenticated: boolean;
  setAuth: (payload: {
    tenant: TenantSession;
    accessToken: string;
    expiresAt?: string | null;
  }) => void;
  updateTenant: (tenant: Partial<TenantSession>) => void;
  clearAuth: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      tenant: null,
      accessToken: null,
      expiresAt: null,
      isAuthenticated: false,
      setAuth: ({ tenant, accessToken, expiresAt = null }) =>
        set({
          tenant,
          accessToken,
          expiresAt,
          isAuthenticated: Boolean(accessToken),
        }),
      updateTenant: (tenant) =>
        set((state) => ({
          tenant: state.tenant ? { ...state.tenant, ...tenant } : state.tenant,
        })),
      clearAuth: () =>
        set({
          tenant: null,
          accessToken: null,
          expiresAt: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: "nombasub-auth-session",
      storage: createJSONStorage(() => localStorage),
      partialize: ({ tenant, accessToken, expiresAt, isAuthenticated }) => ({
        tenant,
        accessToken,
        expiresAt,
        isAuthenticated,
      }),
    },
  ),
);

export function getPersistedAuthTokens() {
  if (typeof window === "undefined") {
    return { accessToken: null };
  }

  const rawSession = window.localStorage.getItem("nombasub-auth-session");
  if (!rawSession) {
    return { accessToken: null };
  }

  try {
    const parsed = JSON.parse(rawSession) as {
      state?: { accessToken?: string | null };
    };

    return {
      accessToken: parsed.state?.accessToken ?? null,
    };
  } catch {
    return { accessToken: null };
  }
}
