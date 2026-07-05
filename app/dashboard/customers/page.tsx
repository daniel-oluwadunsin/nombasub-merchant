"use client";

import { useMemo, useState } from "react";
import { RiAddLine, RiRefreshLine, RiUser3Line } from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { DateRangeFilter, SearchInput, TablePagination } from "@/components/ui/dashboard-controls";
import { CustomerDetailSidebar } from "@/features/customers/components/customer-detail-sidebar";
import { CustomerFormModal } from "@/features/customers/components/customer-form-modal";
import { CustomersTable } from "@/features/customers/components/customers-table";
import { useCustomers } from "@/features/customers/hooks/use-customers";
import type { Customer } from "@/features/customers/types/customer.types";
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

export default function CustomersPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  const filters = useMemo(
    () => ({
      page,
      limit: 20,
      search,
      from,
      to,
    }),
    [from, page, search, to],
  );

  const customers = useCustomers(filters);
  const response = customers.data?.data;
  const errorMessage =
    customers.error instanceof ApiError
      ? customers.error.message
      : customers.error
        ? "Unable to load customers."
        : null;

  const openCreate = () => {
    setEditingCustomer(null);
    setModalMode("create");
  };

  const openEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    setModalMode("edit");
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border pb-6 xl:flex-row xl:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-yellow-700 dark:text-yellow-100/80">
            Customer intelligence
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Customers
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Manage subscriber profiles, inspect payment sources, and understand customer value.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button type="button" variant="secondary" loading={customers.isFetching} onClick={() => customers.refetch()}>
            {!customers.isFetching ? <RiRefreshLine className="size-5" aria-hidden /> : null}
            Refresh
          </Button>
          <Button type="button" onClick={openCreate}>
            <RiAddLine className="size-5" aria-hidden />
            Create customer
          </Button>
        </div>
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
              placeholder="Search by name, email, code, or phone..."
              className="xl:flex-1"
            />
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
          <div className="m-4 rounded-2xl border border-red-400/20 bg-red-500/10 p-5 text-sm text-red-700 dark:text-red-100">
            {errorMessage}
            <button type="button" onClick={() => customers.refetch()} className="ml-3 font-medium text-yellow-700 underline dark:text-yellow-100">
              Retry
            </button>
          </div>
        ) : customers.isLoading ? (
          <SkeletonRows />
        ) : (
          <CustomersTable
            customers={response?.data ?? []}
            selectedCode={selectedCode}
            onSelect={(customer) => setSelectedCode(customer.code)}
            onEdit={openEdit}
          />
        )}

        <TablePagination
          page={response?.page ?? page}
          totalPages={response?.totalPages ?? 1}
          total={response?.totalCount ?? 0}
          onPageChange={setPage}
        />
      </section>

      {!customers.isLoading && !errorMessage && (response?.data.length ?? 0) > 0 ? (
        <p className="flex items-center gap-2 text-sm text-muted">
          <RiUser3Line className="size-4 text-yellow-600 dark:text-yellow-100" aria-hidden />
          Click any row to open customer details.
        </p>
      ) : null}

      <CustomerFormModal
        open={modalMode !== null}
        mode={modalMode ?? "create"}
        customer={editingCustomer}
        onClose={() => {
          setModalMode(null);
          setEditingCustomer(null);
        }}
      />
      <CustomerDetailSidebar customerCode={selectedCode} onClose={() => setSelectedCode(null)} />
    </div>
  );
}
