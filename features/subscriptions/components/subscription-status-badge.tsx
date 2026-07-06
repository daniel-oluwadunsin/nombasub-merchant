import { cn } from "@/lib/utils";
import { formatStatus } from "@/features/subscriptions/utils/subscription-format";

const statusStyles: Record<string, string> = {
  active: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-100",
  paused: "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-100",
  past_due: "border-orange-500/25 bg-orange-500/10 text-orange-700 dark:text-orange-100",
  canceled: "border-red-500/25 bg-red-500/10 text-red-700 dark:text-red-100",
  expired: "border-zinc-500/25 bg-zinc-500/10 text-zinc-700 dark:text-zinc-200",
};

export function SubscriptionStatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold",
        statusStyles[status] ?? "border-border bg-surface-muted text-muted",
      )}
    >
      {formatStatus(status)}
    </span>
  );
}
