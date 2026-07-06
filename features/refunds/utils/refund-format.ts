export function formatRefundAmount(value: number, currency = "NGN") {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatInvoiceAmount(value: number, currency = "NGN") {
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

export function cardBrand(type?: string | null) {
  const value = (type ?? "").toLowerCase();
  if (value.includes("visa")) return "visa";
  if (value.includes("master")) return "mastercard";
  return "card";
}
