"use client";

import { useEffect, useState } from "react";
import { RiPhoneLine, RiUserLine } from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";
import { Input } from "@/components/ui/input";
import { useUpdatePortalProfile } from "@/features/portal/hooks/use-portal-data";
import { usePortalSession } from "@/features/portal/hooks/use-portal-session";
import { getPersistedPortalToken } from "@/features/portal/store/portal-session.store";
import { ApiError } from "@/lib/api/client";

export default function PortalProfilePage() {
  const [hasToken] = useState(() => typeof window !== "undefined" && Boolean(getPersistedPortalToken()));
  const session = usePortalSession(hasToken);
  const updateProfile = useUpdatePortalProfile();
  const customer = session.data?.data.customer;
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  useEffect(() => {
    if (!customer) return;
    queueMicrotask(() => {
      setName(customer.name ?? "");
      setPhoneNumber(customer.phoneNumber ?? "");
    });
  }, [customer]);

  const errorMessage =
    updateProfile.error instanceof ApiError
      ? updateProfile.error.message
      : updateProfile.error
        ? "Unable to update profile."
        : null;

  return (
    <div className="space-y-6">
      <header className="border-b border-border pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-yellow-700 dark:text-yellow-100/80">Customer portal</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Profile</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">Update the customer details your merchant has on file.</p>
      </header>

      <section className="max-w-2xl rounded-2xl border border-border bg-surface p-5 shadow-sm dark:bg-white/[0.045]">
        <FormError message={errorMessage} />
        <div className="mt-1 space-y-5">
          <Input label="Name" value={name} onChange={(event) => setName(event.target.value)} icon={<RiUserLine className="size-5" aria-hidden />} disabled={session.isLoading || updateProfile.isPending} />
          <Input label="Phone number" value={phoneNumber} onChange={(event) => setPhoneNumber(event.target.value)} icon={<RiPhoneLine className="size-5" aria-hidden />} disabled={session.isLoading || updateProfile.isPending} />
          <div className="flex justify-end">
            <Button
              type="button"
              loading={updateProfile.isPending}
              disabled={session.isLoading}
              onClick={() => updateProfile.mutate({ name: name.trim(), phoneNumber: phoneNumber.trim() })}
            >
              Save changes
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
