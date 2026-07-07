"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  RiBankCardLine,
  RiLineChartLine,
  RiRepeatLine,
  RiSecurePaymentLine,
} from "react-icons/ri";
import { usePortalAnalytics } from "@/features/portal/hooks/use-portal-data";

function money(value: number, currency = "NGN") {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value / 100);
}

function labelize(value: string) {
  return value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function MetricCard({
  label,
  value,
  helper,
  icon: Icon,
}: {
  label: string;
  value: string;
  helper: string;
  icon: typeof RiLineChartLine;
}) {
  return (
    <article className="rounded-2xl border border-border bg-surface p-5 shadow-sm dark:bg-white/[0.045]">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-muted">{label}</p>
        <div className="grid size-10 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 text-yellow-700 dark:border-yellow-200/20 dark:bg-yellow-200/10 dark:text-yellow-100">
          <Icon className="size-5" aria-hidden />
        </div>
      </div>
      <p className="mt-4 text-2xl font-semibold tracking-tight text-foreground">{value}</p>
      <p className="mt-2 text-sm text-muted">{helper}</p>
    </article>
  );
}

export default function PortalAnalyticsPage() {
  const analytics = usePortalAnalytics();
  const data = analytics.data?.data;
  const currency = data?.currency ?? "NGN";

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border pb-6 xl:flex-row xl:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-yellow-700 dark:text-yellow-100/80">
            Customer portal
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Subscription analytics
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Your subscription activity, payment methods, and spending history.
          </p>
        </div>
      </header>

      {analytics.isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-36 animate-pulse rounded-2xl border border-border bg-surface-muted" />
          ))}
        </div>
      ) : data ? (
        <>
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <MetricCard label="Subscriptions" value={data.totalSubscriptions.toLocaleString()} helper={`${data.activeSubscriptions.toLocaleString()} active`} icon={RiRepeatLine} />
            <MetricCard label="Cards" value={data.totalCards.toLocaleString()} helper="Active card payment methods" icon={RiBankCardLine} />
            <MetricCard label="Direct debits" value={data.totalDirectDebits.toLocaleString()} helper="Active bank mandates" icon={RiSecurePaymentLine} />
            <MetricCard label="Total spent" value={money(data.totalSpent, currency)} helper="Paid invoices in this portal" icon={RiLineChartLine} />
          </section>

          <section className="grid gap-4 xl:grid-cols-[1.5fr_0.9fr]">
            <article className="rounded-2xl border border-border bg-surface p-5 shadow-sm dark:bg-white/[0.045]">
              <div>
                <p className="text-sm font-semibold text-foreground">Amount spent trend</p>
                <p className="mt-1 text-sm text-muted">Paid invoice value over time.</p>
              </div>
              <div className="mt-6 h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data.amountSpentTrend}>
                    <defs>
                      <linearGradient id="portalSpent" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#facc15" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#facc15" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(161,161,170,0.22)" />
                    <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#71717a" }} />
                    <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#71717a" }} tickFormatter={(value) => money(Number(value), currency)} />
                    <Tooltip formatter={(value) => money(Number(value), currency)} contentStyle={{ borderRadius: 12, border: "1px solid rgba(161,161,170,0.25)" }} />
                    <Area type="monotone" dataKey="amount" stroke="#ca8a04" fill="url(#portalSpent)" strokeWidth={2.5} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </article>

            <article className="rounded-2xl border border-border bg-surface p-5 shadow-sm dark:bg-white/[0.045]">
              <p className="text-sm font-semibold text-foreground">Breakdowns</p>
              <div className="mt-5 space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Subscriptions</p>
                  <div className="mt-3 space-y-3">
                    {data.subscriptionStatusData.map((item) => (
                      <div key={item.label} className="flex items-center justify-between rounded-xl border border-border bg-surface-muted px-4 py-3">
                        <span className="text-sm text-muted-strong">{labelize(item.label)}</span>
                        <span className="font-mono text-sm font-semibold">{item.count}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Payment methods</p>
                  <div className="mt-3 space-y-3">
                    {data.paymentSourceData.map((item) => (
                      <div key={item.label} className="flex items-center justify-between rounded-xl border border-border bg-surface-muted px-4 py-3">
                        <span className="text-sm text-muted-strong">{labelize(item.label)}</span>
                        <span className="font-mono text-sm font-semibold">{item.count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </section>
        </>
      ) : (
        <div className="rounded-2xl border border-red-400/20 bg-red-500/10 p-5 text-sm text-red-700 dark:text-red-100">
          Unable to load portal analytics.
        </div>
      )}
    </div>
  );
}
