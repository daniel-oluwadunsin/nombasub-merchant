"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { RiLoader4Line } from "react-icons/ri";
import { cn } from "@/lib/utils";

type SharedProps = {
  variant?: "primary" | "secondary" | "ghost";
  children: ReactNode;
  className?: string;
  loading?: boolean;
};

type ButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type LinkButtonProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

const variants = {
  primary:
    "border-yellow-300/70 bg-yellow-400 text-zinc-950 hover:bg-yellow-300",
  secondary:
    "border-border bg-surface-muted text-foreground shadow-sm hover:border-yellow-400/45 hover:bg-surface",
  ghost: "border-transparent bg-transparent text-muted hover:text-yellow-600 dark:hover:text-yellow-200",
};

export function Button({ variant = "primary", className, children, loading = false, disabled, ...props }: ButtonProps) {
  return (
    <motion.span whileHover={{ y: disabled || loading ? 0 : -1 }} whileTap={{ scale: disabled || loading ? 1 : 0.98 }} className="inline-flex">
      <button
        className={cn(
          "inline-flex h-12 items-center justify-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300 disabled:pointer-events-none disabled:opacity-60",
          variants[variant],
          className,
        )}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading ? <RiLoader4Line className="size-5 animate-spin" aria-hidden /> : null}
        {children}
      </button>
    </motion.span>
  );
}

export function LinkButton({ variant = "primary", className, children, href, loading = false, ...props }: LinkButtonProps) {
  return (
    <motion.span whileHover={{ y: loading ? 0 : -1 }} whileTap={{ scale: loading ? 1 : 0.98 }} className="inline-flex">
      <Link
        href={href}
        className={cn(
          "inline-flex h-12 items-center justify-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300",
          variants[variant],
          className,
        )}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading ? <RiLoader4Line className="size-5 animate-spin" aria-hidden /> : null}
        {children}
      </Link>
    </motion.span>
  );
}
