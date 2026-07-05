"use client";

import { RiRefreshLine } from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { DetailSidebar } from "@/components/ui/detail-sidebar";
import { DeliveryStatusBadge } from "@/features/webhook-deliveries/components/delivery-status-badge";
import { PayloadViewer } from "@/features/webhook-deliveries/components/payload-viewer";
import { Skeleton } from "@/features/webhook-deliveries/components/skeleton";
import { StatusCodeBadge } from "@/features/webhook-deliveries/components/status-code-badge";
import { WebhookAttemptTimeline } from "@/features/webhook-deliveries/components/webhook-attempt-timeline";
import { useRetryWebhookDelivery } from "@/features/webhook-deliveries/hooks/use-retry-webhook-delivery";
import { useWebhookDelivery } from "@/features/webhook-deliveries/hooks/use-webhook-delivery";
import { formatDateTime, shortId } from "@/features/webhook-deliveries/utils/webhook-delivery-format";

export function WebhookDeliveryInspector({
  deliveryId,
  onClose,
}: {
  deliveryId: string | null;
  onClose: () => void;
}) {
  const delivery = useWebhookDelivery(deliveryId);
  const retry = useRetryWebhookDelivery();
  const data = delivery.data?.data;
  const latestAttempt = data?.attempts?.at(-1);
  const canRetry = data && !["success", "delivered"].includes(data.status.toLowerCase());

  return (
    <DetailSidebar
      open={Boolean(deliveryId)}
      title={data?.eventType ?? "Event Inspector"}
      subtitle={data ? shortId(data.id) : "Loading delivery"}
      onClose={onClose}
    >
      <div className="space-y-5">
        {delivery.isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-24" />
            <Skeleton className="h-56" />
            <Skeleton className="h-48" />
          </div>
        ) : data ? (
          <>
            <section className="rounded-2xl border border-border bg-surface-muted p-4">
              <div className="flex items-center justify-between gap-3">
                <DeliveryStatusBadge status={data.status} />
                <StatusCodeBadge statusCode={latestAttempt?.statusCode} />
              </div>
              <dl className="mt-5 grid gap-4 text-sm">
                <div className="grid grid-cols-[130px_1fr] gap-3">
                  <dt className="text-muted">Endpoint</dt>
                  <dd className="break-all font-mono text-foreground">{data.endpointUrl}</dd>
                </div>
                <div className="grid grid-cols-[130px_1fr] gap-3">
                  <dt className="text-muted">Created</dt>
                  <dd className="text-foreground">{formatDateTime(data.createdAt)}</dd>
                </div>
                <div className="grid grid-cols-[130px_1fr] gap-3">
                  <dt className="text-muted">Attempts</dt>
                  <dd className="text-foreground">{data.retryCount}/{data.maxAttemptCount}</dd>
                </div>
              </dl>
              {canRetry ? (
                <Button
                  type="button"
                  className="mt-5"
                  loading={retry.isPending}
                  onClick={() => retry.mutate(data.id)}
                >
                  {!retry.isPending ? <RiRefreshLine className="size-5" /> : null}
                  Retry delivery
                </Button>
              ) : null}
            </section>

            <PayloadViewer payload={data.payload} />

            <section>
              <h3 className="mb-3 text-sm font-semibold text-foreground">Delivery Attempts</h3>
              <WebhookAttemptTimeline attempts={data.attempts ?? []} />
            </section>
          </>
        ) : (
          <div className="rounded-2xl border border-red-400/20 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-100">
            Unable to load this webhook delivery.
          </div>
        )}
      </div>
    </DetailSidebar>
  );
}
