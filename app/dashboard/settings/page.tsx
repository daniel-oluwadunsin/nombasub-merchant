"use client";

import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  RiCheckLine,
  RiEyeLine,
  RiEyeOffLine,
  RiFileCopyLine,
  RiKey2Line,
  RiLockPasswordLine,
  RiRefreshLine,
  RiShieldKeyholeLine,
} from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import {
  changeTenantPassword,
  getTenantSettings,
  rotateTenantApiKey,
  rotateTenantWebhookSecret,
  updateTenantSettings,
} from "@/features/auth/api/auth.api";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { ApiError } from "@/lib/api/client";
import { cn } from "@/lib/utils";

type SettingsTab = "credentials" | "password";

const settingsQueryKey = ["auth", "settings"];

function maskValue(value?: string | null) {
  if (!value) return "";
  return "•".repeat(Math.min(Math.max(value.length, 16), 32));
}

function mutationErrorMessage(error: unknown, fallback: string) {
  return error instanceof ApiError ? error.message : error ? fallback : null;
}

function SettingsSkeleton() {
  return (
    <div className="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-sm dark:bg-white/[0.045]">
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="space-y-2">
          <div className="h-4 w-32 rounded-full bg-surface-muted" />
          <div className="h-12 rounded-xl bg-surface-muted" />
        </div>
      ))}
    </div>
  );
}

function SecretField({
  label,
  value,
  visible,
  onToggle,
  onCopy,
  onRotate,
  rotating,
}: {
  label: string;
  value?: string | null;
  visible: boolean;
  onToggle: () => void;
  onCopy: () => void;
  onRotate: () => void;
  rotating: boolean;
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-muted-strong">{label}</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="flex h-13 min-w-0 flex-1 items-center rounded-xl border border-border bg-surface px-4 shadow-sm">
          <span className="truncate font-mono text-sm text-foreground">
            {visible ? value || "Not generated yet" : maskValue(value) || "Not generated yet"}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onToggle}
            className="grid size-12 place-items-center rounded-full border border-border text-muted transition-colors hover:border-yellow-400/40 hover:text-yellow-700 dark:hover:text-yellow-100"
            aria-label={visible ? `Hide ${label}` : `Show ${label}`}
          >
            {visible ? <RiEyeOffLine className="size-5" /> : <RiEyeLine className="size-5" />}
          </button>
          <button
            type="button"
            onClick={onCopy}
            disabled={!value}
            className="grid size-12 place-items-center rounded-full border border-border text-muted transition-colors hover:border-yellow-400/40 hover:text-yellow-700 disabled:pointer-events-none disabled:opacity-50 dark:hover:text-yellow-100"
            aria-label={`Copy ${label}`}
          >
            <RiFileCopyLine className="size-5" />
          </button>
          <Button
            type="button"
            variant="secondary"
            className="h-12 px-4"
            loading={rotating}
            onClick={onRotate}
          >
            {!rotating ? <RiRefreshLine className="size-5" aria-hidden /> : null}
            Rotate
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  const queryClient = useQueryClient();
  const updateTenant = useAuthStore((state) => state.updateTenant);
  const [activeTab, setActiveTab] = useState<SettingsTab>("credentials");
  const [businessNameEdit, setBusinessNameEdit] = useState<string | null>(null);
  const [webhookUrlEdit, setWebhookUrlEdit] = useState<string | null>(null);
  const [apiKeyVisible, setApiKeyVisible] = useState(false);
  const [webhookSecretVisible, setWebhookSecretVisible] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const settingsQuery = useQuery({
    queryKey: settingsQueryKey,
    queryFn: getTenantSettings,
  });
  const settings = settingsQuery.data?.data;

  const dirty = useMemo(() => {
    if (!settings) return false;
    if (businessNameEdit === null && webhookUrlEdit === null) return false;
    return (
      (businessNameEdit ?? settings.businessName ?? "").trim() !== (settings.businessName ?? "") ||
      (webhookUrlEdit ?? settings.webhookUrl ?? "").trim() !== (settings.webhookUrl ?? "")
    );
  }, [businessNameEdit, settings, webhookUrlEdit]);

  const updateSettings = useMutation({
    mutationFn: updateTenantSettings,
    onSuccess: (response) => {
      queryClient.setQueryData(settingsQueryKey, response);
      updateTenant({
        accountId: response.data.accountId,
        businessName: response.data.businessName ?? undefined,
      });
      setBusinessNameEdit(null);
      setWebhookUrlEdit(null);
    },
  });

  const rotateApiKey = useMutation({
    mutationFn: rotateTenantApiKey,
    onSuccess: (response) => queryClient.setQueryData(settingsQueryKey, response),
  });

  const rotateWebhookSecret = useMutation({
    mutationFn: rotateTenantWebhookSecret,
    onSuccess: (response) => queryClient.setQueryData(settingsQueryKey, response),
  });

  const changePassword = useMutation({
    mutationFn: changeTenantPassword,
    onSuccess: () => {
      setOldPassword("");
      setNewPassword("");
    },
  });

  const copyValue = async (key: string, value?: string | null) => {
    if (!value) return;
    await navigator.clipboard.writeText(value);
    setCopied(key);
    window.setTimeout(() => setCopied(null), 1800);
  };

  const handleSave = () => {
    updateSettings.mutate({
      businessName: (businessNameEdit ?? settings?.businessName ?? "").trim(),
      webhookUrl: (webhookUrlEdit ?? settings?.webhookUrl ?? "").trim(),
    });
  };

  const settingsError = mutationErrorMessage(
    updateSettings.error || rotateApiKey.error || rotateWebhookSecret.error || settingsQuery.error,
    "Unable to update settings right now.",
  );
  const passwordError = mutationErrorMessage(changePassword.error, "Unable to change password right now.");

  return (
    <div className="space-y-6">
      <header className="border-b border-border pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-yellow-700 dark:text-yellow-100/80">
          Merchant settings
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Settings
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          Manage merchant profile details, API credentials, webhook security, and password access.
        </p>
      </header>

      <div className="inline-flex rounded-full border border-border bg-surface-muted p-1">
        {[
          ["credentials", "Business & API"] as const,
          ["password", "Password"] as const,
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => setActiveTab(value)}
            className={cn(
              "h-10 rounded-full px-4 text-sm font-medium text-muted transition-colors",
              activeTab === value && "bg-background text-foreground shadow-sm",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {activeTab === "credentials" ? (
        settingsQuery.isLoading ? (
          <SettingsSkeleton />
        ) : (
          <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm dark:bg-white/[0.045]">
            <div className="mb-6 flex items-center gap-3">
              <div className="grid size-11 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 text-yellow-700 dark:border-yellow-200/25 dark:text-yellow-100">
                <RiShieldKeyholeLine className="size-5" aria-hidden />
              </div>
              <div>
                <h2 className="text-lg font-semibold tracking-tight text-foreground">Business & API</h2>
                <p className="text-sm text-muted">Update merchant details and manage sensitive credentials.</p>
              </div>
            </div>

            <div className="space-y-5">
              <FormError message={settingsError} />
              <Input
                label="Business Name"
                value={businessNameEdit ?? settings?.businessName ?? ""}
                onChange={(event) => setBusinessNameEdit(event.target.value)}
                placeholder="Acme Digital"
              />
              <Input
                label="Nomba Account ID"
                value={settings?.accountId ?? ""}
                readOnly
                className="cursor-not-allowed"
              />
              <SecretField
                label="API Key"
                value={settings?.apiKey}
                visible={apiKeyVisible}
                onToggle={() => setApiKeyVisible((value) => !value)}
                onCopy={() => copyValue("apiKey", settings?.apiKey)}
                onRotate={() => rotateApiKey.mutate()}
                rotating={rotateApiKey.isPending}
              />
              {copied === "apiKey" ? (
                <p className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-300">
                  <RiCheckLine className="size-4" aria-hidden />
                  API key copied
                </p>
              ) : null}
              <SecretField
                label="Webhook Secret"
                value={settings?.webhookSecret}
                visible={webhookSecretVisible}
                onToggle={() => setWebhookSecretVisible((value) => !value)}
                onCopy={() => copyValue("webhookSecret", settings?.webhookSecret)}
                onRotate={() => rotateWebhookSecret.mutate()}
                rotating={rotateWebhookSecret.isPending}
              />
              {copied === "webhookSecret" ? (
                <p className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-300">
                  <RiCheckLine className="size-4" aria-hidden />
                  Webhook secret copied
                </p>
              ) : null}
              <Input
                label="Webhook URL"
                value={webhookUrlEdit ?? settings?.webhookUrl ?? ""}
                onChange={(event) => setWebhookUrlEdit(event.target.value)}
                placeholder="https://merchant.com/webhooks/nombasub"
              />
              <div className="flex justify-end border-t border-border pt-5">
                <Button
                  type="button"
                  loading={updateSettings.isPending}
                  disabled={!dirty}
                  onClick={handleSave}
                >
                  Save changes
                </Button>
              </div>
            </div>
          </section>
        )
      ) : (
        <section className="max-w-xl rounded-2xl border border-border bg-surface p-5 shadow-sm dark:bg-white/[0.045]">
          <div className="mb-6 flex items-center gap-3">
            <div className="grid size-11 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 text-yellow-700 dark:border-yellow-200/25 dark:text-yellow-100">
              <RiLockPasswordLine className="size-5" aria-hidden />
            </div>
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-foreground">Change password</h2>
              <p className="text-sm text-muted">Confirm your old password before setting a new one.</p>
            </div>
          </div>
          <form
            className="space-y-5"
            onSubmit={(event) => {
              event.preventDefault();
              changePassword.mutate({ oldPassword, newPassword });
            }}
          >
            <FormError message={passwordError} />
            <PasswordInput
              label="Old Password"
              value={oldPassword}
              onChange={(event) => setOldPassword(event.target.value)}
              autoComplete="current-password"
            />
            <PasswordInput
              label="New Password"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              autoComplete="new-password"
            />
            {changePassword.isSuccess ? (
              <p className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-300">
                <RiCheckLine className="size-4" aria-hidden />
                Password changed successfully
              </p>
            ) : null}
            <div className="flex justify-end border-t border-border pt-5">
              <Button
                type="submit"
                loading={changePassword.isPending}
                disabled={!oldPassword || !newPassword}
              >
                <RiKey2Line className="size-5" aria-hidden />
                Change password
              </Button>
            </div>
          </form>
        </section>
      )}
    </div>
  );
}
