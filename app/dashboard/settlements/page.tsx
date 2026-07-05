"use client";

import { useMemo, useState } from "react";
import { RiBankCardLine, RiRefreshLine, RiTimeLine, RiWallet3Line } from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { DateRangeFilter, FilterSelect, SearchInput, TablePagination } from "@/components/ui/dashboard-controls";
import { SettlementDetailSidebar } from "@/features/settlements/components/settlement-detail-sidebar";
import { SettlementsTable } from "@/features/settlements/components/settlements-table";
import { useSettlementPayouts } from "@/features/settlements/hooks/use-settlement-payouts";
import { formatDateTime, formatMoney } from "@/features/settlements/utils/settlement-format";
import { ApiError } from "@/lib/api/client";

const statusOptions = [
  { label: "All statuses", value: "" },
  { label: "Queued", value: "queued" },
  { label: "Pending", value: "pending" },
  { label: "Completed", value: "completed" },
  { label: "Failed", value: "failed" },
];

function MetricCard({
  label,
  value,
  helper,
  icon: Icon,
}: {
  label: string;
  value: string;
  helper?: string;
  icon: typeof RiWallet3Line;
}) {
  return (
    <article className="rounded-2xl border border-border bg-surface p-5 shadow-sm dark:bg-white/[0.045]">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-muted">{label}</p>
        <div className="grid size-10 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 text-yellow-700 dark:text-yellow-100">
          <Icon className="size-5" aria-hidden />
        </div>
      </div>
      <p className="mt-4 text-2xl font-semibold tracking-tight text-foreground">{value}</p>
      {helper ? <p className="mt-2 text-sm text-muted">{helper}</p> : null}
    </article>
  );
}

function SkeletonRows() {
  return (
    <div className="space-y-3 p-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="h-16 animate-pulse rounded-2xl bg-surface-muted" />
      ))}
    </div>
  );
}

export default function SettlementsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filters = useMemo(
    () => ({
      page,
      limit: 20,
      search,
      status,
      from,
      to,
    }),
    [from, page, search, status, to],
  );

  const payouts = useSettlementPayouts(filters);
  const response = payouts.data?.data;
  const metrics = response?.metrics;
  const errorMessage =
    payouts.error instanceof ApiError
      ? payouts.error.message
      : payouts.error
        ? "Unable to load settlement payouts."
        : null;

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border pb-6 xl:flex-row xl:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-yellow-700 dark:text-yellow-100/80">
            Money movement
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Settlements
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Track payout batches, queued settlements, processing outcomes, and payout breakdowns.
          </p>
        </div>
        <Button type="button" variant="secondary" loading={payouts.isFetching} onClick={() => payouts.refetch()}>
          {!payouts.isFetching ? <RiRefreshLine className="size-5" aria-hidden /> : null}
          Refresh
        </Button>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <MetricCard
          label="Total paid out"
          value={formatMoney(metrics?.totalPaidOut ?? 0, metrics?.currency ?? "NGN")}
          icon={RiWallet3Line}
        />
        <MetricCard
          label="Pending settlement"
          value={formatMoney(metrics?.pendingSettlementAmount ?? 0, metrics?.currency ?? "NGN")}
          helper={`${(metrics?.pendingSettlementTransactionCount ?? 0).toLocaleString()} transactions pending settlement`}
          icon={RiBankCardLine}
        />
        <MetricCard
          label="Last paid out"
          value={formatDateTime(metrics?.lastPaidOutDate)}
          icon={RiTimeLine}
        />
      </section>

      <section className="rounded-3xl border border-border bg-surface shadow-sm">
        <div className="border-b border-border p-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-end">
            <SearchInput
              value={search}
              onChange={(value) => {
                setPage(1);
                setSearch(value);
              }}
              placeholder="Search by reference, transaction ID, wallet ID..."
              className="xl:flex-1"
            />
            <div className="xl:w-44">
              <FilterSelect
                value={status}
                onChange={(value) => {
                  setPage(1);
                  setStatus(value);
                }}
                options={statusOptions}
                label="Status"
              />
            </div>
            <DateRangeFilter
              from={from}
              to={to}
              onFromChange={(value) => {
                setPage(1);
                setFrom(value);
              }}
              onToChange={(value) => {
                setPage(1);
                setTo(value);
              }}
              onReset={() => {
                setPage(1);
                setFrom("");
                setTo("");
              }}
            />
          </div>
        </div>

        {errorMessage ? (
          <div className="m-4 rounded-2xl border border-red-400/20 bg-red-500/10 p-5 text-sm text-red-700 dark:text-red-100">
            {errorMessage}
            <button type="button" onClick={() => payouts.refetch()} className="ml-3 font-medium text-yellow-700 underline dark:text-yellow-100">
              Retry
            </button>
          </div>
        ) : payouts.isLoading ? (
          <SkeletonRows />
        ) : (
          <SettlementsTable
            payouts={response?.data ?? []}
            selectedId={selectedId}
            onSelect={(payout) => setSelectedId(payout.id)}
          />
        )}

        <TablePagination
          page={response?.meta.page ?? page}
          totalPages={response?.meta.totalPages ?? 1}
          total={response?.meta.total ?? 0}
          onPageChange={setPage}
        />
      </section>

      <SettlementDetailSidebar payoutId={selectedId} onClose={() => setSelectedId(null)} />
    </div>
  );
}
