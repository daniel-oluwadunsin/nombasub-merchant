"use client";

import { useState } from "react";
import { RiInboxLine } from "react-icons/ri";
import { RefundDetailSidebar } from "@/features/refunds/components/refund-detail-sidebar";
import type { Refund } from "@/features/refunds/types/refund.types";
import { formatDateTime, formatRefundAmount } from "@/features/refunds/utils/refund-format";
import { usePortalRefunds } from "@/features/portal/hooks/use-portal-data";
import { cn } from "@/lib/utils";

export default function PortalRefundsPage() {
  const [selected, setSelected] = useState<Refund | null>(null);
  const refunds = usePortalRefunds({ page: 1, limit: 50 });
  const rows = refunds.data?.data.data ?? [];

  return (
    <div className="space-y-6">
      <header className="border-b border-border pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-yellow-700 dark:text-yellow-100/80">Customer portal</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Refunds</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">Refunds made against your subscription payments.</p>
      </header>

      <section className="rounded-2xl border border-border bg-surface shadow-sm dark:bg-white/[0.045]">
        {refunds.isLoading ? (
          <div className="h-96 animate-pulse rounded-2xl bg-surface-muted" />
        ) : rows.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] text-left">
              <thead className="border-b border-border bg-surface-muted/70">
                <tr>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Refund</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Amount</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Reason</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">ETA</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Initiated</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((refund) => (
                  <tr
                    key={refund.id}
                    onClick={() => setSelected(refund)}
                    className={cn(
                      "cursor-pointer border-b border-border transition-colors hover:bg-yellow-400/[0.055]",
                      selected?.id === refund.id && "bg-yellow-400/[0.08] shadow-[inset_3px_0_0_rgba(234,179,8,0.9)]",
                    )}
                  >
                    <td className="px-4 py-4">
                      <p className="font-mono text-sm font-semibold text-foreground">{refund.id}</p>
                      <p className="mt-1 text-xs text-muted">Invoice {refund.invoice?.code ?? "Not available"}</p>
                    </td>
                    <td className="px-4 py-4 font-mono text-sm font-semibold">{formatRefundAmount(refund.amount, refund.currency)}</td>
                    <td className="px-4 py-4 text-sm text-muted-strong">{refund.reason ?? "Not provided"}</td>
                    <td className="px-4 py-4 text-sm text-muted">{formatDateTime(refund.etaTo)}</td>
                    <td className="px-4 py-4 text-sm text-muted">{formatDateTime(refund.createdAt)}</td>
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
              <h3 className="mt-5 text-lg font-semibold text-foreground">No refunds yet</h3>
              <p className="mt-2 text-sm leading-6 text-muted">Refunds initiated by the merchant will appear here.</p>
            </div>
          </div>
        )}
      </section>

      <RefundDetailSidebar refund={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
