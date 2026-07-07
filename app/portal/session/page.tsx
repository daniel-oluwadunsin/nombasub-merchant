"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { RiMailSendLine, RiShieldKeyholeLine } from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";
import { Input } from "@/components/ui/input";
import { AuthCard } from "@/features/auth/components/auth-card";
import { AuthShell } from "@/features/auth/components/auth-shell";
import {
  useInitiatePortalSession,
  usePortalSession,
  useVerifyPortalSession,
} from "@/features/portal/hooks/use-portal-session";
import {
  getPersistedPortalToken,
  usePortalSessionStore,
} from "@/features/portal/store/portal-session.store";
import { ApiError } from "@/lib/api/client";

function PortalSessionContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tenantId = searchParams.get("tenant_id") ?? "";
  const customerId = searchParams.get("customer_id") ?? "";
  const [code, setCode] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [maskedEmail, setMaskedEmail] = useState("");
  const initiate = useInitiatePortalSession();
  const verify = useVerifyPortalSession();
  const setPortalSession = usePortalSessionStore((state) => state.setPortalSession);
  const clearPortalSession = usePortalSessionStore((state) => state.clearPortalSession);
  const [hasExistingToken, setHasExistingToken] = useState(
    () => typeof window !== "undefined" && Boolean(getPersistedPortalToken()),
  );
  const existingSession = usePortalSession(hasExistingToken);

  const missingParams = !tenantId || !customerId;
  const errorMessage = useMemo(() => {
    const error = initiate.error || verify.error;
    if (error instanceof ApiError) return error.message;
    if (error) return "Unable to continue portal sign in.";
    if (missingParams) return "This portal link is missing a tenant or customer reference.";
    return null;
  }, [initiate.error, missingParams, verify.error]);

  useEffect(() => {
    if (!hasExistingToken) return;
    if (existingSession.isSuccess) {
      router.replace("/portal");
      return;
    }
    if (existingSession.isError) {
      clearPortalSession();
      queueMicrotask(() => setHasExistingToken(false));
    }
  }, [clearPortalSession, existingSession.isError, existingSession.isSuccess, hasExistingToken, router]);

  const requestCode = async () => {
    const response = await initiate.mutateAsync({ tenantId, customerId });
    setMaskedEmail(response.data.customerEmail);
    setCodeSent(true);
    toast.success("Portal sign-in code sent");
  };

  const verifyCode = async () => {
    const response = await verify.mutateAsync({ tenantId, customerId, code });
    setPortalSession({
      accessToken: response.data.accessToken,
      expiresAt: response.data.expiresAt,
      tenant: response.data.tenant,
      customer: response.data.customer,
    });
    toast.success("Signed in to customer portal");
    router.push("/portal");
  };

  if (hasExistingToken && existingSession.isLoading) {
    return null;
  }

  return (
    <AuthShell>
      <AuthCard
        eyebrow="Customer portal"
        title="Sign in to manage your subscription"
        description="We will email a one-time code to verify access to this customer portal."
      >
        <div className="flex flex-col gap-5">
          <FormError message={errorMessage} />

          <div className="rounded-2xl border border-border bg-surface-muted p-4">
            <div className="flex items-start gap-3">
              <div className="grid size-10 shrink-0 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 text-yellow-700 dark:text-yellow-100">
                <RiShieldKeyholeLine className="size-5" aria-hidden />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Secure email verification</p>
                <p className="mt-1 text-sm leading-6 text-muted">
                  Codes expire after 10 minutes and can only be used once.
                </p>
              </div>
            </div>
          </div>

          {!codeSent ? (
            <Button type="button" loading={initiate.isPending} disabled={missingParams} onClick={requestCode}>
              {!initiate.isPending ? <RiMailSendLine className="size-5" aria-hidden /> : null}
              Send code
            </Button>
          ) : (
            <div className="space-y-5">
              <p className="text-sm leading-6 text-muted">
                Enter the 6-digit code sent to <span className="font-medium text-foreground">{maskedEmail}</span>.
              </p>
              <Input
                label="One-time code"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={code}
                onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="000000"
              />
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button type="button" variant="secondary" className="sm:flex-1" loading={initiate.isPending} onClick={requestCode}>
                  Resend code
                </Button>
                <Button type="button" className="sm:flex-1" loading={verify.isPending} disabled={code.length !== 6} onClick={verifyCode}>
                  Verify code
                </Button>
              </div>
            </div>
          )}
        </div>
      </AuthCard>
    </AuthShell>
  );
}

export default function PortalSessionPage() {
  return (
    <Suspense fallback={null}>
      <PortalSessionContent />
    </Suspense>
  );
}
