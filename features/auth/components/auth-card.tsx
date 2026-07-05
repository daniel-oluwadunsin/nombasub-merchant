"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

export function AuthCard({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="w-full rounded-2xl border border-border bg-surface/86 p-5 shadow-2xl shadow-zinc-950/10 backdrop-blur-2xl dark:bg-zinc-950/72 dark:shadow-[0_32px_100px_rgba(0,0,0,0.46)] sm:p-7"
    >
      <div className="mb-7">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-yellow-700 dark:text-yellow-200/80">
          {eyebrow}
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{title}</h1>
        <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
      </div>
      {children}
    </motion.section>
  );
}
