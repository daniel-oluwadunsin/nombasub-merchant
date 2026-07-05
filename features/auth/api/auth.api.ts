import { apiRequest } from "@/lib/api/client";
import type {
  SignInInput,
  SignUpInput,
} from "@/features/auth/schemas/auth.schema";

export type LoginTenantResponse = {
  accessToken: string;
  expiresAt: string;
  tenant?: {
    accountId: string;
    businessName?: string;
  };
};

export type TenantSettingsResponse = {
  businessName?: string | null;
  accountId: string;
  apiKey: string;
  webhookUrl?: string | null;
  webhookSecret?: string | null;
};

export type UpdateTenantSettingsPayload = {
  businessName?: string;
  webhookUrl?: string;
};

export type ChangePasswordPayload = {
  oldPassword: string;
  newPassword: string;
};

export function signUpTenant(payload: SignUpInput) {
  return apiRequest<unknown>("/auth/register", {
    method: "POST",
    auth: false,
    body: JSON.stringify(payload),
  });
}

export function signInTenant(payload: SignInInput) {
  return apiRequest<LoginTenantResponse>("/auth/login", {
    method: "POST",
    auth: false,
    body: JSON.stringify(payload),
  });
}

export function signOutTenant() {
  return apiRequest<unknown>("/auth/sign-out", {
    method: "POST",
  });
}

export function getTenantSettings() {
  return apiRequest<TenantSettingsResponse>("/auth/settings");
}

export function updateTenantSettings(payload: UpdateTenantSettingsPayload) {
  return apiRequest<TenantSettingsResponse>("/auth/settings", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function rotateTenantApiKey() {
  return apiRequest<TenantSettingsResponse>("/auth/api-key/rotate", {
    method: "POST",
  });
}

export function rotateTenantWebhookSecret() {
  return apiRequest<TenantSettingsResponse>("/auth/webhook-secret/rotate", {
    method: "POST",
  });
}

export function changeTenantPassword(payload: ChangePasswordPayload) {
  return apiRequest<unknown>("/auth/change-password", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
