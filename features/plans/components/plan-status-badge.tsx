import { cn } from "@/lib/utils";
import type { PlanStatus } from "@/features/plans/types/plan.types";

export function PlanStatusBadge({ status }: { status: PlanStatus | string }) {
  const active = status === "active";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        active
          ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
          : "border-zinc-500/20 bg-zinc-500/10 text-zinc-600 dark:text-zinc-300",
      )}
    >
      <span className={cn("size-1.5 rounded-full", active ? "bg-emerald-500" : "bg-zinc-500")} />
      {active ? "Active" : "Inactive"}
    </span>
  );
}
