"use client";

import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { RiBookOpenLine } from "react-icons/ri";
import { DeliveryStatusBadge } from "@/features/webhook-deliveries/components/delivery-status-badge";
import { StatusCodeBadge } from "@/features/webhook-deliveries/components/status-code-badge";
import { WebhookDeliveryRow } from "@/features/webhook-deliveries/components/webhook-delivery-row";
import type { WebhookDeliveryListItem } from "@/features/webhook-deliveries/types/webhook-delivery.types";
import {
  formatTime,
  formatWebhookEventType,
  shortId,
  shortUrl,
} from "@/features/webhook-deliveries/utils/webhook-delivery-format";

const columnHelper = createColumnHelper<WebhookDeliveryListItem>();

const columns = [
  columnHelper.accessor("eventType", {
    header: "Event",
    cell: ({ row, getValue }) => (
      <div>
        <p className="font-mono text-sm font-semibold text-foreground">{formatWebhookEventType(getValue())}</p>
        <p className="mt-1 font-mono text-xs text-muted">{shortId(row.original.id)}</p>
      </div>
    ),
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => <DeliveryStatusBadge status={getValue()} />,
  }),
  columnHelper.accessor("latestAttempt.statusCode", {
    header: "Code",
    cell: ({ getValue }) => <StatusCodeBadge statusCode={getValue()} />,
  }),
  columnHelper.accessor("endpointUrl", {
    header: "Endpoint",
    cell: ({ getValue }) => <span className="block max-w-[260px] truncate font-mono text-xs text-muted">{shortUrl(getValue())}</span>,
  }),
  columnHelper.display({
    id: "attempts",
    header: "Attempts",
    cell: ({ row }) => (
      <span className="font-mono text-xs text-muted-strong">
        {row.original.retryCount}/{row.original.maxAttemptCount}
      </span>
    ),
  }),
  columnHelper.accessor("createdAt", {
    header: "Created",
    cell: ({ getValue }) => <span className="text-sm text-muted">{formatTime(getValue())}</span>,
  }),
];

export function WebhookDeliveryList({
  deliveries,
  selectedId,
  onSelect,
}: {
  deliveries: WebhookDeliveryListItem[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: deliveries,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (!deliveries.length) {
    return (
      <div className="grid min-h-[420px] place-items-center p-8 text-center">
        <div className="max-w-sm">
          <div className="mx-auto grid size-12 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 text-yellow-700 dark:text-yellow-100">
            <RiBookOpenLine className="size-5" />
          </div>
          <h3 className="mt-5 text-lg font-semibold text-foreground">No webhook deliveries yet</h3>
          <p className="mt-2 text-sm leading-6 text-muted">
            Nombasub will show outbound webhook events here after invoices, payments, subscriptions, or mandates emit merchant events.
          </p>
          <a
            href="http://nombasub.mintlify.site/"
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex rounded-full border border-border px-4 py-2 text-sm font-medium text-yellow-700 transition-colors hover:border-yellow-400/40 dark:text-yellow-100"
          >
            Open developer docs
          </a>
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
            <WebhookDeliveryRow
              key={row.id}
              row={row}
              selected={selectedId === row.original.id}
              onSelect={() => onSelect(row.original.id)}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
