import { cn } from "@/lib/utils";
import { formatInvoiceStatus } from "@/features/invoices/utils/invoice-format";

const statusStyles: Record<string, string> = {
  draft: "border-zinc-500/25 bg-zinc-500/10 text-zinc-700 dark:text-zinc-200",
  open: "border-blue-500/25 bg-blue-500/10 text-blue-700 dark:text-blue-100",
  paid: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-100",
  failed: "border-red-500/25 bg-red-500/10 text-red-700 dark:text-red-100",
  refunded: "border-violet-500/25 bg-violet-500/10 text-violet-700 dark:text-violet-200",
};

export function InvoiceStatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold",
        statusStyles[status] ?? "border-border bg-surface-muted text-muted",
      )}
    >
      {formatInvoiceStatus(status)}
    </span>
  );
}
