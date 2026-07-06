"use client";

import Image from "next/image";
import { RiBankLine, RiCalendarLine, RiRefund2Line } from "react-icons/ri";
import { DetailSidebar } from "@/components/ui/detail-sidebar";
import type { Refund } from "@/features/refunds/types/refund.types";
import {
  cardBrand,
  formatDateTime,
  formatInvoiceAmount,
  formatRefundAmount,
} from "@/features/refunds/utils/refund-format";

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-border py-3">
      <span className="text-sm text-muted">{label}</span>
      <span className="max-w-[62%] text-right text-sm font-medium text-foreground">{value}</span>
    </div>
  );
}

function CardLogo({ type }: { type?: string | null }) {
  const brand = cardBrand(type);
  if (brand === "visa" || brand === "mastercard") {
    return <Image src={`/${brand}.svg`} alt={brand} width={34} height={22} className="h-6 w-auto" />;
  }
  return <RiCalendarLine className="size-5 text-muted" aria-hidden />;
}

export function RefundDetailSidebar({
  refund,
  onClose,
}: {
  refund: Refund | null;
  onClose: () => void;
}) {
  const isCard = Boolean(refund?.card);
  const isBank = Boolean(refund?.bank);
  const brand = cardBrand(refund?.card?.type);

  return (
    <DetailSidebar
      open={Boolean(refund)}
      title="Refund details"
      subtitle={refund?.invoice?.code ? `Invoice ${refund.invoice.code}` : refund?.id}
      onClose={onClose}
      className="max-w-3xl"
    >
      {refund ? (
        <div className="space-y-6">
          <section className="rounded-3xl border border-border bg-surface-muted p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-muted">Refund amount</p>
                <p className="mt-2 font-mono text-3xl font-semibold text-foreground">{formatRefundAmount(refund.amount, refund.currency)}</p>
              </div>
              <div className="grid size-11 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 text-yellow-700 dark:text-yellow-100">
                <RiRefund2Line className="size-5" aria-hidden />
              </div>
            </div>
          </section>

          <section>
            <h3 className="mb-2 text-sm font-semibold text-foreground">Refund</h3>
            <DetailRow label="Reason" value={refund.reason ?? "Not provided"} />
            <DetailRow label="Initiated at" value={formatDateTime(refund.initiatedAt)} />
            <DetailRow label="Expected arrival" value={`${formatDateTime(refund.etaFrom)} - ${formatDateTime(refund.etaTo)}`} />
            <DetailRow label="Nomba transaction ID" value={<span className="font-mono">{refund.nombaTransactionId ?? "Not available"}</span>} />
            <DetailRow label="Payment ID" value={<span className="font-mono">{refund.paymentId ?? "Not available"}</span>} />
          </section>

          {refund.invoice ? (
            <section>
              <h3 className="mb-2 text-sm font-semibold text-foreground">Invoice</h3>
              <DetailRow label="Invoice code" value={<span className="font-mono">{refund.invoice.code}</span>} />
              <DetailRow label="Status" value={refund.invoice.status} />
              <DetailRow label="Amount paid" value={formatInvoiceAmount(refund.invoice.amountPaid, refund.invoice.currency)} />
              <DetailRow label="Paid at" value={formatDateTime(refund.invoice.paidAt)} />
              <DetailRow label="Refunded at" value={formatDateTime(refund.invoice.refundedAt)} />
            </section>
          ) : null}

          {isCard ? (
            <section>
              <h3 className="mb-2 text-sm font-semibold text-foreground">Returned to card</h3>
              <div className="mb-3 flex items-center justify-between rounded-2xl bg-surface-muted p-3">
                <div className="flex items-center gap-3">
                  <CardLogo type={refund.card?.type} />
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {brand === "card" ? "Card" : brand} ending in {refund.card?.last4Digits ?? "----"}
                    </p>
                    <p className="text-xs text-muted">Expires {refund.card?.expiryMonth ?? "--"}/{refund.card?.expiryYear ?? "--"}</p>
                  </div>
                </div>
              </div>
              <DetailRow label="Currency" value={refund.card?.currency ?? "Not available"} />
            </section>
          ) : null}

          {isBank ? (
            <section>
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
                <RiBankLine className="size-4 text-yellow-700 dark:text-yellow-100" />
                Returned to bank
              </div>
              <DetailRow label="Account name" value={refund.bank?.accountName ?? "Not available"} />
              <DetailRow label="Account number" value={refund.bank?.accountNumber ?? "Not available"} />
              <DetailRow label="Bank name" value={refund.bank?.bankName ?? "Not available"} />
              <DetailRow label="Bank code" value={refund.bank?.bankCode ?? "Not available"} />
            </section>
          ) : null}
        </div>
      ) : null}
    </DetailSidebar>
  );
}
