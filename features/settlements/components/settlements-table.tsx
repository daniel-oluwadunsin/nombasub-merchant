"use client";

import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { RiInboxLine } from "react-icons/ri";
import { SettlementStatusBadge } from "@/features/settlements/components/settlement-status-badge";
import type { SettlementPayout } from "@/features/settlements/types/settlement.types";
import { formatDateTime, formatMoney } from "@/features/settlements/utils/settlement-format";
import { cn } from "@/lib/utils";

const columnHelper = createColumnHelper<SettlementPayout>();

export function SettlementsTable({
  payouts,
  selectedId,
  onSelect,
}: {
  payouts: SettlementPayout[];
  selectedId: string | null;
  onSelect: (payout: SettlementPayout) => void;
}) {
  const columns = [
    columnHelper.accessor("reference", {
      header: "Payout",
      cell: ({ row, getValue }) => (
        <div>
          <p className="font-mono text-sm font-semibold text-foreground">{getValue()}</p>
          <p className="mt-1 font-mono text-xs text-muted">{row.original.id}</p>
        </div>
      ),
    }),
    columnHelper.accessor("amount", {
      header: "Amount",
      cell: ({ row, getValue }) => (
        <span className="font-mono text-sm font-semibold text-foreground">{formatMoney(getValue(), row.original.currency)}</span>
      ),
    }),
    columnHelper.accessor("status", {
      header: "Status",
      cell: ({ getValue }) => <SettlementStatusBadge status={getValue()} />,
    }),
    columnHelper.accessor("settlementCount", {
      header: "Settlements",
      cell: ({ getValue }) => <span className="text-sm text-muted-strong">{getValue().toLocaleString()}</span>,
    }),
    columnHelper.accessor("processedAt", {
      header: "Paid out",
      cell: ({ getValue }) => <span className="text-sm text-muted">{formatDateTime(getValue())}</span>,
    }),
    columnHelper.accessor("createdAt", {
      header: "Enqueued",
      cell: ({ getValue }) => <span className="text-sm text-muted">{formatDateTime(getValue())}</span>,
    }),
  ];

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: payouts,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (!payouts.length) {
    return (
      <div className="grid min-h-[420px] place-items-center p-8 text-center">
        <div className="max-w-sm">
          <div className="mx-auto grid size-12 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 text-yellow-700 dark:text-yellow-100">
            <RiInboxLine className="size-5" />
          </div>
          <h3 className="mt-5 text-lg font-semibold text-foreground">No settlement payouts yet</h3>
          <p className="mt-2 text-sm leading-6 text-muted">Completed and queued payout batches will appear here.</p>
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
                selectedId === row.original.id && "bg-yellow-400/[0.08] shadow-[inset_3px_0_0_rgba(234,179,8,0.9)]",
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
