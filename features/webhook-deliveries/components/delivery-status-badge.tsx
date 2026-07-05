import { cn } from "@/lib/utils";

const statusStyles: Record<string, string> = {
  success: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  delivered: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  failed: "border-red-500/25 bg-red-500/10 text-red-700 dark:text-red-300",
  retrying: "border-yellow-500/25 bg-yellow-400/10 text-yellow-700 dark:text-yellow-100",
  pending: "border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  processing: "border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300",
};

export function DeliveryStatusBadge({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium capitalize",
        statusStyles[normalized] ?? "border-border bg-surface-muted text-muted-strong",
      )}
    >
      <span className="size-1.5 rounded-full bg-current shadow-[0_0_10px_currentColor]" />
      {normalized}
    </span>
  );
}
