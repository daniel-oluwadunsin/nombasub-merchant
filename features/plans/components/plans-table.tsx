"use client";

import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  RiEditLine,
  RiForbidLine,
  RiInboxLine,
  RiPlayCircleLine,
} from "react-icons/ri";
import { PlanStatusBadge } from "@/features/plans/components/plan-status-badge";
import type { Plan } from "@/features/plans/types/plan.types";
import { formatDateTime, formatMoney, formatPlanInterval } from "@/features/plans/utils/plan-format";
import { cn } from "@/lib/utils";

const columnHelper = createColumnHelper<Plan>();

export function PlansTable({
  plans,
  selectedCode,
  onSelect,
  onEdit,
  onStatusChange,
}: {
  plans: Plan[];
  selectedCode: string | null;
  onSelect: (plan: Plan) => void;
  onEdit: (plan: Plan) => void;
  onStatusChange: (plan: Plan) => void;
}) {
  const columns = [
    columnHelper.accessor("name", {
      header: "Plan",
      cell: ({ row, getValue }) => (
        <div>
          <p className="text-sm font-semibold text-foreground">{getValue()}</p>
          <p className="mt-1 font-mono text-xs text-muted">{row.original.code}</p>
        </div>
      ),
    }),
    columnHelper.accessor("amount", {
      header: "Amount",
      cell: ({ row, getValue }) => (
        <span className="font-mono text-sm font-semibold text-foreground">
          {formatMoney(getValue(), row.original.currency)}
        </span>
      ),
    }),
    columnHelper.accessor("interval", {
      header: "Interval",
      cell: ({ row, getValue }) => (
        <span className="text-sm text-muted-strong">{formatPlanInterval(getValue(), row.original.intervalCount)}</span>
      ),
    }),
    columnHelper.accessor("status", {
      header: "Status",
      cell: ({ getValue }) => <PlanStatusBadge status={getValue()} />,
    }),
    columnHelper.accessor("createdAt", {
      header: "Created",
      cell: ({ getValue }) => <span className="text-sm text-muted">{formatDateTime(getValue())}</span>,
    }),
    columnHelper.display({
      id: "actions",
      header: "",
      cell: ({ row }) => {
        const plan = row.original;
        const activating = plan.status === "inactive";
        const StatusIcon = activating ? RiPlayCircleLine : RiForbidLine;
        return (
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onStatusChange(plan);
              }}
              title={activating ? "Activate plan" : "Deactivate plan"}
              className="grid size-9 place-items-center rounded-full border border-border text-muted transition-colors hover:border-yellow-400/40 hover:text-yellow-700 dark:hover:text-yellow-100"
            >
              <StatusIcon className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onEdit(plan);
              }}
              title="Edit plan"
              className="grid size-9 place-items-center rounded-full border border-border text-muted transition-colors hover:border-yellow-400/40 hover:text-yellow-700 dark:hover:text-yellow-100"
            >
              <RiEditLine className="size-4" aria-hidden />
            </button>
          </div>
        );
      },
    }),
  ];

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: plans,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (!plans.length) {
    return (
      <div className="grid min-h-[420px] place-items-center p-8 text-center">
        <div className="max-w-sm">
          <div className="mx-auto grid size-12 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 text-yellow-700 dark:text-yellow-100">
            <RiInboxLine className="size-5" />
          </div>
          <h3 className="mt-5 text-lg font-semibold text-foreground">No plans yet</h3>
          <p className="mt-2 text-sm leading-6 text-muted">
            Create your first plan to start attaching pricing terms to subscriptions.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[920px] text-left">
        <thead className="border-b border-border bg-surface-muted/70">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id} className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr
              key={row.id}
              onClick={() => onSelect(row.original)}
              className={cn(
                "cursor-pointer border-b border-border transition-colors hover:bg-yellow-400/[0.055]",
                selectedCode === row.original.code && "bg-yellow-400/[0.08] shadow-[inset_3px_0_0_rgba(234,179,8,0.9)]",
              )}
            >
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="px-4 py-4 align-middle">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
