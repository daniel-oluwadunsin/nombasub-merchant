import type { PlanInterval, PlanStatus } from "@/features/plans/types/plan.types";

export function formatMoney(value: number, currency = "NGN") {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value / 100);
}

export function formatPlanInterval(interval: PlanInterval | string, count?: number | null) {
  const label = interval.replace("-", " ");
  if (!count || count === 1) return label;
  return `Every ${count} ${label}s`;
}

export function formatPlanStatus(status: PlanStatus | string) {
  return status.charAt(0).toUpperCase() + status.slice(1);
}

export function formatDateTime(date: string) {
  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}
