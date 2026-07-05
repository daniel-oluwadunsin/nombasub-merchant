import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  icon?: ReactNode;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, id, className, ...props }, ref) => {
    const inputId = id ?? props.name;
    const errorId = error && inputId ? `${inputId}-error` : undefined;

    return (
      <div className="space-y-2">
        <label htmlFor={inputId} className="text-sm font-medium text-muted-strong">
          {label}
        </label>
        <div
          className={cn(
            "group flex h-13 items-center gap-3 rounded-xl border bg-surface px-4 shadow-sm transition-colors",
            error
              ? "border-red-400/70"
              : "border-border focus-within:border-yellow-400/80 hover:border-yellow-400/30",
          )}
        >
          {icon ? <span className="text-muted group-focus-within:text-yellow-600 dark:group-focus-within:text-yellow-200">{icon}</span> : null}
          <input
            ref={ref}
            id={inputId}
            aria-invalid={Boolean(error)}
            aria-describedby={errorId}
            className={cn(
              "h-full min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted",
              className,
            )}
            {...props}
          />
        </div>
        {error ? (
          <p id={errorId} className="text-sm text-red-300">
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);

Input.displayName = "Input";
