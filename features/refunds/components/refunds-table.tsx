"use client";

import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { RiInboxLine } from "react-icons/ri";
import type { Refund } from "@/features/refunds/types/refund.types";
import { formatDateTime, formatRefundAmount } from "@/features/refunds/utils/refund-format";
import { cn } from "@/lib/utils";

const columnHelper = createColumnHelper<Refund>();

export function RefundsTable({
  refunds,
  selectedId,
  onSelect,
}: {
  refunds: Refund[];
  selectedId: string | null;
  onSelect: (refund: Refund) => void;
}) {
  const columns = [
    columnHelper.accessor("id", {
      header: "Refund",
      cell: ({ row, getValue }) => (
        <div>
          <p className="font-mono text-sm font-semibold text-foreground">{getValue()}</p>
          <p className="mt-1 text-xs text-muted">Invoice {row.original.invoice?.code ?? "Not available"}</p>
        </div>
      ),
    }),
    columnHelper.accessor("amount", {
      header: "Amount",
      cell: ({ row, getValue }) => (
        <span className="font-mono text-sm font-semibold text-foreground">{formatRefundAmount(getValue(), row.original.currency)}</span>
      ),
    }),
    columnHelper.accessor("reason", {
      header: "Reason",
      cell: ({ getValue }) => <span className="line-clamp-1 text-sm text-muted-strong">{getValue() ?? "Not provided"}</span>,
    }),
    columnHelper.accessor("etaTo", {
      header: "ETA",
      cell: ({ getValue }) => <span className="text-sm text-muted">{formatDateTime(getValue())}</span>,
    }),
    columnHelper.accessor("createdAt", {
      header: "Initiated",
      cell: ({ getValue }) => <span className="text-sm text-muted">{formatDateTime(getValue())}</span>,
    }),
  ];

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: refunds,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (!refunds.length) {
    return (
      <div className="grid min-h-[420px] place-items-center p-8 text-center">
        <div className="max-w-sm">
          <div className="mx-auto grid size-12 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 text-yellow-700 dark:text-yellow-100">
            <RiInboxLine className="size-5" />
          </div>
          <h3 className="mt-5 text-lg font-semibold text-foreground">No refunds yet</h3>
          <p className="mt-2 text-sm leading-6 text-muted">Refunds initiated from invoices or payments will appear here.</p>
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
