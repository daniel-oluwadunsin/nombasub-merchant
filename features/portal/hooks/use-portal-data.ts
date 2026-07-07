"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  cancelPortalSubscription,
  disablePortalPaymentSource,
  getPortalAnalytics,
  getPortalInvoices,
  getPortalInvoice,
  getPortalPaymentSources,
  getPortalRefunds,
  getPortalSubscription,
  getPortalSubscriptions,
  initiatePortalCardUpdate,
  retryPortalInvoicePayment,
  updatePortalSubscriptionPaymentMethod,
  updatePortalProfile,
} from "@/features/portal/api/portal.api";
import { usePortalSessionStore } from "@/features/portal/store/portal-session.store";
import type { InvoicesFilters } from "@/features/invoices/types/invoice.types";
import type { RefundFilters } from "@/features/refunds/types/refund.types";
import type { SubscriptionsFilters } from "@/features/subscriptions/types/subscription.types";

export function usePortalAnalytics() {
  return useQuery({
    queryKey: ["portal-analytics"],
    queryFn: getPortalAnalytics,
  });
}

export function useUpdatePortalProfile() {
  const queryClient = useQueryClient();
  const accessToken = usePortalSessionStore((state) => state.accessToken);
  const expiresAt = usePortalSessionStore((state) => state.expiresAt);
  const setPortalSession = usePortalSessionStore((state) => state.setPortalSession);

  return useMutation({
    mutationFn: updatePortalProfile,
    onSuccess: async (response) => {
      if (accessToken) {
        setPortalSession({
          accessToken,
          expiresAt,
          tenant: response.data.tenant,
          customer: response.data.customer,
        });
      }
      await queryClient.invalidateQueries({ queryKey: ["portal-session"] });
      toast.success("Profile updated successfully");
    },
  });
}

export function usePortalPaymentSources() {
  return useQuery({
    queryKey: ["portal-payment-sources"],
    queryFn: getPortalPaymentSources,
  });
}

export function useInitiatePortalCardUpdate() {
  return useMutation({
    mutationFn: initiatePortalCardUpdate,
  });
}

export function useDisablePortalPaymentSource() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: disablePortalPaymentSource,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["portal-payment-sources"] });
      await queryClient.invalidateQueries({ queryKey: ["portal-subscriptions"] });
      await queryClient.invalidateQueries({ queryKey: ["portal-subscription"] });
      await queryClient.invalidateQueries({ queryKey: ["portal-analytics"] });
      toast.success("Payment method disabled successfully");
    },
  });
}

export function usePortalSubscriptions(filters: SubscriptionsFilters) {
  return useQuery({
    queryKey: ["portal-subscriptions", filters],
    queryFn: () => getPortalSubscriptions(filters),
  });
}

export function usePortalSubscription(idOrCode: string | null) {
  return useQuery({
    queryKey: ["portal-subscription", idOrCode],
    queryFn: () => getPortalSubscription(idOrCode ?? ""),
    enabled: Boolean(idOrCode),
  });
}

export function useCancelPortalSubscription() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: cancelPortalSubscription,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["portal-subscriptions"] });
      await queryClient.invalidateQueries({ queryKey: ["portal-subscription"] });
      await queryClient.invalidateQueries({ queryKey: ["portal-analytics"] });
      toast.success("Subscription canceled successfully");
    },
  });
}

export function useUpdatePortalSubscriptionPaymentMethod() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ idOrCode, paymentSourceId }: { idOrCode: string; paymentSourceId: string }) =>
      updatePortalSubscriptionPaymentMethod(idOrCode, { paymentSourceId }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["portal-subscriptions"] });
      await queryClient.invalidateQueries({ queryKey: ["portal-subscription"] });
      await queryClient.invalidateQueries({ queryKey: ["portal-analytics"] });
      toast.success("Payment method updated successfully");
    },
  });
}

export function usePortalInvoices(filters: InvoicesFilters) {
  return useQuery({
    queryKey: ["portal-invoices", filters],
    queryFn: () => getPortalInvoices(filters),
  });
}

export function usePortalInvoice(idOrCode: string | null) {
  return useQuery({
    queryKey: ["portal-invoice", idOrCode],
    queryFn: () => getPortalInvoice(idOrCode ?? ""),
    enabled: Boolean(idOrCode),
  });
}

export function useRetryPortalInvoicePayment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: retryPortalInvoicePayment,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["portal-invoices"] });
      await queryClient.invalidateQueries({ queryKey: ["portal-analytics"] });
      toast.success("Invoice payment retry initiated");
    },
  });
}

export function usePortalRefunds(filters: RefundFilters) {
  return useQuery({
    queryKey: ["portal-refunds", filters],
    queryFn: () => getPortalRefunds(filters),
  });
}
