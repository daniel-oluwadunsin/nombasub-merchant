"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { RiBankLine, RiCalendarLine } from "react-icons/ri";
import { cardBrand } from "@/features/customers/utils/customer-format";

type PaymentSourceLike = {
  type: string;
  status?: string;
  expiresSoon?: boolean;
  expirationMailSent?: boolean;
  card?: {
    type?: string | null;
    last4Digits?: string | null;
    currency?: string | null;
    expiryMonth?: string | null;
    expiryYear?: string | null;
  } | null;
  bank?: {
    bankName?: string | null;
    bankCode?: string | null;
    accountName?: string | null;
    accountNumber?: string | null;
    last4?: string | null;
    mandateId?: string | null;
  } | null;
};

function DetailRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-border py-3">
      <span className="text-sm text-muted">{label}</span>
      <span className="max-w-[65%] text-right text-sm font-medium text-foreground">{value}</span>
    </div>
  );
}

function CardLogo({ type }: { type?: string | null }) {
  const brand = cardBrand(type);
  if (brand === "visa" || brand === "mastercard") {
    return <Image src={`/${brand}.svg`} alt={brand} width={34} height={22} className="h-6 w-auto" />;
  }
  return <RiCalendarLine className="size-5 text-muted" aria-hidden />;
}

export function PaymentSourceDetails({ source }: { source: PaymentSourceLike | null }) {
  if (!source) {
    return <p className="rounded-2xl border border-border bg-surface-muted p-4 text-sm text-muted">No payment source attached.</p>;
  }

  if (source.type === "card") {
    const brand = cardBrand(source.card?.type);
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-surface-muted p-3">
          <div className="flex min-w-0 items-center gap-3">
            <CardLogo type={source.card?.type} />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">
                {brand === "card" ? "Card" : brand} ending in {source.card?.last4Digits ?? "----"}
              </p>
              <p className="text-xs text-muted">
                Expires {source.card?.expiryMonth ?? "--"}/{source.card?.expiryYear ?? "--"}
              </p>
            </div>
          </div>
          {source.expiresSoon ? (
            <span className="shrink-0 rounded-full border border-yellow-500/25 bg-yellow-400/10 px-2.5 py-1 text-xs font-medium text-yellow-700 dark:text-yellow-100">
              Expiring soon
            </span>
          ) : null}
        </div>
        <DetailRow label="Status" value={source.status ?? "Not available"} />
        <DetailRow label="Currency" value={source.card?.currency ?? "Not available"} />
        <DetailRow label="Reminder sent" value={source.expirationMailSent ? "Yes" : "No"} />
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3 rounded-2xl bg-surface-muted p-3">
        <div className="grid size-9 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 text-yellow-700 dark:text-yellow-100">
          <RiBankLine className="size-5" aria-hidden />
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">{source.bank?.bankName ?? "Bank account"}</p>
          <p className="text-xs text-muted">{source.bank?.accountName ?? "Account name unavailable"}</p>
        </div>
      </div>
      <DetailRow label="Account number" value={source.bank?.accountNumber ?? source.bank?.last4 ?? "Not available"} />
      <DetailRow label="Account name" value={source.bank?.accountName ?? "Not available"} />
      <DetailRow label="Bank name" value={source.bank?.bankName ?? "Not available"} />
      <DetailRow label="Bank code" value={source.bank?.bankCode ?? "Not available"} />
      <DetailRow label="Mandate" value={<span className="font-mono">{source.bank?.mandateId ?? "Not available"}</span>} />
      <DetailRow label="Status" value={source.status ?? "Not available"} />
    </div>
  );
}
