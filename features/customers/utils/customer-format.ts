export function formatMoney(value: number, currency = "NGN") {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value / 100);
}

export function formatDateTime(date?: string | null) {
  if (!date) return "Not available";
  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

export function formatInterval(interval: string, count?: number | null) {
  if (!count || count === 1) return interval.replace("-", " ");
  return `${count} ${interval.replace("-", " ")}s`;
}

export function initials(name?: string | null, email?: string) {
  const source = name?.trim() || email || "Customer";
  return source
    .split(/[ @._-]/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function cardBrand(type?: string | null) {
  const value = (type ?? "").toLowerCase();
  if (value.includes("visa")) return "visa";
  if (value.includes("master")) return "mastercard";
  return "card";
}
