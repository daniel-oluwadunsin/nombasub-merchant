"use client";

import { RiSearchLine } from "react-icons/ri";
import { Select, type SelectOption } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SearchInput({
  value,
  onChange,
  placeholder = "Search...",
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}) {
  return (
    <label className={cn("relative block min-w-0", className)}>
      <RiSearchLine className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-11 w-full rounded-full border border-border bg-surface pl-10 pr-4 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted focus:border-yellow-400/80"
      />
    </label>
  );
}

export function FilterSelect({
  value,
  onChange,
  options,
  label,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  label?: string;
  className?: string;
}) {
  return (
    <Select
      aria-label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      options={options}
      className={className}
    />
  );
}

export function DateRangeFilter({
  from,
  to,
  onFromChange,
  onToChange,
  onReset,
}: {
  from: string;
  to: string;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
  onReset?: () => void;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
      <label className="space-y-1.5">
        <span className="block text-xs font-medium text-muted">From</span>
        <input
          type="date"
          value={from}
          onChange={(event) => onFromChange(event.target.value)}
          className="h-11 rounded-full border border-border bg-surface px-4 text-sm text-foreground shadow-sm outline-none transition-colors focus:border-yellow-400/80"
        />
      </label>
      <label className="space-y-1.5">
        <span className="block text-xs font-medium text-muted">To</span>
        <input
          type="date"
          value={to}
          onChange={(event) => onToChange(event.target.value)}
          className="h-11 rounded-full border border-border bg-surface px-4 text-sm text-foreground shadow-sm outline-none transition-colors focus:border-yellow-400/80"
        />
      </label>
      {onReset ? (
        <Button type="button" variant="secondary" className="h-11" onClick={onReset}>
          Reset
        </Button>
      ) : null}
    </div>
  );
}

export function TablePagination({
  page,
  totalPages,
  total,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  total?: number;
  onPageChange: (page: number) => void;
}) {
  const safeTotalPages = Math.max(totalPages || 1, 1);

  return (
    <div className="flex flex-col gap-3 border-t border-border px-4 py-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <span>
        Page {page} of {safeTotalPages}
        {typeof total === "number" ? ` · ${total.toLocaleString()} total` : ""}
      </span>
      <div className="flex gap-2">
        <Button
          type="button"
          variant="secondary"
          className="h-9 px-4"
          disabled={page <= 1}
          onClick={() => onPageChange(Math.max(page - 1, 1))}
        >
          Previous
        </Button>
        <Button
          type="button"
          variant="secondary"
          className="h-9 px-4"
          disabled={page >= safeTotalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
