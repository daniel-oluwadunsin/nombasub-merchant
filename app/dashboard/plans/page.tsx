"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { RiAddLine, RiPriceTag3Line, RiRefreshLine } from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { DateRangeFilter, FilterSelect, SearchInput, TablePagination } from "@/components/ui/dashboard-controls";
import { PlanDetailSidebar } from "@/features/plans/components/plan-detail-sidebar";
import { PlanFormModal } from "@/features/plans/components/plan-form-modal";
import { PlansTable } from "@/features/plans/components/plans-table";
import { usePlans } from "@/features/plans/hooks/use-plans";
import { useUpdatePlan } from "@/features/plans/hooks/use-update-plan";
import type { Plan } from "@/features/plans/types/plan.types";
import { ApiError } from "@/lib/api/client";

const statusOptions = [
  { label: "All statuses", value: "" },
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
];

const intervalOptions = [
  { label: "All intervals", value: "" },
  { label: "Daily", value: "daily" },
  { label: "Weekly", value: "weekly" },
  { label: "Bi-weekly", value: "bi-weekly" },
  { label: "Monthly", value: "monthly" },
  { label: "Quarterly", value: "quarterly" },
  { label: "Yearly", value: "yearly" },
];

function SkeletonRows() {
  return (
    <div className="space-y-3 p-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="h-16 animate-pulse rounded-2xl bg-surface-muted" />
      ))}
    </div>
  );
}

export default function PlansPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [interval, setInterval] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
  const [editingPlan, setEditingPlan] = useState<Plan | null>(null);
  const [statusPlan, setStatusPlan] = useState<Plan | null>(null);
  const updatePlan = useUpdatePlan();

  const filters = useMemo(
    () => ({
      page,
      limit: 20,
      search,
      status,
      interval,
      from,
      to,
    }),
    [from, interval, page, search, status, to],
  );

  const plans = usePlans(filters);
  const response = plans.data?.data;
  const errorMessage =
    plans.error instanceof ApiError
      ? plans.error.message
      : plans.error
        ? "Unable to load plans."
        : null;

  const resetPage = (fn: () => void) => {
    setPage(1);
    fn();
  };

  const openCreate = () => {
    setEditingPlan(null);
    setModalMode("create");
  };

  const openEdit = (plan: Plan) => {
    setEditingPlan(plan);
    setModalMode("edit");
  };

  const confirmStatusChange = async () => {
    if (!statusPlan) return;
    const nextStatus = statusPlan.status === "active" ? "inactive" : "active";
    try {
      await updatePlan.mutateAsync({
        planCode: statusPlan.code,
        payload: { status: nextStatus },
      });
      setStatusPlan(null);
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : "Unable to update plan status.");
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border pb-6 xl:flex-row xl:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-yellow-700 dark:text-yellow-100/80">
            Pricing catalog
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Plans
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Create and manage recurring billing plans, pricing intervals, and status changes.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button type="button" variant="secondary" loading={plans.isFetching} onClick={() => plans.refetch()}>
            {!plans.isFetching ? <RiRefreshLine className="size-5" aria-hidden /> : null}
            Refresh
          </Button>
          <Button type="button" onClick={openCreate}>
            <RiAddLine className="size-5" aria-hidden />
            Create plan
          </Button>
        </div>
      </header>

      <section className="rounded-3xl border border-border bg-surface shadow-sm">
        <div className="border-b border-border p-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-end">
            <SearchInput
              value={search}
              onChange={(value) => resetPage(() => setSearch(value))}
              placeholder="Search by name, code, or description..."
              className="xl:flex-1"
            />
            <div className="grid gap-3 sm:grid-cols-2 xl:w-[360px]">
              <FilterSelect value={status} onChange={(value) => resetPage(() => setStatus(value))} options={statusOptions} label="Status" />
              <FilterSelect value={interval} onChange={(value) => resetPage(() => setInterval(value))} options={intervalOptions} label="Interval" />
            </div>
            <DateRangeFilter
              from={from}
              to={to}
              onFromChange={(value) => resetPage(() => setFrom(value))}
              onToChange={(value) => resetPage(() => setTo(value))}
              onReset={() =>
                resetPage(() => {
                  setFrom("");
                  setTo("");
                })
              }
            />
          </div>
        </div>

        {errorMessage ? (
          <div className="m-4 rounded-2xl border border-red-400/20 bg-red-500/10 p-5 text-sm text-red-700 dark:text-red-100">
            {errorMessage}
            <button type="button" onClick={() => plans.refetch()} className="ml-3 font-medium text-yellow-700 underline dark:text-yellow-100">
              Retry
            </button>
          </div>
        ) : plans.isLoading ? (
          <SkeletonRows />
        ) : (
          <PlansTable
            plans={response?.data ?? []}
            selectedCode={selectedCode}
            onSelect={(plan) => setSelectedCode(plan.code)}
            onEdit={openEdit}
            onStatusChange={setStatusPlan}
          />
        )}

        <TablePagination
          page={response?.page ?? page}
          totalPages={response?.totalPages ?? 1}
          total={response?.totalCount ?? 0}
          onPageChange={setPage}
        />
      </section>

      {!plans.isLoading && !errorMessage && (response?.data.length ?? 0) > 0 ? (
        <p className="flex items-center gap-2 text-sm text-muted">
          <RiPriceTag3Line className="size-4 text-yellow-600 dark:text-yellow-100" aria-hidden />
          Click any row to open plan details.
        </p>
      ) : null}

      <PlanFormModal
        open={modalMode !== null}
        mode={modalMode ?? "create"}
        plan={editingPlan}
        onClose={() => {
          setModalMode(null);
          setEditingPlan(null);
        }}
      />
      <PlanDetailSidebar planCode={selectedCode} onClose={() => setSelectedCode(null)} />
      <ConfirmModal
        open={Boolean(statusPlan)}
        title={statusPlan?.status === "active" ? "Deactivate plan?" : "Activate plan?"}
        description={
          statusPlan?.status === "active"
            ? "This plan will no longer be available for new subscriptions. Existing subscriptions are not changed by this action."
            : "This plan will become available again for new subscriptions."
        }
        confirmLabel={statusPlan?.status === "active" ? "Deactivate" : "Activate"}
        loading={updatePlan.isPending}
        onConfirm={confirmStatusChange}
        onClose={() => setStatusPlan(null)}
      />
    </div>
  );
}
