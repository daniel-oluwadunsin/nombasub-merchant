"use client";

import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { toast } from "sonner";
import { RiEditLine, RiGlobalLine, RiInboxLine } from "react-icons/ri";
import type { Customer } from "@/features/customers/types/customer.types";
import {
  formatDateTime,
  initials,
} from "@/features/customers/utils/customer-format";
import { cn } from "@/lib/utils";

const columnHelper = createColumnHelper<Customer>();

function customerPortalUrl(customer: Customer) {
  const url = new URL("/portal/session", window.location.origin);
  url.searchParams.set("customer_id", customer.id);
  url.searchParams.set("tenant_id", customer.tenantId);
  return url.toString();
}

export function CustomersTable({
  customers,
  selectedCode,
  onSelect,
  onEdit,
}: {
  customers: Customer[];
  selectedCode: string | null;
  onSelect: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
}) {
  const columns = [
    columnHelper.accessor("name", {
      header: "Customer",
      cell: ({ row, getValue }) => (
        <div className="flex items-center gap-3">
          <div className="grid size-10 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 text-sm font-semibold text-yellow-700 dark:text-yellow-100">
            {initials(getValue(), row.original.email)}
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">
              {getValue() || row.original.email}
            </p>
            <p className="mt-1 font-mono text-xs text-muted">
              {row.original.code}
            </p>
          </div>
        </div>
      ),
    }),
    columnHelper.accessor("email", {
      header: "Email",
      cell: ({ getValue }) => (
        <span className="text-sm text-muted-strong">{getValue()}</span>
      ),
    }),
    columnHelper.accessor("phoneNumber", {
      header: "Phone",
      cell: ({ getValue }) => (
        <span className="text-sm text-muted">
          {getValue() || "Not provided"}
        </span>
      ),
    }),
    columnHelper.accessor("createdAt", {
      header: "Joined",
      cell: ({ getValue }) => (
        <span className="text-sm text-muted">{formatDateTime(getValue())}</span>
      ),
    }),
    columnHelper.display({
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={async (event) => {
              event.stopPropagation();
              await navigator.clipboard.writeText(customerPortalUrl(row.original));
              toast.success("Session link copied successfully");
            }}
            title="Copy customer portal link"
            className="grid size-9 place-items-center rounded-full border border-border text-muted transition-colors hover:border-yellow-400/40 hover:text-yellow-700 dark:hover:text-yellow-100"
          >
            <RiGlobalLine className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onEdit(row.original);
            }}
            title="Edit customer"
            className="grid size-9 place-items-center rounded-full border border-border text-muted transition-colors hover:border-yellow-400/40 hover:text-yellow-700 dark:hover:text-yellow-100"
          >
            <RiEditLine className="size-4" aria-hidden />
          </button>
        </div>
      ),
    }),
  ];

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: customers,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (!customers.length) {
    return (
      <div className="grid min-h-[420px] place-items-center p-8 text-center">
        <div className="max-w-sm">
          <div className="mx-auto grid size-12 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 text-yellow-700 dark:text-yellow-100">
            <RiInboxLine className="size-5" />
          </div>
          <h3 className="mt-5 text-lg font-semibold text-foreground">
            No customers yet
          </h3>
          <p className="mt-2 text-sm leading-6 text-muted">
            Create a customer profile before attaching subscriptions or payment
            sources.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[860px] text-left">
        <thead className="border-b border-border bg-surface-muted/70">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted"
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )}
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
                selectedCode === row.original.code &&
                  "bg-yellow-400/[0.08] shadow-[inset_3px_0_0_rgba(234,179,8,0.9)]",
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
