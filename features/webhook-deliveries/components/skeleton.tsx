import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg bg-surface-muted before:absolute before:inset-0 before:-translate-x-full before:bg-[linear-gradient(90deg,transparent,rgba(250,204,21,0.18),transparent)] before:motion-safe:animate-[shimmer_1.35s_ease-in-out_infinite]",
        className,
      )}
    />
  );
}

export function WebhookTableSkeleton() {
  return (
    <div className="space-y-2 p-3">
      {Array.from({ length: 10 }).map((_, index) => (
        <div
          key={index}
          className="grid grid-cols-[1.5fr_0.8fr_0.7fr_0.8fr_0.8fr] gap-3 rounded-xl border border-border bg-surface p-3"
        >
          <Skeleton className="h-5" />
          <Skeleton className="h-5" />
          <Skeleton className="h-5" />
          <Skeleton className="h-5" />
          <Skeleton className="h-5" />
        </div>
      ))}
    </div>
  );
}
