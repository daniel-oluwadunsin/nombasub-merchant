"use client";

import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type SwitchProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "value" | "onChange"> & {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string;
  description?: string;
};

export function Switch({ checked, onCheckedChange, label, description, className, ...props }: SwitchProps) {
  return (
    <div className={cn("flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface-muted p-4", className)}>
      <div>
        {label ? <p className="text-sm font-medium text-foreground">{label}</p> : null}
        {description ? <p className="mt-1 text-sm leading-5 text-muted">{description}</p> : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onCheckedChange(!checked)}
        className={cn(
          "relative h-7 w-12 shrink-0 overflow-hidden rounded-full border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300",
          checked ? "border-yellow-400 bg-yellow-400" : "border-border bg-background",
        )}
        {...props}
      >
        <span
          className={cn(
            "absolute top-1/2 size-5 -translate-y-1/2 rounded-full bg-white shadow-sm transition-transform",
            checked ? "translate-x-[22px]" : "translate-x-1",
          )}
        />
      </button>
    </div>
  );
}
