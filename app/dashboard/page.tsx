"use client";

import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  RiArrowUpLine,
  RiBankCardLine,
  RiFileList3Line,
  RiFlashlightLine,
  RiGroupLine,
  RiLineChartLine,
  RiPieChartLine,
  RiRepeatLine,
} from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { DateRangeFilter } from "@/components/ui/dashboard-controls";
import { ApiError } from "@/lib/api/client";
import { useDashboardAnalytics } from "@/features/dashboard/hooks/use-dashboard-analytics";
import { BiRefresh } from "react-icons/bi";

function money(value: number, currency = "NGN") {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value / 100);
}

function percent(value: number) {
  return `${value.toFixed(1)}%`;
}

function labelize(value: string) {
  return value
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

const pieColors = ["#FACC15", "#A1A1AA", "#71717A"];

function formatDateInput(date: Date) {
  return date.toISOString().slice(0, 10);
}

function getDefaultRange() {
  const now = new Date();
  return {
    from: formatDateInput(new Date(now.getFullYear(), now.getMonth(), 1)),
    to: formatDateInput(new Date(now.getFullYear(), now.getMonth() + 1, 0)),
  };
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
      <p className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
        {value}
      </p>
      <p className="mt-2 text-sm text-muted">{helper}</p>
    </article>
  );
}

function SkeletonBlock({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-2xl border border-border bg-surface-muted ${className}`}
    />
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 7 }).map((_, index) => (
          <SkeletonBlock key={index} className="h-36" />
        ))}
      </section>
      <section className="grid gap-4 xl:grid-cols-[1.5fr_0.9fr]">
        <SkeletonBlock className="h-[410px]" />
        <SkeletonBlock className="h-[410px]" />
      </section>
      <section className="grid gap-4 xl:grid-cols-3">
        <SkeletonBlock className="h-[360px]" />
        <SkeletonBlock className="h-[360px]" />
        <SkeletonBlock className="h-[360px]" />
      </section>
    </div>
  );
}

export default function DashboardPage() {
  const defaultRange = useMemo(() => getDefaultRange(), []);
  const [from, setFrom] = useState(defaultRange.from);
  const [to, setTo] = useState(defaultRange.to);
  const analytics = useDashboardAnalytics({ from, to });
  const data = analytics.data?.data;
  const currency = data?.period?.currency ?? "NGN";
  const errorMessage =
    analytics.error instanceof ApiError
      ? analytics.error.message
      : analytics.error
        ? "Unable to load dashboard analytics."
        : null;
  const isInitialLoading = analytics.isLoading || (!data && !errorMessage);
  const topCards = data?.top_cards;
  const period = data?.period;
  const revenueTrend = data?.revenue_trend;
  const subscriptions = data?.subscriptions;
  const paymentSourceBreakdown = subscriptions?.by_payment_source_type ?? [];
  const statusBreakdown = subscriptions?.breakdown_by_status ?? [];
  const insights = data?.ai_insights ?? [];
  const topCustomers = data?.top_customers ?? [];

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border pb-6 xl:flex-row xl:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-yellow-700 dark:text-yellow-100/80">
            Merchant dashboard
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Revenue operations
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Subscription revenue, payment health, upcoming renewals, and
            operational risks for the current period.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <DateRangeFilter
            from={from}
            to={to}
            onFromChange={setFrom}
            onToChange={setTo}
            onReset={() => {
              setFrom(defaultRange.from);
              setTo(defaultRange.to);
            }}
          />
          <Button
            type="button"
            variant="secondary"
            className="h-11 px-4"
            loading={analytics.isFetching}
            onClick={() => analytics.refetch()}
            aria-label="Refresh analytics"
          >
            <BiRefresh size={22} />
          </Button>
        </div>
      </header>

      {errorMessage ? (
        <div className="rounded-2xl border border-red-400/20 bg-red-500/10 p-5 text-sm text-red-700 dark:text-red-100">
          {errorMessage}
        </div>
      ) : null}

      {isInitialLoading ? (
        <DashboardSkeleton />
      ) : data ? (
        <>
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <MetricCard
              label="Monthly Recurring Revenue"
              value={money(
                topCards?.monthly_recurring_revenue?.amount ?? 0,
                currency,
              )}
              helper={
                topCards?.monthly_recurring_revenue?.helper ??
                "MRR across all active plans"
              }
              icon={RiLineChartLine}
            />
            <MetricCard
              label="Total Revenue"
              value={money(topCards?.total_revenue?.amount ?? 0, currency)}
              helper={`${money(topCards?.total_revenue?.last_30_days_amount ?? 0, currency)} ${topCards?.total_revenue?.helper ?? "in last 30 days"}`}
              icon={RiArrowUpLine}
            />
            <MetricCard
              label="Active Subscriptions"
              value={(
                topCards?.active_subscriptions?.count ?? 0
              ).toLocaleString()}
              helper={`${(topCards?.active_subscriptions?.total ?? 0).toLocaleString()} ${topCards?.active_subscriptions?.helper ?? "total across all statuses"}`}
              icon={RiRepeatLine}
            />
            <MetricCard
              label="Total Customers"
              value={(topCards?.total_customers?.count ?? 0).toLocaleString()}
              helper={`${(topCards?.total_customers?.total ?? 0).toLocaleString()} ${topCards?.total_customers?.helper ?? "new in last 30 days"}`}
              icon={RiGroupLine}
            />
            <MetricCard
              label="ARPU"
              value={money(topCards?.arpu?.amount ?? 0, currency)}
              helper={
                topCards?.arpu?.helper ??
                "Average revenue per active subscriber"
              }
              icon={RiLineChartLine}
            />
            <MetricCard
              label="Payment Success Rate"
              value={percent(topCards?.payment_success_rate?.rate ?? 0)}
              helper={`${(topCards?.payment_success_rate?.successful ?? 0).toLocaleString()} succeeded · ${(topCards?.payment_success_rate?.failed ?? 0).toLocaleString()} failed`}
              icon={RiBankCardLine}
            />
            <MetricCard
              label="Outstanding Invoices"
              value={money(
                topCards?.outstanding_invoices?.amount ?? 0,
                currency,
              )}
              helper={
                topCards?.outstanding_invoices?.helper ??
                "0 open or failed invoices"
              }
              icon={RiFileList3Line}
            />
          </section>

          <section className="grid gap-4 xl:grid-cols-[1.5fr_0.9fr]">
            <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm dark:bg-white/[0.045]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold tracking-tight text-foreground">
                    Revenue trend
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    {period?.from ?? from} to {period?.to ?? to}
                  </p>
                </div>
                <span className="rounded-full border border-yellow-500/25 bg-yellow-400/10 px-3 py-1 text-xs font-medium text-yellow-700 dark:border-yellow-200/20 dark:bg-yellow-200/10 dark:text-yellow-100">
                  {revenueTrend?.interval ?? "daily"}
                </span>
              </div>
              <div className="mt-6 h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueTrend?.data ?? []}>
                    <defs>
                      <linearGradient id="revenue" x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="5%"
                          stopColor="#FACC15"
                          stopOpacity={0.35}
                        />
                        <stop
                          offset="95%"
                          stopColor="#FACC15"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="var(--border)" vertical={false} />
                    <XAxis
                      dataKey="date"
                      stroke="#71717a"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fontSize: 12 }}
                    />
                    <YAxis
                      stroke="#71717a"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fontSize: 12 }}
                      tickFormatter={(value) => `${Number(value) / 100000}k`}
                    />
                    <Tooltip
                      contentStyle={{
                        background: "var(--surface)",
                        border: "1px solid var(--border)",
                        borderRadius: 16,
                        color: "var(--foreground)",
                      }}
                      formatter={(value) => money(Number(value), currency)}
                    />
                    <Area
                      type="monotone"
                      dataKey="gross_revenue"
                      stroke="#FACC15"
                      strokeWidth={2}
                      fill="url(#revenue)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm dark:bg-white/[0.045]">
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                AI Insights
              </h2>
              <div className="mt-5 space-y-3">
                {insights.length ? (
                  insights.map((insight) => (
                    <article
                      key={`${insight.metric}-${insight.title}`}
                      className="rounded-2xl border border-border bg-surface-muted p-4"
                    >
                      <div className="flex items-start gap-3">
                        <RiFlashlightLine
                          className="mt-1 size-5 shrink-0 text-yellow-700 dark:text-yellow-100"
                          aria-hidden
                        />
                        <div>
                          <p className="text-sm font-semibold text-foreground">
                            {insight.title}
                          </p>
                          <p className="mt-2 text-sm leading-6 text-muted">
                            {insight.message}
                          </p>
                          <p className="mt-3 text-xs leading-5 text-muted">
                            {insight.recommended_action}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))
                ) : (
                  <p className="rounded-2xl border border-border bg-surface-muted p-4 text-sm text-muted">
                    No insights yet. More activity will unlock better
                    recommendations.
                  </p>
                )}
              </div>
            </div>
          </section>

          <section className="grid gap-4 xl:grid-cols-3">
            <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm dark:bg-white/[0.045]">
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                Subscriptions by payment source
              </h2>
              <div className="mt-5 h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Tooltip
                      contentStyle={{
                        background: "var(--surface)",
                        border: "1px solid var(--border)",
                        borderRadius: 16,
                        color: "var(--foreground)",
                      }}
                    />
                    <Pie
                      data={paymentSourceBreakdown}
                      dataKey="count"
                      nameKey="name"
                      innerRadius={54}
                      outerRadius={82}
                      paddingAngle={4}
                    >
                      {paymentSourceBreakdown.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={pieColors[index % pieColors.length]}
                        />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-3 grid gap-2">
                {paymentSourceBreakdown.map((source, index) => (
                  <div
                    key={source.name}
                    className="flex items-center justify-between rounded-full border border-border bg-surface-muted px-3 py-2 text-sm"
                  >
                    <span className="flex items-center gap-2 text-muted-strong">
                      <span
                        className="size-2 rounded-full"
                        style={{
                          backgroundColor: pieColors[index % pieColors.length],
                        }}
                      />
                      {labelize(source.name)}
                    </span>
                    <span className="font-medium text-foreground">
                      {source.count.toLocaleString()}
                    </span>
                  </div>
                ))}
                {!paymentSourceBreakdown.length ? (
                  <p className="rounded-2xl border border-border bg-surface-muted p-4 text-sm text-muted">
                    No payment source data yet.
                  </p>
                ) : null}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm dark:bg-white/[0.045]">
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                Subscription breakdown
              </h2>
              <div className="mt-5 space-y-3">
                {statusBreakdown.map((status) => (
                  <div
                    key={status.name}
                    className="rounded-2xl border border-border bg-surface-muted p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-medium text-foreground">
                        {labelize(status.name)}
                      </p>
                      <p className="text-sm text-yellow-700 dark:text-yellow-100">
                        {status.count.toLocaleString()}
                      </p>
                    </div>
                    <div className="mt-3 h-2 rounded-full bg-black/10 dark:bg-white/10">
                      <div
                        className="h-full rounded-full bg-yellow-300"
                        style={{
                          width: `${Math.min(
                            (status.count /
                              Math.max(
                                subscriptions?.total_subscriptions ?? 0,
                                1,
                              )) *
                              100,
                            100,
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
                {!statusBreakdown.length ? (
                  <p className="text-sm text-muted">
                    No subscriptions recorded yet.
                  </p>
                ) : null}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm dark:bg-white/[0.045]">
              <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground">
                <RiPieChartLine
                  className="size-5 text-yellow-700 dark:text-yellow-100"
                  aria-hidden
                />
                Top customers
              </h2>
              <div className="mt-5 space-y-3">
                {topCustomers.slice(0, 5).map((customer) => (
                  <div
                    key={customer.customer_key || customer.email}
                    className="rounded-2xl border border-border bg-surface-muted p-4"
                  >
                    <p className="truncate text-sm font-medium text-foreground">
                      {customer.name || customer.email}
                    </p>
                    <p className="mt-1 text-xs text-muted">{customer.email}</p>
                    <div className="mt-3 flex items-center justify-between gap-3 text-sm">
                      <span className="text-yellow-700 dark:text-yellow-100">
                        {money(customer.total_revenue, currency)}
                      </span>
                      <span className="text-muted">
                        {customer.active_subscriptions} active subs
                      </span>
                    </div>
                  </div>
                ))}
                {!topCustomers.length ? (
                  <p className="text-sm text-muted">No paying customers yet.</p>
                ) : null}
              </div>
            </div>
          </section>
        </>
      ) : null}
    </div>
  );
}
