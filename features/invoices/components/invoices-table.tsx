"use client";

import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { RiFileList3Line, RiInboxLine } from "react-icons/ri";
import { InvoiceStatusBadge } from "@/features/invoices/components/invoice-status-badge";
import type { Invoice } from "@/features/invoices/types/invoice.types";
import { formatDateTime, formatInvoiceAmount } from "@/features/invoices/utils/invoice-format";
import { cn } from "@/lib/utils";

const columnHelper = createColumnHelper<Invoice>();

export function InvoicesTable({
  invoices,
  selectedCode,
  onSelect,
}: {
  invoices: Invoice[];
  selectedCode: string | null;
  onSelect: (invoice: Invoice) => void;
}) {
  const columns = [
    columnHelper.accessor("plan.name", {
      header: "Plan",
      cell: ({ row, getValue }) => (
        <div>
          <p className="text-sm font-semibold text-foreground">{getValue() || "No plan"}</p>
          <p className="mt-1 font-mono text-xs text-muted">{row.original.code}</p>
        </div>
      ),
    }),
    columnHelper.accessor("amountDue", {
      header: "Amount due",
      cell: ({ row, getValue }) => (
        <span className="font-mono text-sm font-semibold text-foreground">
          {formatInvoiceAmount(getValue(), row.original.currency)}
        </span>
      ),
    }),
    columnHelper.accessor("status", {
      header: "Status",
      cell: ({ getValue }) => <InvoiceStatusBadge status={getValue()} />,
    }),
    columnHelper.accessor("createdAt", {
      header: "Issued",
      cell: ({ getValue }) => <span className="text-sm text-muted">{formatDateTime(getValue())}</span>,
    }),
    columnHelper.display({
      id: "actions",
      header: "",
      cell: () => (
        <div className="flex justify-end">
          <span className="grid size-9 place-items-center rounded-full border border-border text-muted">
            <RiFileList3Line className="size-4" aria-hidden />
          </span>
        </div>
      ),
    }),
  ];

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: invoices,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (!invoices.length) {
    return (
      <div className="grid min-h-[420px] place-items-center p-8 text-center">
        <div className="max-w-sm">
          <div className="mx-auto grid size-12 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 text-yellow-700 dark:text-yellow-100">
            <RiInboxLine className="size-5" />
          </div>
          <h3 className="mt-5 text-lg font-semibold text-foreground">No invoices yet</h3>
          <p className="mt-2 text-sm leading-6 text-muted">
            Invoices created by subscription billing cycles will appear here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[820px] text-left">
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
