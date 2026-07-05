import { StatusCodeBadge } from "@/features/webhook-deliveries/components/status-code-badge";
import type { WebhookDeliveryAttempt } from "@/features/webhook-deliveries/types/webhook-delivery.types";
import { formatDateTime } from "@/features/webhook-deliveries/utils/webhook-delivery-format";

export function WebhookAttemptTimeline({ attempts }: { attempts: WebhookDeliveryAttempt[] }) {
  if (!attempts.length) {
    return (
      <div className="rounded-2xl border border-border bg-surface-muted p-4 text-sm text-muted">
        No delivery attempts have been recorded yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {attempts.map((attempt) => (
        <article key={attempt.id} className="relative rounded-2xl border border-border bg-surface-muted p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="grid size-8 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 font-mono text-xs text-yellow-700 dark:text-yellow-100">
                {attempt.attemptCount}
              </span>
              <div>
                <p className="text-sm font-medium text-foreground">Attempt #{attempt.attemptCount}</p>
                <p className="text-xs text-muted">{formatDateTime(attempt.createdAt)}</p>
              </div>
            </div>
            <StatusCodeBadge statusCode={attempt.statusCode} />
          </div>
          {attempt.responseBody ? (
            <pre className="mt-3 max-h-28 overflow-auto rounded-xl border border-border bg-zinc-950 p-3 font-mono text-xs leading-5 text-zinc-300">
              {attempt.responseBody}
            </pre>
          ) : null}
        </article>
      ))}
    </div>
  );
}
