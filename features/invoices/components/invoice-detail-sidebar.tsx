"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { toast } from "sonner";
import type { IconType } from "react-icons";
import { RiBankCardLine, RiFileList3Line, RiPriceTag3Line, RiRefund2Line, RiUserLine } from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { DetailSidebar } from "@/components/ui/detail-sidebar";
import { Modal } from "@/components/ui/modal";
import { Textarea } from "@/components/ui/textarea";
import { InvoiceStatusBadge } from "@/features/invoices/components/invoice-status-badge";
import { useInvoice } from "@/features/invoices/hooks/use-invoice";
import type { Invoice } from "@/features/invoices/types/invoice.types";
import { formatDateTime, formatInvoiceAmount } from "@/features/invoices/utils/invoice-format";
import { PaymentSourceDetails } from "@/features/payment-sources/components/payment-source-details";
import { useRefundInvoice } from "@/features/refunds/hooks/use-refund-invoice";
import { formatRefundAmount } from "@/features/refunds/utils/refund-format";
import { ApiError } from "@/lib/api/client";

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

function canPayInvoice(invoice: Invoice) {
  return invoice.status === "open" || invoice.status === "draft" || invoice.status === "failed";
}

export function InvoiceDetailSidebar({
  invoiceCode,
  onClose,
  onPayInvoice,
}: {
  invoiceCode: string | null;
  onClose: () => void;
  onPayInvoice: (invoice: Invoice) => void;
}) {
  const [refundOpen, setRefundOpen] = useState(false);
  const [refundReason, setRefundReason] = useState("Requested from merchant dashboard");
  const invoice = useInvoice(invoiceCode);
  const refundInvoice = useRefundInvoice();
  const data = invoice.data?.data;

  const submitRefund = async () => {
    if (!data) return;
    try {
      await refundInvoice.mutateAsync({ invoiceId: data.id, reason: refundReason });
      toast.success("Refund initiated successfully");
      setRefundOpen(false);
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : "Unable to initiate refund.");
    }
  };

  return (
    <>
      <DetailSidebar
        open={Boolean(invoiceCode)}
        title={data?.code ?? "Invoice details"}
        subtitle={data?.plan.name}
        onClose={onClose}
      >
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
              <SectionTitle icon={RiUserLine}>Customer</SectionTitle>
              <DetailRow label="Name" value={data.customer.name || "Not provided"} />
              <DetailRow label="Email" value={data.customer.email || "Not available"} />
              <DetailRow label="Customer code" value={<span className="font-mono">{data.customer.code || "Not available"}</span>} />
              <DetailRow label="Phone" value={data.customer.phoneNumber || "Not provided"} />
              <DetailRow label="External ref" value={<span className="font-mono">{data.customer.externalRef || "Not provided"}</span>} />
            </section>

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
              <DetailRow
                label="Transaction ID"
                value={<span className="font-mono">{data.paymentIntent?.providerTransactionId ?? "Not available"}</span>}
              />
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

            {data.canBeRefunded || canPayInvoice(data) ? (
              <div className="flex flex-wrap gap-3 border-t border-border pt-5">
                {data.canBeRefunded ? (
                  <Button type="button" variant="secondary" onClick={() => setRefundOpen(true)}>
                    <RiRefund2Line className="size-5" aria-hidden />
                    Refund
                  </Button>
                ) : null}
                {canPayInvoice(data) ? (
                  <Button type="button" onClick={() => onPayInvoice(data)}>
                    <RiPriceTag3Line className="size-5" aria-hidden />
                    Pay invoice
                  </Button>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : (
          <p className="text-sm text-muted">Invoice details could not be loaded.</p>
        )}
      </DetailSidebar>

      <Modal
        open={refundOpen}
        title="Refund invoice?"
        description="Refunds are only available for invoices paid in the last 12 hours."
        onClose={() => setRefundOpen(false)}
        showDefaultClose={false}
      >
        <div className="space-y-4">
          <Textarea
            label="Reason"
            value={refundReason}
            onChange={(event) => setRefundReason(event.target.value)}
            disabled={refundInvoice.isPending}
          />
          <div className="flex justify-end gap-3">
            <Button type="button" variant="secondary" onClick={() => setRefundOpen(false)} disabled={refundInvoice.isPending}>
              Cancel
            </Button>
            <Button type="button" loading={refundInvoice.isPending} onClick={submitRefund} disabled={!refundReason.trim()}>
              Refund
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
