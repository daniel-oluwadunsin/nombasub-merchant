import { cn } from "@/lib/utils";

const styles: Record<string, string> = {
  completed: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  pending: "border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  queued: "border-yellow-500/25 bg-yellow-400/10 text-yellow-700 dark:text-yellow-100",
  failed: "border-red-500/25 bg-red-500/10 text-red-700 dark:text-red-300",
  refunded: "border-violet-500/25 bg-violet-500/10 text-violet-700 dark:text-violet-300",
};

export function SettlementStatusBadge({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium capitalize",
        styles[normalized] ?? "border-border bg-surface-muted text-muted-strong",
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {normalized}
    </span>
  );
}
