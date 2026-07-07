"use client";

import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { RiBankCardLine, RiFileList3Line, RiPriceTag3Line, RiRefund2Line } from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { DetailSidebar } from "@/components/ui/detail-sidebar";
import { InvoiceStatusBadge } from "@/features/invoices/components/invoice-status-badge";
import { formatDateTime, formatInvoiceAmount } from "@/features/invoices/utils/invoice-format";
import { PaymentSourceDetails } from "@/features/payment-sources/components/payment-source-details";
import { usePortalInvoice, useRetryPortalInvoicePayment } from "@/features/portal/hooks/use-portal-data";
import { formatRefundAmount } from "@/features/refunds/utils/refund-format";

function DetailRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-border py-3">
      <span className="text-sm text-muted">{label}</span>
      <span className="max-w-[65%] text-right text-sm font-medium text-foreground">{value}</span>
    </div>
  );
}

function SectionTitle({ icon: Icon, children }: { icon: IconType; children: ReactNode }) {
  return (
    <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
      <Icon className="size-4 text-yellow-600 dark:text-yellow-100" />
      {children}
    </div>
  );
}

export function PortalInvoiceDetailSidebar({
  invoiceCode,
  onClose,
}: {
  invoiceCode: string | null;
  onClose: () => void;
}) {
  const invoice = usePortalInvoice(invoiceCode);
  const retry = useRetryPortalInvoicePayment();
  const data = invoice.data?.data;

  return (
    <DetailSidebar open={Boolean(invoiceCode)} title={data?.code ?? "Invoice details"} subtitle={data?.plan.name} onClose={onClose}>
      {invoice.isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 10 }).map((_, index) => (
            <div key={index} className="h-12 animate-pulse rounded-2xl bg-surface-muted" />
          ))}
        </div>
      ) : data ? (
        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-surface-muted p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-muted">Balance</p>
                <p className="mt-2 font-mono text-2xl font-semibold text-foreground">
                  {formatInvoiceAmount(data.amountRemaining, data.currency)}
                </p>
                <p className="mt-1 text-sm text-muted">Issued {formatDateTime(data.createdAt)}</p>
              </div>
              <InvoiceStatusBadge status={data.status} />
            </div>
          </div>

          <section>
            <SectionTitle icon={RiFileList3Line}>Invoice</SectionTitle>
            <DetailRow label="Invoice code" value={<span className="font-mono">{data.code}</span>} />
            <DetailRow label="Plan" value={data.plan.name || "No plan"} />
            <DetailRow label="Amount due" value={formatInvoiceAmount(data.amountDue, data.currency)} />
            <DetailRow label="Amount paid" value={formatInvoiceAmount(data.amountPaid, data.currency)} />
            <DetailRow label="Balance" value={formatInvoiceAmount(data.amountRemaining, data.currency)} />
            <DetailRow label="Status" value={<InvoiceStatusBadge status={data.status} />} />
            <DetailRow label="Issued" value={formatDateTime(data.createdAt)} />
            <DetailRow label="Paid at" value={formatDateTime(data.paidAt)} />
            <DetailRow label="Refunded at" value={formatDateTime(data.refundedAt)} />
          </section>

          <section>
            <SectionTitle icon={RiBankCardLine}>Paid with</SectionTitle>
            <PaymentSourceDetails source={data.paymentIntent?.paymentSource ?? null} />
            <DetailRow label="Payment ID" value={<span className="font-mono">{data.paymentIntent?.code ?? "Not available"}</span>} />
            <DetailRow label="Transaction ID" value={<span className="font-mono">{data.paymentIntent?.providerTransactionId ?? "Not available"}</span>} />
          </section>

          {data.status === "refunded" && data.refund ? (
            <section>
              <SectionTitle icon={RiRefund2Line}>Refund</SectionTitle>
              <DetailRow label="Refund amount" value={formatRefundAmount(data.refund.amount, data.refund.currency)} />
              <DetailRow label="Reason" value={data.refund.reason ?? "Not provided"} />
              <DetailRow label="Initiated at" value={formatDateTime(data.refund.initiatedAt)} />
              <DetailRow label="Expected arrival" value={`${formatDateTime(data.refund.etaFrom)} - ${formatDateTime(data.refund.etaTo)}`} />
              <DetailRow label="Nomba transaction ID" value={<span className="font-mono">{data.refund.nombaTransactionId ?? "Not available"}</span>} />
              <DetailRow label="Payment ID" value={<span className="font-mono">{data.refund.paymentId ?? "Not available"}</span>} />
              {data.refund.card ? (
                <>
                  <DetailRow label="Card" value={`${data.refund.card.type || "Card"} ending ${data.refund.card.last4Digits ?? "----"}`} />
                  <DetailRow label="Card expiry" value={`${data.refund.card.expiryMonth ?? "--"}/${data.refund.card.expiryYear ?? "--"}`} />
                </>
              ) : null}
              {data.refund.bank ? (
                <>
                  <DetailRow label="Account name" value={data.refund.bank.accountName ?? "Not available"} />
                  <DetailRow label="Account number" value={data.refund.bank.accountNumber ?? "Not available"} />
                  <DetailRow label="Bank name" value={data.refund.bank.bankName ?? "Not available"} />
                  <DetailRow label="Bank code" value={data.refund.bank.bankCode ?? "Not available"} />
                </>
              ) : null}
            </section>
          ) : null}

          {data.status === "failed" ? (
            <div className="flex flex-wrap gap-3 border-t border-border pt-5">
              <Button type="button" onClick={() => retry.mutate(data.code)} loading={retry.isPending}>
                <RiPriceTag3Line className="size-5" aria-hidden />
                Retry payment
              </Button>
            </div>
          ) : null}
        </div>
      ) : (
        <p className="text-sm text-muted">Invoice details could not be loaded.</p>
      )}
    </DetailSidebar>
  );
}
