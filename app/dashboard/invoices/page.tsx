"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { RiFileList3Line, RiRefreshLine } from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { FilterSelect, SearchInput, TablePagination } from "@/components/ui/dashboard-controls";
import { Modal } from "@/components/ui/modal";
import { InvoiceDetailSidebar } from "@/features/invoices/components/invoice-detail-sidebar";
import { InvoicesTable } from "@/features/invoices/components/invoices-table";
import { useGenerateInvoiceCheckoutLink } from "@/features/invoices/hooks/use-generate-invoice-checkout-link";
import { useInvoices } from "@/features/invoices/hooks/use-invoices";
import type { Invoice } from "@/features/invoices/types/invoice.types";
import { ApiError } from "@/lib/api/client";

const statusOptions = [
  { label: "All statuses", value: "" },
  { label: "Draft", value: "draft" },
  { label: "Open", value: "open" },
  { label: "Paid", value: "paid" },
  { label: "Failed", value: "failed" },
  { label: "Refunded", value: "refunded" },
];

function SkeletonRows() {
  return (
    <div className="space-y-3 p-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="h-16 animate-pulse rounded-2xl bg-surface-muted" />
      ))}
    </div>
  );
}

export default function InvoicesPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const [payInvoice, setPayInvoice] = useState<Invoice | null>(null);
  const [checkoutLink, setCheckoutLink] = useState("");
  const generateCheckoutLink = useGenerateInvoiceCheckoutLink();

  const filters = useMemo(
    () => ({
      page,
      limit: 20,
      search,
      status,
    }),
    [page, search, status],
  );

  const invoices = useInvoices(filters);
  const response = invoices.data?.data;
  const errorMessage =
    invoices.error instanceof ApiError
      ? invoices.error.message
      : invoices.error
        ? "Unable to load invoices."
        : null;

  const requestCheckoutLink = async (sendEmail: boolean) => {
    if (!payInvoice) return;
    try {
      const result = await generateCheckoutLink.mutateAsync({ idOrCode: payInvoice.id, sendEmail });
      setPayInvoice(null);
      if (sendEmail) {
        toast.success("Checkout link sent to the customer");
        return;
      }
      setCheckoutLink(result.data.checkoutLink);
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : "Unable to generate checkout link.");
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
            Billing records
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Invoices
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Review invoices created by subscriptions, inspect payment context, refund eligible invoices, and recover unpaid balances.
          </p>
        </div>
        <Button type="button" variant="secondary" loading={invoices.isFetching} onClick={() => invoices.refetch()}>
          {!invoices.isFetching ? <RiRefreshLine className="size-5" aria-hidden /> : null}
          Refresh
        </Button>
      </header>

      <section className="rounded-3xl border border-border bg-surface shadow-sm">
        <div className="border-b border-border p-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-end">
            <SearchInput
              value={search}
              onChange={(value) => {
                setPage(1);
                setSearch(value);
              }}
              placeholder="Search by invoice code, plan, or subscription..."
              className="xl:flex-1"
            />
            <FilterSelect
              value={status}
              onChange={(value) => {
                setPage(1);
                setStatus(value);
              }}
              options={statusOptions}
              label="Status"
              className="xl:w-48"
            />
          </div>
        </div>

        {errorMessage ? (
          <div className="m-4 rounded-2xl border border-red-400/20 bg-red-500/10 p-5 text-sm text-red-700 dark:text-red-100">
            {errorMessage}
            <button type="button" onClick={() => invoices.refetch()} className="ml-3 font-medium text-yellow-700 underline dark:text-yellow-100">
              Retry
            </button>
          </div>
        ) : invoices.isLoading ? (
          <SkeletonRows />
        ) : (
          <InvoicesTable
            invoices={response?.data ?? []}
            selectedCode={selectedCode}
            onSelect={(invoice) => setSelectedCode(invoice.code)}
          />
        )}

        <TablePagination
          page={response?.page ?? page}
          totalPages={response?.totalPages ?? 1}
          total={response?.totalCount ?? 0}
          onPageChange={setPage}
        />
      </section>

      {!invoices.isLoading && !errorMessage && (response?.data.length ?? 0) > 0 ? (
        <p className="flex items-center gap-2 text-sm text-muted">
          <RiFileList3Line className="size-4 text-yellow-600 dark:text-yellow-100" aria-hidden />
          Click any row to inspect invoice details.
        </p>
      ) : null}

      <InvoiceDetailSidebar
        invoiceCode={selectedCode}
        onClose={() => setSelectedCode(null)}
        onPayInvoice={(invoice) => setPayInvoice(invoice)}
      />

      <Modal
        open={Boolean(payInvoice)}
        title="Pay invoice"
        description="Generate a checkout link for this invoice. You can send it directly to the customer or copy it yourself."
        onClose={() => setPayInvoice(null)}
        showDefaultClose={false}
      >
        <div className="flex flex-wrap justify-end gap-3">
          <Button type="button" variant="secondary" onClick={() => setPayInvoice(null)} disabled={generateCheckoutLink.isPending}>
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
        description="Share this link with the customer to complete the invoice payment."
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
