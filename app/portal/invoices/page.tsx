"use client";

import { useState } from "react";
import { RiInboxLine } from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { InvoiceStatusBadge } from "@/features/invoices/components/invoice-status-badge";
import { formatDateTime, formatInvoiceAmount } from "@/features/invoices/utils/invoice-format";
import { PortalInvoiceDetailSidebar } from "@/features/portal/components/portal-invoice-detail-sidebar";
import { usePortalInvoices, useRetryPortalInvoicePayment } from "@/features/portal/hooks/use-portal-data";
import { cn } from "@/lib/utils";

export default function PortalInvoicesPage() {
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const invoices = usePortalInvoices({ page: 1, limit: 50 });
  const retry = useRetryPortalInvoicePayment();
  const rows = invoices.data?.data.data ?? [];

  return (
    <div className="space-y-6">
      <header className="border-b border-border pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-yellow-700 dark:text-yellow-100/80">Customer portal</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Invoices</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">All invoices created for your subscriptions.</p>
      </header>

      <section className="rounded-2xl border border-border bg-surface shadow-sm dark:bg-white/[0.045]">
        {invoices.isLoading ? (
          <div className="h-96 animate-pulse rounded-2xl bg-surface-muted" />
        ) : rows.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left">
              <thead className="border-b border-border bg-surface-muted/70">
                <tr>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Invoice</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Amount due</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Status</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Issued</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted"></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((invoice) => (
                  <tr
                    key={invoice.id}
                    onClick={() => setSelectedCode(invoice.code)}
                    className={cn(
                      "cursor-pointer border-b border-border transition-colors hover:bg-yellow-400/[0.055]",
                      selectedCode === invoice.code && "bg-yellow-400/[0.08] shadow-[inset_3px_0_0_rgba(234,179,8,0.9)]",
                    )}
                  >
                    <td className="px-4 py-4">
                      <p className="text-sm font-semibold text-foreground">{invoice.plan.name || "Subscription invoice"}</p>
                      <p className="mt-1 font-mono text-xs text-muted">{invoice.code}</p>
                    </td>
                    <td className="px-4 py-4 font-mono text-sm font-semibold">{formatInvoiceAmount(invoice.amountDue, invoice.currency)}</td>
                    <td className="px-4 py-4"><InvoiceStatusBadge status={invoice.status} /></td>
                    <td className="px-4 py-4 text-sm text-muted">{formatDateTime(invoice.createdAt)}</td>
                    <td className="px-4 py-4 text-right">
                      {invoice.status === "failed" ? (
                        <Button
                          type="button"
                          variant="secondary"
                          className="h-9 px-4"
                          loading={retry.isPending}
                          onClick={(event) => {
                            event.stopPropagation();
                            retry.mutate(invoice.code);
                          }}
                        >
                          Retry
                        </Button>
                      ) : null}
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
              <h3 className="mt-5 text-lg font-semibold text-foreground">No invoices yet</h3>
              <p className="mt-2 text-sm leading-6 text-muted">Subscription invoices will appear here.</p>
            </div>
          </div>
        )}
      </section>

      <PortalInvoiceDetailSidebar invoiceCode={selectedCode} onClose={() => setSelectedCode(null)} />
    </div>
  );
}
