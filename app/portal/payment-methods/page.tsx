"use client";

import { useState } from "react";
import { toast } from "sonner";
import { RiBankCardLine, RiBankLine, RiForbidLine, RiInboxLine, RiRefreshLine } from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { DetailSidebar } from "@/components/ui/detail-sidebar";
import { PaymentSourceDetails, PaymentSourceSummary } from "@/features/payment-sources/components/payment-source-details";
import type { CustomerPaymentSource } from "@/features/customers/types/customer.types";
import {
  useDisablePortalPaymentSource,
  useInitiatePortalCardUpdate,
  usePortalPaymentSources,
} from "@/features/portal/hooks/use-portal-data";
import { ApiError } from "@/lib/api/client";

export default function PortalPaymentMethodsPage() {
  const paymentSources = usePortalPaymentSources();
  const initiateCardUpdate = useInitiatePortalCardUpdate();
  const disablePaymentSource = useDisablePortalPaymentSource();
  const [selected, setSelected] = useState<CustomerPaymentSource | null>(null);
  const [confirmCardUpdate, setConfirmCardUpdate] = useState(false);
  const [confirmDisable, setConfirmDisable] = useState(false);
  const sources = paymentSources.data?.data ?? [];

  const updateCard = async () => {
    if (!selected) return;
    try {
      const response = await initiateCardUpdate.mutateAsync(selected.id);
      setConfirmCardUpdate(false);
      window.open(response.data.checkoutLink, "_blank", "noopener,noreferrer");
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : "Unable to start card update.");
    }
  };

  const disableSelectedPaymentSource = async () => {
    if (!selected) return;
    try {
      await disablePaymentSource.mutateAsync(selected.id);
      setConfirmDisable(false);
      setSelected(null);
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : "Unable to disable payment method.");
    }
  };

  return (
    <div className="space-y-6">
      <header className="border-b border-border pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-yellow-700 dark:text-yellow-100/80">Customer portal</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Payment methods</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">Cards and direct debit mandates attached to your customer profile.</p>
      </header>

      <section className="rounded-2xl border border-border bg-surface shadow-sm dark:bg-white/[0.045]">
        {paymentSources.isLoading ? (
          <div className="h-80 animate-pulse rounded-2xl bg-surface-muted" />
        ) : sources.length ? (
          <div className="divide-y divide-border">
            {sources.map((source) => {
              const isCard = source.type === "card";
              return (
                <button
                  key={source.id}
                  type="button"
                  onClick={() => setSelected(source)}
                  className="flex w-full flex-col gap-4 p-4 text-left transition-colors hover:bg-yellow-400/[0.055] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="grid size-10 shrink-0 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 text-yellow-700 dark:text-yellow-100">
                      {isCard ? <RiBankCardLine className="size-5" aria-hidden /> : <RiBankLine className="size-5" aria-hidden />}
                    </div>
                    <PaymentSourceSummary source={source} />
                  </div>
                  <span className="w-fit shrink-0 rounded-full border border-border bg-surface-muted px-3 py-1 text-xs font-semibold capitalize text-muted-strong">
                    {source.status}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="grid min-h-[360px] place-items-center p-8 text-center">
            <div className="max-w-sm">
              <div className="mx-auto grid size-12 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 text-yellow-700 dark:text-yellow-100">
                <RiInboxLine className="size-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground">No payment methods yet</h3>
              <p className="mt-2 text-sm leading-6 text-muted">Payment methods saved from subscription billing will appear here.</p>
            </div>
          </div>
        )}
      </section>

      <DetailSidebar
        open={Boolean(selected)}
        title={selected?.type === "card" ? "Card details" : "Bank details"}
        subtitle={selected?.id}
        onClose={() => setSelected(null)}
      >
        {selected ? (
          <div className="space-y-6">
            <PaymentSourceDetails source={selected} />

            {selected.type === "card" ? (
              <section className="rounded-2xl border border-border bg-surface-muted p-4">
                <p className="text-sm font-semibold text-foreground">Update card</p>
                <p className="mt-2 text-sm leading-6 text-red-700 dark:text-red-100">
                  This updates for all your subscriptions.
                </p>
                <Button type="button" className="mt-4" onClick={() => setConfirmCardUpdate(true)} disabled={selected.status !== "active"}>
                  <RiRefreshLine className="size-5" aria-hidden />
                  Update card
                </Button>
              </section>
            ) : null}

            <section className="border-t border-border pt-5">
              <Button
                type="button"
                variant="secondary"
                className="border-red-500/25 bg-red-500/10 text-red-700 hover:border-red-500/40 hover:bg-red-500/15 dark:text-red-100"
                onClick={() => setConfirmDisable(true)}
                disabled={selected.status !== "active"}
              >
                <RiForbidLine className="size-5" aria-hidden />
                Disable payment method
              </Button>
            </section>
          </div>
        ) : null}
      </DetailSidebar>

      <ConfirmModal
        open={confirmCardUpdate}
        title="Update this card?"
        description="We will charge NGN100 to verify the new card and refund it after the update succeeds."
        confirmLabel="Yes, continue"
        loading={initiateCardUpdate.isPending}
        onConfirm={updateCard}
        onClose={() => setConfirmCardUpdate(false)}
      />

      <ConfirmModal
        open={confirmDisable}
        title="Disable payment method?"
        description="This disables the payment method and pauses every subscription linked to it."
        confirmLabel="Disable payment method"
        loading={disablePaymentSource.isPending}
        onConfirm={disableSelectedPaymentSource}
        onClose={() => setConfirmDisable(false)}
      />
    </div>
  );
}
