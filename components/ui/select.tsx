import { forwardRef, type SelectHTMLAttributes } from "react";
import { RiArrowDownSLine } from "react-icons/ri";
import { cn } from "@/lib/utils";

export type SelectOption = {
  label: string;
  value: string;
};

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  error?: string;
  options: SelectOption[];
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, id, className, ...props }, ref) => {
    const selectId = id ?? props.name;
    const errorId = error && selectId ? `${selectId}-error` : undefined;

    return (
      <div className="space-y-2">
        {label ? (
          <label htmlFor={selectId} className="text-sm font-medium text-muted-strong">
            {label}
          </label>
        ) : null}
        <div
          className={cn(
            "relative flex h-11 items-center rounded-full border bg-surface shadow-sm transition-colors",
            error ? "border-red-400/70" : "border-border focus-within:border-yellow-400/80 hover:border-yellow-400/30",
          )}
        >
          <select
            ref={ref}
            id={selectId}
            aria-invalid={Boolean(error)}
            aria-describedby={errorId}
            className={cn(
              "h-full w-full appearance-none rounded-full bg-transparent px-4 pr-10 text-sm text-foreground outline-none",
              "disabled:pointer-events-none disabled:opacity-60",
              className,
            )}
            {...props}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <RiArrowDownSLine className="pointer-events-none absolute right-3 size-5 text-muted" aria-hidden />
        </div>
        {error ? (
          <p id={errorId} className="text-sm text-red-600 dark:text-red-300">
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);

Select.displayName = "Select";
