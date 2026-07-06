"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { RiAddLine, RiRefreshLine, RiRepeatLine } from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { SearchInput, TablePagination } from "@/components/ui/dashboard-controls";
import { Modal } from "@/components/ui/modal";
import { CreateSubscriptionModal } from "@/features/subscriptions/components/create-subscription-modal";
import { SubscriptionDetailSidebar } from "@/features/subscriptions/components/subscription-detail-sidebar";
import { SubscriptionsTable } from "@/features/subscriptions/components/subscriptions-table";
import { useGenerateCheckoutLink } from "@/features/subscriptions/hooks/use-generate-checkout-link";
import { useSubscriptions } from "@/features/subscriptions/hooks/use-subscriptions";
import type { Subscription } from "@/features/subscriptions/types/subscription.types";
import { ApiError } from "@/lib/api/client";

function SkeletonRows() {
  return (
    <div className="space-y-3 p-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="h-16 animate-pulse rounded-2xl bg-surface-muted" />
      ))}
    </div>
  );
}

export default function SubscriptionsPage() {
  const [page, setPage] = useState(1);
  const [customer, setCustomer] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const [checkoutSubscription, setCheckoutSubscription] = useState<Subscription | null>(null);
  const [checkoutLink, setCheckoutLink] = useState("");
  const [generatingCode, setGeneratingCode] = useState<string | null>(null);
  const generateCheckoutLink = useGenerateCheckoutLink();

  const filters = useMemo(
    () => ({
      page,
      limit: 20,
      customer,
    }),
    [customer, page],
  );

  const subscriptions = useSubscriptions(filters);
  const response = subscriptions.data?.data;
  const errorMessage =
    subscriptions.error instanceof ApiError
      ? subscriptions.error.message
      : subscriptions.error
        ? "Unable to load subscriptions."
        : null;

  const openCheckoutLink = (subscription: Subscription) => {
    if (!subscription.canGenerateCheckoutLink) return;
    setCheckoutSubscription(subscription);
  };

  const requestCheckoutLink = async (sendEmail: boolean) => {
    if (!checkoutSubscription) return;
    setGeneratingCode(checkoutSubscription.code);
    try {
      const result = await generateCheckoutLink.mutateAsync({ code: checkoutSubscription.code, sendEmail });
      setCheckoutSubscription(null);
      if (sendEmail) {
        toast.success("Checkout link sent to the customer");
        return;
      }
      setCheckoutLink(result.data.checkoutLink);
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : "Unable to generate checkout link.");
    } finally {
      setGeneratingCode(null);
    }
  };

  const copyCheckoutLink = async () => {
    try {
      await navigator.clipboard.writeText(checkoutLink);
      toast.success("Checkout link copied");
    } catch {
      toast.error("Unable to copy checkout link.");
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border pb-6 xl:flex-row xl:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-yellow-700 dark:text-yellow-100/80">
            Recurring relationships
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Subscriptions
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Create customer-plan relationships, generate recovery checkout links, and manage recurring billing lifecycles.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button type="button" variant="secondary" loading={subscriptions.isFetching} onClick={() => subscriptions.refetch()}>
            {!subscriptions.isFetching ? <RiRefreshLine className="size-5" aria-hidden /> : null}
            Refresh
          </Button>
          <Button type="button" onClick={() => setCreateOpen(true)}>
            <RiAddLine className="size-5" aria-hidden />
            Create subscription
          </Button>
        </div>
      </header>

      <section className="rounded-3xl border border-border bg-surface shadow-sm">
        <div className="border-b border-border p-4">
          <SearchInput
            value={customer}
            onChange={(value) => {
              setPage(1);
              setCustomer(value);
            }}
            placeholder="Search subscriber by name, email, code, or ID..."
          />
        </div>

        {errorMessage ? (
          <div className="m-4 rounded-2xl border border-red-400/20 bg-red-500/10 p-5 text-sm text-red-700 dark:text-red-100">
            {errorMessage}
            <button type="button" onClick={() => subscriptions.refetch()} className="ml-3 font-medium text-yellow-700 underline dark:text-yellow-100">
              Retry
            </button>
          </div>
        ) : subscriptions.isLoading ? (
          <SkeletonRows />
        ) : (
          <SubscriptionsTable
            subscriptions={response?.data ?? []}
            selectedCode={selectedCode}
            generatingCode={generatingCode}
            onSelect={(subscription) => setSelectedCode(subscription.code)}
            onGenerateLink={openCheckoutLink}
          />
        )}

        <TablePagination
          page={response?.page ?? page}
          totalPages={response?.totalPages ?? 1}
          total={response?.totalCount ?? 0}
          onPageChange={setPage}
        />
      </section>

      {!subscriptions.isLoading && !errorMessage && (response?.data.length ?? 0) > 0 ? (
        <p className="flex items-center gap-2 text-sm text-muted">
          <RiRepeatLine className="size-4 text-yellow-600 dark:text-yellow-100" aria-hidden />
          Click any row to open subscription details.
        </p>
      ) : null}

      <CreateSubscriptionModal open={createOpen} onClose={() => setCreateOpen(false)} />
      <SubscriptionDetailSidebar subscriptionCode={selectedCode} onClose={() => setSelectedCode(null)} />

      <Modal
        open={Boolean(checkoutSubscription)}
        title="Generate checkout link"
        description="Send the payment link directly to the customer or generate it here for copy/open actions."
        onClose={() => setCheckoutSubscription(null)}
        showDefaultClose={false}
      >
        <div className="flex flex-wrap justify-end gap-3">
          <Button type="button" variant="secondary" onClick={() => setCheckoutSubscription(null)} disabled={generateCheckoutLink.isPending}>
            Cancel
          </Button>
          <Button type="button" variant="secondary" loading={generateCheckoutLink.isPending} onClick={() => requestCheckoutLink(false)}>
            Generate link
          </Button>
          <Button type="button" loading={generateCheckoutLink.isPending} onClick={() => requestCheckoutLink(true)}>
            Send to customer
          </Button>
        </div>
      </Modal>

      <Modal
        open={Boolean(checkoutLink)}
        title="Checkout link ready"
        description="Share this link with the subscriber to complete the outstanding invoice payment."
        onClose={() => setCheckoutLink("")}
        showDefaultClose={false}
      >
        <div className="space-y-4">
          <div className="break-all rounded-2xl border border-border bg-surface-muted p-4 font-mono text-sm text-foreground">
            {checkoutLink}
          </div>
          <div className="flex flex-wrap justify-end gap-3">
            <Button type="button" variant="secondary" onClick={() => setCheckoutLink("")}>
              Close
            </Button>
            <Button type="button" variant="secondary" onClick={copyCheckoutLink}>
              Copy link
            </Button>
            <Button type="button" onClick={() => window.open(checkoutLink, "_blank", "noopener,noreferrer")}>
              Open in new tab
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
