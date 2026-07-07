"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type PortalCustomer = {
  id: string;
  code: string;
  name: string | null;
  email: string;
  phoneNumber: string | null;
  externalRef: string | null;
};

export type PortalTenant = {
  id: string;
  businessName: string | null;
  accountId: string;
};

type PortalSessionState = {
  accessToken: string | null;
  expiresAt: string | null;
  tenant: PortalTenant | null;
  customer: PortalCustomer | null;
  setPortalSession: (payload: {
    accessToken: string;
    expiresAt: string | null;
    tenant: PortalTenant;
    customer: PortalCustomer;
  }) => void;
  clearPortalSession: () => void;
};

export const usePortalSessionStore = create<PortalSessionState>()(
  persist(
    (set) => ({
      accessToken: null,
      expiresAt: null,
      tenant: null,
      customer: null,
      setPortalSession: ({ accessToken, expiresAt, tenant, customer }) =>
        set({ accessToken, expiresAt, tenant, customer }),
      clearPortalSession: () =>
        set({ accessToken: null, expiresAt: null, tenant: null, customer: null }),
    }),
    {
      name: "nombasub-portal-session",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export function getPersistedPortalToken() {
  if (typeof window === "undefined") {
    return null;
  }

  const rawSession = window.localStorage.getItem("nombasub-portal-session");
  if (!rawSession) return null;

  try {
    const parsed = JSON.parse(rawSession) as {
      state?: { accessToken?: string | null };
    };
    return parsed.state?.accessToken ?? null;
  } catch {
    return null;
  }
}
