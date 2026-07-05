"use client";

import Image from "next/image";
import { useState } from "react";
import type { ReactNode } from "react";
import {
  RiArrowDownSLine,
  RiBankLine,
  RiCalendarLine,
  RiMailSendLine,
  RiUser3Line,
} from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { DetailSidebar } from "@/components/ui/detail-sidebar";
import { useCustomer } from "@/features/customers/hooks/use-customer";
import { useRemindCardExpiry } from "@/features/customers/hooks/use-remind-card-expiry";
import type {
  CustomerPaymentSource,
  CustomerSubscription,
} from "@/features/customers/types/customer.types";
import {
  cardBrand,
  formatDateTime,
  formatInterval,
  formatMoney,
  initials,
} from "@/features/customers/utils/customer-format";
import { cn } from "@/lib/utils";

function SummaryCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-surface-muted p-4">
      <p className="text-xs uppercase tracking-[0.14em] text-muted">{label}</p>
      <p className="mt-2 text-lg font-semibold text-foreground">{value}</p>
    </div>
  );
}

function Accordion({
  title,
  subtitle,
  trailing,
  indicator,
  children,
  defaultOpen = false,
}: {
  title: string;
  subtitle?: string;
  trailing?: string;
  indicator?: "success" | "danger" | "muted";
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const indicatorClass =
    indicator === "success"
      ? "bg-emerald-500"
      : indicator === "danger"
        ? "bg-red-500"
        : "bg-zinc-400";

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-surface">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-4 p-4 text-left transition-colors hover:bg-surface-muted"
      >
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={cn("size-2.5 shrink-0 rounded-full", indicatorClass)}
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">
              {title}
            </p>
            {subtitle ? (
              <p className="mt-1 truncate font-mono text-xs text-muted">
                {subtitle}
              </p>
            ) : null}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          {trailing ? (
            <span className="font-mono text-sm font-semibold text-foreground">
              {trailing}
            </span>
          ) : null}
          <RiArrowDownSLine
            className={cn(
              "size-5 text-muted transition-transform",
              open && "rotate-180",
            )}
          />
        </div>
      </button>
      {open ? (
        <div className="border-t border-border p-4">{children}</div>
      ) : null}
    </article>
  );
}

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-2">
      <span className="text-sm text-muted">{label}</span>
      <span className="max-w-[62%] text-right text-sm font-medium text-foreground">
        {value}
      </span>
    </div>
  );
}

function CardLogo({ type }: { type?: string | null }) {
  const brand = cardBrand(type);
  if (brand === "visa" || brand === "mastercard") {
    return (
      <Image
        src={`/${brand}.svg`}
        alt={brand}
        width={34}
        height={22}
        className="h-3 w-auto"
      />
    );
  }
  return <RiCalendarLine className="size-5 text-muted" aria-hidden />;
}

function PaymentSourceDetails({
  source,
  customerCode,
}: {
  source: CustomerPaymentSource;
  customerCode: string;
}) {
  const remind = useRemindCardExpiry();
  const isCard = source.type === "card";
  const brand = cardBrand(source.card?.type);

  if (isCard) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-surface-muted p-3">
          <div className="flex items-center gap-3">
            <CardLogo type={source.card?.type} />
            <div>
              <p className="text-sm font-semibold text-foreground">
                {brand === "card" ? "Card" : brand} ending in{" "}
                {source.card?.last4Digits ?? "----"}
              </p>
              <p className="text-xs text-muted">
                Expires {source.card?.expiryMonth ?? "--"}/
                {source.card?.expiryYear ?? "--"}
              </p>
            </div>
          </div>
          {source.expiresSoon ? (
            <span className="rounded-full border border-yellow-500/25 bg-yellow-400/10 px-2.5 py-1 text-xs font-medium text-yellow-700 dark:text-yellow-100">
              Expiring soon
            </span>
          ) : null}
        </div>
        <DetailRow label="Status" value={source.status} />
        <DetailRow
          label="Currency"
          value={source.card?.currency ?? "Not available"}
        />
        <DetailRow
          label="Reminder sent"
          value={source.expirationMailSent ? "Yes" : "No"}
        />
        <Button
          type="button"
          variant="secondary"
          className="mt-2 h-10"
          loading={remind.isPending}
          onClick={() =>
            remind.mutate({
              emailOrCode: customerCode,
              paymentSourceId: source.id,
            })
          }
        >
          {!remind.isPending ? (
            <RiMailSendLine className="size-4" aria-hidden />
          ) : null}
          Remind customer
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <DetailRow
        label="Account number"
        value={source.bank?.accountNumber ?? "Not available"}
      />
      <DetailRow
        label="Account name"
        value={source.bank?.accountName ?? "Not available"}
      />
      <DetailRow
        label="Bank name"
        value={source.bank?.bankName ?? "Not available"}
      />
      <DetailRow
        label="Mandate"
        value={source.bank?.mandateId ?? "Not available"}
      />
    </div>
  );
}

function SubscriptionDetails({
  subscription,
}: {
  subscription: CustomerSubscription;
}) {
  const source = subscription.paymentSource;

  return (
    <div className="space-y-2">
      <DetailRow
        label="Amount"
        value={`${formatMoney(subscription.amount, subscription.currency)}/${formatInterval(subscription.interval, subscription.intervalCount)}`}
      />
      <DetailRow
        label="Subscription code"
        value={<span className="font-mono">{subscription.code}</span>}
      />
      <DetailRow
        label="Plan"
        value={`${subscription.plan.name} (${subscription.plan.code})`}
      />
      <DetailRow
        label="Total invoices paid"
        value={subscription.totalInvoicesPaid.toLocaleString()}
      />
      <DetailRow
        label="Next charge"
        value={formatDateTime(subscription.nextChargeAt)}
      />
      <DetailRow
        label="Last charged"
        value={formatDateTime(subscription.lastChargedAt)}
      />
      <DetailRow
        label="Started"
        value={formatDateTime(subscription.startedAt)}
      />
      <DetailRow label="Status" value={subscription.status} />
      {source?.type === "card" ? (
        <DetailRow
          label="Card used"
          value={
            <span className="inline-flex items-center justify-end gap-2">
              <CardLogo type={source.card?.type} />
              ending in {source.card?.last4Digits ?? "----"}
            </span>
          }
        />
      ) : source?.type === "bank" ? (
        <>
          <DetailRow
            label="Account number"
            value={source.bank?.accountNumber ?? "Not available"}
          />
          <DetailRow
            label="Account name"
            value={source.bank?.accountName ?? "Not available"}
          />
          <DetailRow
            label="Bank name"
            value={source.bank?.bankName ?? "Not available"}
          />
        </>
      ) : null}
    </div>
  );
}

export function CustomerDetailSidebar({
  customerCode,
  onClose,
}: {
  customerCode: string | null;
  onClose: () => void;
}) {
  const customer = useCustomer(customerCode);
  const data = customer.data?.data;

  return (
    <DetailSidebar
      open={Boolean(customerCode)}
      title={data?.customer.name || data?.customer.email || "Customer details"}
      subtitle={data?.customer.code}
      onClose={onClose}
      className="max-w-4xl"
    >
      {customer.isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 10 }).map((_, index) => (
            <div
              key={index}
              className="h-16 animate-pulse rounded-2xl bg-surface-muted"
            />
          ))}
        </div>
      ) : data ? (
        <div className="space-y-6">
          <section className="flex flex-col gap-4 rounded-3xl border border-border bg-surface-muted p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="grid size-16 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 text-xl font-semibold text-yellow-700 dark:text-yellow-100">
                {initials(data.customer.name, data.customer.email)}
              </div>
              <div>
                <p className="text-lg font-semibold text-foreground">
                  {data.customer.name || data.customer.email}
                </p>
                <p className="mt-1 text-sm text-muted">{data.customer.email}</p>
                <p className="mt-1 text-sm text-muted">
                  {data.customer.phoneNumber || "No phone number"}
                </p>
              </div>
            </div>
            <RiUser3Line
              className="hidden size-10 text-yellow-700 dark:text-yellow-100 sm:block"
              aria-hidden
            />
          </section>

          <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <SummaryCard
              label="Lifetime value"
              value={formatMoney(
                data.summary.lifetimeValue,
                data.summary.currency,
              )}
            />
            <SummaryCard
              label="Active subscriptions"
              value={data.summary.activeSubscriptions.toLocaleString()}
            />
            <SummaryCard
              label="Earliest paid invoice"
              value={formatDateTime(data.summary.earliestInvoicePaidAt)}
            />
            <SummaryCard
              label="Date joined"
              value={formatDateTime(data.summary.dateJoined)}
            />
          </section>

          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-foreground">
                Subscriptions
              </h3>
              <span className="text-sm text-muted">
                {data.subscriptions.length.toLocaleString()}
              </span>
            </div>
            {data.subscriptions.length ? (
              data.subscriptions.map((subscription, index) => (
                <Accordion
                  key={subscription.id}
                  title={subscription.plan.name || "Subscription"}
                  subtitle={subscription.code}
                  trailing={`${formatMoney(subscription.amount, subscription.currency)}/${formatInterval(subscription.interval, subscription.intervalCount)}`}
                  indicator={
                    subscription.status === "active" ? "success" : "danger"
                  }
                  defaultOpen={index === 0}
                >
                  <SubscriptionDetails subscription={subscription} />
                </Accordion>
              ))
            ) : (
              <p className="rounded-2xl border border-border bg-surface-muted p-4 text-sm text-muted">
                No subscriptions found for this customer.
              </p>
            )}
          </section>

          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-foreground">
                Payment sources
              </h3>
              <span className="text-sm text-muted">
                {data.paymentSources.length.toLocaleString()}
              </span>
            </div>
            {data.paymentSources.length ? (
              data.paymentSources.map((source) => (
                <Accordion
                  key={source.id}
                  title={
                    source.type === "card"
                      ? `Card ending in ${source.card?.last4Digits ?? "----"}`
                      : source.bank?.bankName || "Bank account"
                  }
                  subtitle={source.status}
                  trailing={
                    source.type === "card"
                      ? `${source.card?.expiryMonth ?? "--"}/${source.card?.expiryYear ?? "--"}`
                      : (source.bank?.accountNumber ?? undefined)
                  }
                  indicator={source.status === "active" ? "success" : "muted"}
                >
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                    {source.type === "bank" ? (
                      <RiBankLine className="size-4 text-yellow-700 dark:text-yellow-100" />
                    ) : (
                      <CardLogo type={source.card?.type} />
                    )}
                    {source.type === "bank" ? "Bank details" : "Card details"}
                  </div>
                  <PaymentSourceDetails
                    source={source}
                    customerCode={data.customer.code}
                  />
                </Accordion>
              ))
            ) : (
              <p className="rounded-2xl border border-border bg-surface-muted p-4 text-sm text-muted">
                No payment sources found for this customer.
              </p>
            )}
          </section>
        </div>
      ) : (
        <p className="text-sm text-muted">
          Customer details could not be loaded.
        </p>
      )}
    </DetailSidebar>
  );
}
