"use client";

import { RiCalendarLine, RiPriceTag3Line } from "react-icons/ri";
import { DetailSidebar } from "@/components/ui/detail-sidebar";
import { PlanStatusBadge } from "@/features/plans/components/plan-status-badge";
import { usePlan } from "@/features/plans/hooks/use-plan";
import { formatDateTime, formatMoney, formatPlanInterval } from "@/features/plans/utils/plan-format";

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-border py-3">
      <span className="text-sm text-muted">{label}</span>
      <span className="max-w-[65%] text-right text-sm font-medium text-foreground">{value}</span>
    </div>
  );
}

export function PlanDetailSidebar({
  planCode,
  onClose,
}: {
  planCode: string | null;
  onClose: () => void;
}) {
  const plan = usePlan(planCode);
  const data = plan.data?.data;

  return (
    <DetailSidebar
      open={Boolean(planCode)}
      title={data?.name ?? "Plan details"}
      subtitle={data?.code}
      onClose={onClose}
    >
      {plan.isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="h-12 animate-pulse rounded-2xl bg-surface-muted" />
          ))}
        </div>
      ) : data ? (
        <div className="space-y-5">
          <div className="rounded-2xl border border-border bg-surface-muted p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-muted">Price</p>
                <p className="mt-2 font-mono text-2xl font-semibold text-foreground">{formatMoney(data.amount, data.currency)}</p>
                <p className="mt-1 text-sm text-muted">{formatPlanInterval(data.interval, data.intervalCount)}</p>
              </div>
              <PlanStatusBadge status={data.status} />
            </div>
          </div>
          <section>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
              <RiPriceTag3Line className="size-4 text-yellow-600 dark:text-yellow-100" />
              Plan information
            </div>
            <DetailRow label="Description" value={data.description || "No description"} />
            <DetailRow label="Currency" value={data.currency} />
            <DetailRow label="Trial period" value={`${data.trialPeriodDays} days`} />
            <DetailRow label="Invoice limit" value={data.invoiceLimit ? String(data.invoiceLimit) : "Unlimited"} />
          </section>
          <section>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
              <RiCalendarLine className="size-4 text-yellow-600 dark:text-yellow-100" />
              Lifecycle
            </div>
            <DetailRow label="Created" value={formatDateTime(data.createdAt)} />
            <DetailRow label="Updated" value={formatDateTime(data.updatedAt)} />
            <DetailRow label="Archived" value={data.archivedAt ? formatDateTime(data.archivedAt) : "Not archived"} />
          </section>
        </div>
      ) : (
        <p className="text-sm text-muted">Plan details could not be loaded.</p>
      )}
    </DetailSidebar>
  );
}
