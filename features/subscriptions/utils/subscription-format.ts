export function formatSubscriptionMoney(value: number, currency = "NGN") {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value / 100);
}

export function formatSubscriptionInterval(interval: string, count?: number | null) {
  const label = interval.replace("-", " ");
  if (!count || count === 1) return label;
  return `every ${count} ${label}s`;
}

export function formatDateOnly(date?: string | null) {
  if (!date) return "Not available";
  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "long",
  }).format(new Date(date));
}

export function formatSubscribedFor(days: number) {
  if (days <= 0) return "Less than a day";
  if (days === 1) return "1 day";
  return `${days.toLocaleString()} days`;
}

export function formatStatus(status: string) {
  return status.replace("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

export function formatPaymentSource(source: {
  type: string;
  card?: { type?: string | null; last4Digits?: string | null; expiryMonth?: string | null; expiryYear?: string | null } | null;
  bank?: { bankName?: string | null; accountName?: string | null; accountNumber?: string | null; last4?: string | null; mandateId?: string | null } | null;
} | null) {
  if (!source) return "No payment source";
  if (source.type === "card" && source.card) {
    const brand = source.card.type || "Card";
    const last4 = source.card.last4Digits ? ` ${source.card.last4Digits}` : "";
    const expiry =
      source.card.expiryMonth && source.card.expiryYear
        ? ` - expires ${formatCardExpiry(source.card.expiryMonth, source.card.expiryYear)}`
        : "";
    return `${brand}${last4}${expiry}`;
  }
  if (source.type === "bank" && source.bank) {
    const bank = source.bank.bankName || "Bank account";
    const account = source.bank.accountName || "Account";
    const last4 = source.bank.last4 || source.bank.accountNumber?.slice(-4);
    return `${bank} - ${account}${last4 ? ` ending ${last4}` : ""}`;
  }
  return source.type;
}

function formatCardExpiry(month: string, year: string) {
  const numericMonth = Number(month);
  const numericYear = Number(year);
  if (!numericMonth || !numericYear) return `${month}/${year}`;
  return new Intl.DateTimeFormat("en-NG", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(numericYear, numericMonth, 0));
}
