"use client";

import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { RiExternalLinkLine, RiEyeLine, RiInboxLine, RiLinkM } from "react-icons/ri";
import { SubscriptionStatusBadge } from "@/features/subscriptions/components/subscription-status-badge";
import type { Subscription } from "@/features/subscriptions/types/subscription.types";
import {
  formatSubscriptionInterval,
  formatSubscriptionMoney,
} from "@/features/subscriptions/utils/subscription-format";
import { cn } from "@/lib/utils";

const columnHelper = createColumnHelper<Subscription>();

export function SubscriptionsTable({
  subscriptions,
  selectedCode,
  generatingCode,
  onSelect,
  onGenerateLink,
}: {
  subscriptions: Subscription[];
  selectedCode: string | null;
  generatingCode?: string | null;
  onSelect: (subscription: Subscription) => void;
  onGenerateLink: (subscription: Subscription) => void;
}) {
  const columns = [
    columnHelper.accessor("plan.name", {
      header: "Plan",
      cell: ({ row, getValue }) => (
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold text-foreground">{getValue() || "No plan"}</p>
            <SubscriptionStatusBadge status={row.original.status} />
          </div>
          <p className="mt-1 font-mono text-xs text-muted">{row.original.code}</p>
        </div>
      ),
    }),
    columnHelper.accessor("customer.email", {
      header: "Subscriber",
      cell: ({ row, getValue }) => (
        <div>
          <p className="text-sm font-medium text-foreground">{row.original.customer.name || getValue()}</p>
          {row.original.customer.name ? <p className="mt-1 text-xs text-muted">{getValue()}</p> : null}
        </div>
      ),
    }),
    columnHelper.accessor("amount", {
      header: "Amount",
      cell: ({ row, getValue }) => (
        <span className="font-mono text-sm font-semibold text-foreground">
          {formatSubscriptionMoney(getValue(), row.original.currency)}/{formatSubscriptionInterval(row.original.interval, row.original.intervalCount)}
        </span>
      ),
    }),
    columnHelper.display({
      id: "actions",
      header: "",
      cell: ({ row }) => {
        const subscription = row.original;
        const isGenerating = generatingCode === subscription.code;
        return (
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onSelect(subscription);
              }}
              title="View subscription"
              className="grid size-9 place-items-center rounded-full border border-border text-muted transition-colors hover:border-yellow-400/40 hover:text-yellow-700 dark:hover:text-yellow-100"
            >
              <RiEyeLine className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onGenerateLink(subscription);
              }}
              title={subscription.canGenerateCheckoutLink ? "Generate checkout link" : "Checkout link unavailable"}
              disabled={!subscription.canGenerateCheckoutLink || isGenerating}
              className={cn(
                "grid size-9 place-items-center rounded-full border border-border text-muted transition-colors hover:border-yellow-400/40 hover:text-yellow-700 disabled:pointer-events-none disabled:opacity-40 dark:hover:text-yellow-100",
                isGenerating && "animate-pulse",
              )}
            >
              {subscription.latestInvoice?.checkoutLink ? (
                <RiExternalLinkLine className="size-4" aria-hidden />
              ) : (
                <RiLinkM className="size-4" aria-hidden />
              )}
            </button>
          </div>
        );
      },
    }),
  ];

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: subscriptions,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (!subscriptions.length) {
    return (
      <div className="grid min-h-[420px] place-items-center p-8 text-center">
        <div className="max-w-sm">
          <div className="mx-auto grid size-12 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 text-yellow-700 dark:text-yellow-100">
            <RiInboxLine className="size-5" />
          </div>
          <h3 className="mt-5 text-lg font-semibold text-foreground">No subscriptions yet</h3>
          <p className="mt-2 text-sm leading-6 text-muted">
            Create a subscription to start tracking recurring customer billing.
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
