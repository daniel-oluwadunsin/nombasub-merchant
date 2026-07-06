"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { toast } from "sonner";
import type { IconType } from "react-icons";
import {
  RiBankCardLine,
  RiCalendarLine,
  RiForbidLine,
  RiPriceTag3Line,
  RiUserLine,
} from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { DetailSidebar } from "@/components/ui/detail-sidebar";
import { PaymentSourceDetails } from "@/features/payment-sources/components/payment-source-details";
import { SubscriptionStatusBadge } from "@/features/subscriptions/components/subscription-status-badge";
import { useCancelSubscription } from "@/features/subscriptions/hooks/use-cancel-subscription";
import { useSubscription } from "@/features/subscriptions/hooks/use-subscription";
import {
  formatDateOnly,
  formatSubscribedFor,
  formatSubscriptionInterval,
  formatSubscriptionMoney,
} from "@/features/subscriptions/utils/subscription-format";
import { ApiError } from "@/lib/api/client";

function DetailRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-border py-3">
      <span className="text-sm text-muted">{label}</span>
      <span className="max-w-[65%] text-right text-sm font-medium text-foreground">
        {value}
      </span>
    </div>
  );
}

function SectionTitle({
  icon: Icon,
  children,
}: {
  icon: IconType;
  children: ReactNode;
}) {
  return (
    <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
      <Icon className="size-4 text-yellow-600 dark:text-yellow-100" />
      {children}
    </div>
  );
}

export function SubscriptionDetailSidebar({
  subscriptionCode,
  onClose,
}: {
  subscriptionCode: string | null;
  onClose: () => void;
}) {
  const [confirmCancel, setConfirmCancel] = useState(false);
  const subscription = useSubscription(subscriptionCode);
  const cancelSubscription = useCancelSubscription();
  const data = subscription.data?.data;

  const confirmCancellation = async () => {
    if (!data) return;
    try {
      await cancelSubscription.mutateAsync(data.code);
      toast.success("Subscription canceled successfully");
      setConfirmCancel(false);
      onClose();
    } catch (error) {
      toast.error(
        error instanceof ApiError
          ? error.message
          : "Unable to cancel subscription.",
      );
    }
  };

  return (
    <>
      <DetailSidebar
        open={Boolean(subscriptionCode)}
        title={data?.plan.name ?? "Subscription details"}
        subtitle={data?.code}
        onClose={onClose}
      >
        {subscription.isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 10 }).map((_, index) => (
              <div
                key={index}
                className="h-12 animate-pulse rounded-2xl bg-surface-muted"
              />
            ))}
          </div>
        ) : data ? (
          <div className="space-y-6">
            <div className="rounded-2xl border border-border bg-surface-muted p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-muted">Amount</p>
                  <p className="mt-2 font-mono text-2xl font-semibold text-foreground">
                    {formatSubscriptionMoney(data.amount, data.currency)}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {formatSubscriptionInterval(
                      data.interval,
                      data.intervalCount,
                    )}
                  </p>
                </div>
                <SubscriptionStatusBadge status={data.status} />
              </div>
            </div>

            <section>
              <SectionTitle icon={RiUserLine}>Customer</SectionTitle>
              <DetailRow label="Email" value={data.customer.email} />
              <DetailRow
                label="Name"
                value={data.customer.name || "Not provided"}
              />
              <DetailRow
                label="Customer code"
                value={<span className="font-mono">{data.customer.code}</span>}
              />
            </section>

            <section>
              <SectionTitle icon={RiBankCardLine}>Payment source</SectionTitle>
              <PaymentSourceDetails source={data.paymentSource} />
            </section>

            <section>
              <SectionTitle icon={RiPriceTag3Line}>Plan</SectionTitle>
              <DetailRow label="Plan" value={data.plan.name || "No plan"} />
              <DetailRow
                label="Status"
                value={<SubscriptionStatusBadge status={data.status} />}
              />
              <DetailRow
                label="Subscription code"
                value={<span className="font-mono">{data.code}</span>}
              />
              <DetailRow
                label="Amount"
                value={formatSubscriptionMoney(data.amount, data.currency)}
              />
              <DetailRow
                label="Interval"
                value={formatSubscriptionInterval(
                  data.interval,
                  data.intervalCount,
                )}
              />
              <DetailRow
                label="Payments"
                value={data.payments.toLocaleString()}
              />
              <DetailRow
                label="Lifetime value"
                value={formatSubscriptionMoney(
                  data.lifetimeValue,
                  data.currency,
                )}
              />
              <DetailRow
                label="Retries"
                value={data.allowRetries ? "Allowed" : "Disabled"}
              />
            </section>

            <section>
              <SectionTitle icon={RiCalendarLine}>Lifecycle</SectionTitle>
              <DetailRow
                label="Subscribed for"
                value={formatSubscribedFor(data.subscribedForDays)}
              />
              <DetailRow
                label="Subscribed on"
                value={formatDateOnly(data.startedAt || data.createdAt)}
              />
              <DetailRow
                label="Next charge date"
                value={formatDateOnly(data.currentBillingCycleStart)}
              />
              <DetailRow
                label="Current period ends"
                value={formatDateOnly(data.currentBillingCycleEnd)}
              />
              <DetailRow
                label="Paused at"
                value={formatDateOnly(data.pausedAt)}
              />
              <DetailRow
                label="Canceled at"
                value={formatDateOnly(data.cancelledAt)}
              />
            </section>

            {data.status != "canceled" ? (
              <div className="border-t border-border pt-5">
                <Button
                  type="button"
                  variant="secondary"
                  className="border-red-500/25 bg-red-500/10 text-red-700 hover:border-red-500/40 hover:bg-red-500/15 dark:text-red-100"
                  disabled={data.status === "canceled"}
                  onClick={() => setConfirmCancel(true)}
                >
                  <RiForbidLine className="size-5" aria-hidden />
                  Cancel subscription
                </Button>
              </div>
            ) : (
              <></>
            )}
          </div>
        ) : (
          <p className="text-sm text-muted">
            Subscription details could not be loaded.
          </p>
        )}
      </DetailSidebar>

      <ConfirmModal
        open={confirmCancel}
        title="Cancel subscription?"
        description="This stops billing, closes pending invoices for this subscription, emails the customer, and sends the tenant webhook."
        confirmLabel="Cancel subscription"
        loading={cancelSubscription.isPending}
        onConfirm={confirmCancellation}
        onClose={() => setConfirmCancel(false)}
      />
    </>
  );
}
