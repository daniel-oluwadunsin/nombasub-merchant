"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { getPersistedAuthTokens } from "@/features/auth/store/auth.store";

export function AuthRedirectGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      const { accessToken } = getPersistedAuthTokens();
      if (accessToken) {
        router.replace("/dashboard");
        return;
      }
      setReady(true);
    });
  }, [router]);

  if (!ready) {
    return null;
  }

  return children;
}
