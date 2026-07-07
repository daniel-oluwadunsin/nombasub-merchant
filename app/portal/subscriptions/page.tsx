"use client";

import { useState } from "react";
import { RiInboxLine } from "react-icons/ri";
import { PaymentSourceSummary } from "@/features/payment-sources/components/payment-source-details";
import { PortalSubscriptionDetailSidebar } from "@/features/portal/components/portal-subscription-detail-sidebar";
import { SubscriptionStatusBadge } from "@/features/subscriptions/components/subscription-status-badge";
import { formatSubscriptionInterval, formatSubscriptionMoney } from "@/features/subscriptions/utils/subscription-format";
import { usePortalSubscriptions } from "@/features/portal/hooks/use-portal-data";
import { cn } from "@/lib/utils";

export default function PortalSubscriptionsPage() {
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const subscriptions = usePortalSubscriptions({ page: 1, limit: 50 });
  const rows = subscriptions.data?.data.data ?? [];

  return (
    <div className="space-y-6">
      <header className="border-b border-border pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-yellow-700 dark:text-yellow-100/80">Customer portal</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Subscriptions</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">View your subscriptions, billing cadence, and current payment method.</p>
      </header>

      <section className="rounded-2xl border border-border bg-surface shadow-sm dark:bg-white/[0.045]">
        {subscriptions.isLoading ? (
          <div className="h-96 animate-pulse rounded-2xl bg-surface-muted" />
        ) : rows.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left">
              <thead className="border-b border-border bg-surface-muted/70">
                <tr>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Plan</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Amount</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Status</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Payment method</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((subscription) => (
                  <tr
                    key={subscription.id}
                    onClick={() => setSelectedCode(subscription.code)}
                    className={cn(
                      "cursor-pointer border-b border-border transition-colors hover:bg-yellow-400/[0.055]",
                      selectedCode === subscription.code && "bg-yellow-400/[0.08] shadow-[inset_3px_0_0_rgba(234,179,8,0.9)]",
                    )}
                  >
                    <td className="px-4 py-4">
                      <p className="text-sm font-semibold text-foreground">{subscription.plan.name}</p>
                      <p className="mt-1 font-mono text-xs text-muted">{subscription.code}</p>
                    </td>
                    <td className="px-4 py-4 font-mono text-sm font-semibold">
                      {formatSubscriptionMoney(subscription.amount, subscription.currency)}/{formatSubscriptionInterval(subscription.interval, subscription.intervalCount)}
                    </td>
                    <td className="px-4 py-4"><SubscriptionStatusBadge status={subscription.status} /></td>
                    <td className="px-4 py-4">
                      <PaymentSourceSummary source={subscription.paymentSource} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid min-h-[420px] place-items-center p-8 text-center">
            <div className="max-w-sm">
              <div className="mx-auto grid size-12 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 text-yellow-700 dark:text-yellow-100">
                <RiInboxLine className="size-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground">No subscriptions yet</h3>
              <p className="mt-2 text-sm leading-6 text-muted">Subscriptions created by the merchant will appear here.</p>
            </div>
          </div>
        )}
      </section>

      <PortalSubscriptionDetailSidebar subscriptionCode={selectedCode} onClose={() => setSelectedCode(null)} />
    </div>
  );
}
