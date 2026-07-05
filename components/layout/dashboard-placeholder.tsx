"use client";

import { useState, type ComponentType } from "react";
import { RiAddLine } from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

type DashboardPlaceholderProps = {
  title: string;
  description: string;
  actionLabel: string;
  modalTitle: string;
  modalDescription: string;
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
};

export function DashboardPlaceholder({
  title,
  description,
  actionLabel,
  modalTitle,
  modalDescription,
  icon: Icon,
}: DashboardPlaceholderProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-yellow-700 dark:text-yellow-100/80">Merchant dashboard</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">{description}</p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <RiAddLine className="size-5" aria-hidden />
          {actionLabel}
        </Button>
      </header>

      <section className="grid min-h-[420px] place-items-center rounded-2xl border border-border bg-surface p-6 text-center shadow-sm dark:bg-white/[0.035]">
        <div className="max-w-md">
          <div className="mx-auto grid size-14 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 text-yellow-700 dark:border-yellow-200/25 dark:bg-yellow-200/10 dark:text-yellow-100">
            <Icon className="size-7" aria-hidden />
          </div>
          <h2 className="mt-6 text-xl font-semibold tracking-tight text-foreground">{title} workspace</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            This page is wired into the dashboard shell and ready for the next implementation pass.
          </p>
        </div>
      </section>

      <Modal open={open} title={modalTitle} description={modalDescription} onClose={() => setOpen(false)}>
        <div className="rounded-2xl border border-border bg-surface-muted p-4 text-sm leading-6 text-muted">
          The creation flow will live here as a focused modal so merchants can complete the task without leaving this workspace.
        </div>
      </Modal>
    </div>
  );
}
