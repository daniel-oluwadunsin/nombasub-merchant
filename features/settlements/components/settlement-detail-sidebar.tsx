"use client";

import { useState, type ReactNode } from "react";
import { RiArrowDownSLine, RiBankCardLine } from "react-icons/ri";
import { DetailSidebar } from "@/components/ui/detail-sidebar";
import { SettlementStatusBadge } from "@/features/settlements/components/settlement-status-badge";
import { useSettlementPayout } from "@/features/settlements/hooks/use-settlement-payout";
import type { Settlement } from "@/features/settlements/types/settlement.types";
import {
  formatDateTime,
  formatMoney,
  labelize,
} from "@/features/settlements/utils/settlement-format";
import { cn } from "@/lib/utils";

function DetailRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-border py-3">
      <span className="text-sm text-muted">{label}</span>
      <span className="max-w-[62%] text-right text-sm font-medium text-foreground">
        {value}
      </span>
    </div>
  );
}

function SettlementAccordion({
  settlement,
  defaultOpen = false,
}: {
  settlement: Settlement;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-surface">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-4 p-4 text-left transition-colors hover:bg-surface-muted"
      >
        <div className="min-w-0">
          <p className="font-mono text-sm font-semibold text-foreground">
            {settlement.reference}
          </p>
          <p className="mt-1 text-xs text-muted">
            {labelize(settlement.purpose)} ·{" "}
            {formatDateTime(settlement.settlementDate)}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <span className="font-mono text-sm font-semibold text-foreground">
            {formatMoney(settlement.amount, settlement.currency)}
          </span>
          <RiArrowDownSLine
            className={cn(
              "size-5 text-muted transition-transform",
              open && "rotate-180",
            )}
          />
        </div>
      </button>
      {open ? (
        <div className="border-t border-border p-4">
          <DetailRow
            label="Status"
            value={<SettlementStatusBadge status={settlement.status} />}
          />
          <DetailRow
            label="Failure reason"
            value={settlement.failureReason ?? "None"}
          />
          <DetailRow
            label="Created"
            value={formatDateTime(settlement.createdAt)}
          />
        </div>
      ) : null}
    </article>
  );
}

export function SettlementDetailSidebar({
  payoutId,
  onClose,
}: {
  payoutId: string | null;
  onClose: () => void;
}) {
  const payout = useSettlementPayout(payoutId);
  const data = payout.data?.data;

  return (
    <DetailSidebar
      open={Boolean(payoutId)}
      title={data?.isVirtual ? "Queued settlement batch" : "Settlement payout"}
      subtitle={data?.reference}
      onClose={onClose}
      className="max-w-3xl"
    >
      {payout.isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="h-16 animate-pulse rounded-2xl bg-surface-muted"
            />
          ))}
        </div>
      ) : data ? (
        <div className="space-y-6">
          <section className="rounded-3xl border border-border bg-surface-muted p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-muted">Amount paid out</p>
                <p className="mt-2 font-mono text-3xl font-semibold text-foreground">
                  {formatMoney(data.amount, data.currency)}
                </p>
              </div>
              <SettlementStatusBadge status={data.status} />
            </div>
          </section>

          <section>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
              <RiBankCardLine className="size-4 text-yellow-700 dark:text-yellow-100" />
              Payout details
            </div>
            <DetailRow
              label="Wallet ID paid to"
              value={
                <span className="font-mono">
                  {data.recipientAccountId ?? "Not available"}
                </span>
              }
            />
            <DetailRow
              label="Processed at"
              value={formatDateTime(data.processedAt)}
            />
            <DetailRow
              label="Enqueued at"
              value={formatDateTime(data.createdAt)}
            />
            <DetailRow
              label="Nomba transaction ID"
              value={
                <span className="font-mono">
                  {data.nombaTransactionId ?? "Not available"}
                </span>
              }
            />
            <DetailRow
              label="Failure reason"
              value={data.failureReason ?? "None"}
            />
            <DetailRow
              label="Settlement count"
              value={data.settlementCount.toLocaleString()}
            />
            <DetailRow
              label="Virtual payout"
              value={data.isVirtual ? "Yes" : "No"}
            />
          </section>

          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-foreground">
                Breakdown
              </h3>
              <span className="text-sm text-muted">
                {data.settlements.length.toLocaleString()} settlements
              </span>
            </div>
            {data.settlements.map((settlement, index) => (
              <SettlementAccordion
                key={settlement.id}
                settlement={settlement}
                defaultOpen={index === 0}
              />
            ))}
          </section>
        </div>
      ) : (
        <p className="text-sm text-muted">
          Settlement payout details could not be loaded.
        </p>
      )}
    </DetailSidebar>
  );
}
