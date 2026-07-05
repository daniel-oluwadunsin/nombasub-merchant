import { cn } from "@/lib/utils";
import { getStatusCodeTone } from "@/features/webhook-deliveries/utils/webhook-delivery-format";

const toneStyles = {
  success: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  info: "border-yellow-500/25 bg-yellow-400/10 text-yellow-700 dark:text-yellow-100",
  error: "border-red-500/25 bg-red-500/10 text-red-700 dark:text-red-300",
  unknown: "border-border bg-surface-muted text-muted",
};

export function StatusCodeBadge({ statusCode }: { statusCode?: number | null }) {
  const tone = getStatusCodeTone(statusCode);
  return (
    <span className={cn("inline-flex rounded-md border px-2 py-0.5 font-mono text-xs", toneStyles[tone])}>
      {statusCode || "—"}
    </span>
  );
}
