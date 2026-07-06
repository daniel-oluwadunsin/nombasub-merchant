"use client";

import { useMemo, useState } from "react";
import { RiRefreshLine, RiRefund2Line } from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { DateRangeFilter, SearchInput, TablePagination } from "@/components/ui/dashboard-controls";
import { RefundDetailSidebar } from "@/features/refunds/components/refund-detail-sidebar";
import { RefundsTable } from "@/features/refunds/components/refunds-table";
import { useRefunds } from "@/features/refunds/hooks/use-refunds";
import type { Refund } from "@/features/refunds/types/refund.types";
import { ApiError } from "@/lib/api/client";

function SkeletonRows() {
  return (
    <div className="space-y-3 p-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="h-16 animate-pulse rounded-2xl bg-surface-muted" />
      ))}
    </div>
  );
}

export default function RefundsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [selectedRefund, setSelectedRefund] = useState<Refund | null>(null);

  const filters = useMemo(
    () => ({
      page,
      limit: 20,
      search,
      from,
      to,
    }),
    [from, page, search, to],
  );

  const refunds = useRefunds(filters);
  const response = refunds.data?.data;
  const errorMessage =
    refunds.error instanceof ApiError
      ? refunds.error.message
      : refunds.error
        ? "Unable to load refunds."
        : null;

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border pb-6 xl:flex-row xl:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-yellow-700 dark:text-yellow-100/80">
            Money movement
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Refunds
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Review refund requests, invoice context, expected arrival windows, and return destination details.
          </p>
        </div>
        <Button type="button" variant="secondary" loading={refunds.isFetching} onClick={() => refunds.refetch()}>
          {!refunds.isFetching ? <RiRefreshLine className="size-5" aria-hidden /> : null}
          Refresh
        </Button>
      </header>

      <section className="rounded-3xl border border-border bg-surface shadow-sm">
        <div className="border-b border-border p-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-end">
            <SearchInput
              value={search}
              onChange={(value) => {
                setPage(1);
                setSearch(value);
              }}
              placeholder="Search by refund ID, transaction ID, invoice code..."
              className="xl:flex-1"
            />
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
            <button type="button" onClick={() => refunds.refetch()} className="ml-3 font-medium text-yellow-700 underline dark:text-yellow-100">
              Retry
            </button>
          </div>
        ) : refunds.isLoading ? (
          <SkeletonRows />
        ) : (
          <RefundsTable
            refunds={response?.data ?? []}
            selectedId={selectedRefund?.id ?? null}
            onSelect={setSelectedRefund}
          />
        )}

        <TablePagination
          page={response?.meta.page ?? page}
          totalPages={response?.meta.totalPages ?? 1}
          total={response?.meta.total ?? 0}
          onPageChange={setPage}
        />
      </section>

      {!refunds.isLoading && !errorMessage && (response?.data.length ?? 0) > 0 ? (
        <p className="flex items-center gap-2 text-sm text-muted">
          <RiRefund2Line className="size-4 text-yellow-600 dark:text-yellow-100" aria-hidden />
          Click any row to inspect the refund destination and invoice details.
        </p>
      ) : null}

      <RefundDetailSidebar refund={selectedRefund} onClose={() => setSelectedRefund(null)} />
    </div>
  );
}
