"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  RiCheckboxCircleLine,
  RiCloseCircleLine,
  RiFileCopyLine,
  RiRefreshLine,
  RiSignalTowerLine,
  RiTimeLine,
} from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { DateRangeFilter, FilterSelect, SearchInput, TablePagination } from "@/components/ui/dashboard-controls";
import { getTenantSettings } from "@/features/auth/api/auth.api";
import { WebhookDeliveryInspector } from "@/features/webhook-deliveries/components/webhook-delivery-inspector";
import { WebhookDeliveryList } from "@/features/webhook-deliveries/components/webhook-delivery-list";
import { WebhookTableSkeleton } from "@/features/webhook-deliveries/components/skeleton";
import { useWebhookDeliveries } from "@/features/webhook-deliveries/hooks/use-webhook-deliveries";
import { ApiError } from "@/lib/api/client";
import { toast } from "sonner";

const statusOptions = [
  { label: "All statuses", value: "" },
  { label: "Success", value: "success" },
  { label: "Failed", value: "failed" },
  { label: "Pending", value: "pending" },
];
const eventTypeOptions = [
  { label: "All events", value: "" },
  { label: "invoice.paid", value: "invoice.paid" },
  { label: "invoice.payment_failed", value: "invoice.payment_failed" },
  { label: "subscription.created", value: "subscription.created" },
  { label: "subscription.canceled", value: "subscription.canceled" },
  { label: "mandate.created", value: "mandate.created" },
  { label: "mandate.activated", value: "mandate.activated" },
  { label: "payment_success", value: "payment_success" },
];

function StatCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: number;
  icon: typeof RiSignalTowerLine;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm dark:bg-white/[0.035]">
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-[0.14em] text-muted">
          {label}
        </p>
        <Icon className="size-5 text-yellow-700 dark:text-yellow-100" />
      </div>
      <p className="mt-3 font-mono text-2xl font-semibold text-foreground">
        {value.toLocaleString()}
      </p>
    </div>
  );
}

export function WebhookDeliveryPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [eventType, setEventType] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [copiedEndpoint, setCopiedEndpoint] = useState(false);

  const filters = useMemo(
    () => ({
      page,
      limit: 20,
      search,
      status,
      eventType,
      from,
      to,
    }),
    [eventType, from, page, search, status, to],
  );

  const settings = useQuery({
    queryKey: ["auth", "settings"],
    queryFn: getTenantSettings,
  });
  const deliveries = useWebhookDeliveries(filters);
  const response = deliveries.data?.data;
  const endpointUrl =
    settings.data?.data.webhookUrl ||
    response?.data[0]?.endpointUrl ||
    "No webhook URL configured";
  const stats = response?.stats ?? {
    total: 0,
    successful: 0,
    failed: 0,
    retrying: 0,
  };
  const errorMessage =
    deliveries.error instanceof ApiError
      ? deliveries.error.message
      : deliveries.error
        ? "Unable to load webhook deliveries."
        : null;

  const copyEndpoint = async () => {
    if (!endpointUrl || endpointUrl === "No webhook URL configured") return;
    await navigator.clipboard.writeText(endpointUrl);
    toast.success("Webhook endpoint copied");
    setCopiedEndpoint(true);
    window.setTimeout(() => setCopiedEndpoint(false), 1400);
  };

  return (
    <div className="space-y-5">
      <header className="relative overflow-hidden rounded-3xl border border-border bg-surface p-5 text-foreground shadow-sm dark:border-white/10 dark:bg-[#080a0f] dark:text-white dark:shadow-2xl dark:shadow-black/20">
        <div className="absolute inset-0 opacity-0 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:28px_28px] dark:opacity-45" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-yellow-300/60 to-transparent" />
        <div className="relative z-10 flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-yellow-700 dark:text-yellow-100/75">
              Developer telemetry
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Webhook Deliveries
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              Track outbound Nombasub events sent to your merchant webhook
              endpoint, inspect payloads, and retry failed deliveries.
            </p>
          </div>
          <Button
            variant="secondary"
            loading={deliveries.isFetching}
            onClick={() => deliveries.refetch()}
          >
            {!deliveries.isFetching ? (
              <RiRefreshLine className="size-5" />
            ) : null}
            Refresh
          </Button>
        </div>
      </header>

      <section className="grid gap-4 xl:grid-cols-[1.2fr_1fr]">
        <div className="rounded-3xl border border-border bg-surface p-5 text-foreground shadow-sm dark:border-white/10 dark:bg-[#080a0f] dark:text-white">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                Endpoint
              </p>
              <p className="mt-2 break-all font-mono text-sm text-yellow-700 dark:text-yellow-100">
                {endpointUrl}
              </p>
              <p className="mt-2 text-sm text-muted">
                Listening for subscription, invoice, payment, and mandate
                events.
              </p>
            </div>
            <button
              type="button"
              onClick={copyEndpoint}
              disabled={!settings.data?.data.webhookUrl}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-border px-4 text-sm text-muted-strong transition-colors hover:border-yellow-400/40 hover:text-yellow-700 disabled:pointer-events-none disabled:opacity-50 dark:hover:text-yellow-100"
            >
              <RiFileCopyLine className="size-4" />
              {copiedEndpoint ? "Copied" : "Copy URL"}
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatCard
            label="Total"
            value={stats.total}
            icon={RiSignalTowerLine}
          />
          <StatCard
            label="Successful"
            value={stats.successful}
            icon={RiCheckboxCircleLine}
          />
          <StatCard
            label="Failed"
            value={stats.failed}
            icon={RiCloseCircleLine}
          />
          <StatCard label="Retrying" value={stats.retrying} icon={RiTimeLine} />
        </div>
      </section>

      <section>
        <div className="overflow-hidden rounded-3xl border border-border bg-surface text-foreground shadow-sm dark:border-white/10 dark:bg-[#080a0f] dark:text-white dark:shadow-2xl dark:shadow-black/20">
          <div className="border-b border-border p-4">
            <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
              <SearchInput
                value={search}
                onChange={(value) => {
                  setPage(1);
                  setSearch(value);
                }}
                placeholder="Search by event ID, event type, endpoint..."
                className="flex-1"
              />
              <div className="grid gap-3 sm:grid-cols-2 xl:w-[360px]">
                <FilterSelect
                  value={status}
                  onChange={(value) => {
                    setPage(1);
                    setStatus(value);
                  }}
                  options={statusOptions}
                  label="Status"
                />
                <FilterSelect
                  value={eventType}
                  onChange={(value) => {
                    setPage(1);
                    setEventType(value);
                  }}
                  options={eventTypeOptions}
                  label="Event type"
                />
              </div>
              <DateRangeFilter
                from={from}
                to={to}
                onFromChange={(value) => {
                  setPage(1);
                  setFrom(value);
                }}
                onToChange={(value) => {
                  setPage(1);
                  setTo(value);
                }}
                onReset={() => {
                  setPage(1);
                  setFrom("");
                  setTo("");
                }}
              />
            </div>
          </div>

          {errorMessage ? (
            <div className="m-4 rounded-2xl border border-red-400/20 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-100">
              {errorMessage}
              <button
                type="button"
                onClick={() => deliveries.refetch()}
                className="ml-3 text-yellow-700 underline dark:text-yellow-100"
              >
                Retry
              </button>
            </div>
          ) : deliveries.isLoading ? (
            <WebhookTableSkeleton />
          ) : (
            <WebhookDeliveryList
              deliveries={response?.data ?? []}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          )}

          <TablePagination
            page={response?.meta.page ?? page}
            totalPages={response?.meta.totalPages ?? 1}
            total={response?.meta.total ?? 0}
            onPageChange={setPage}
          />
        </div>
      </section>

      <WebhookDeliveryInspector
        deliveryId={selectedId}
        onClose={() => setSelectedId(null)}
      />
    </div>
  );
}
