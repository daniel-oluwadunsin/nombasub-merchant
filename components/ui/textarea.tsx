import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, id, className, ...props }, ref) => {
    const textareaId = id ?? props.name;
    const errorId = error && textareaId ? `${textareaId}-error` : undefined;

    return (
      <div className="space-y-2">
        <label htmlFor={textareaId} className="text-sm font-medium text-muted-strong">
          {label}
        </label>
        <textarea
          ref={ref}
          id={textareaId}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          className={cn(
            "min-h-28 w-full resize-y rounded-2xl border bg-surface px-4 py-3 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted",
            error ? "border-red-400/70" : "border-border focus:border-yellow-400/80 hover:border-yellow-400/30",
            className,
          )}
          {...props}
        />
        {error ? (
          <p id={errorId} className="text-sm text-red-600 dark:text-red-300">
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";
