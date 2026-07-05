"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";
import { RiCloseLine } from "react-icons/ri";
import { Button } from "@/components/ui/button";

type ModalProps = {
  open: boolean;
  title: string;
  description?: string;
  children: ReactNode;
  onClose: () => void;
  showDefaultClose?: boolean;
};

export function Modal({ open, title, description, children, onClose, showDefaultClose = true }: ModalProps) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-zinc-950/45 px-4 py-6 backdrop-blur-sm dark:bg-black/70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="w-full max-w-lg rounded-2xl border border-border bg-surface p-5 shadow-2xl shadow-zinc-950/15"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.18 }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="modal-title" className="text-lg font-semibold tracking-tight text-foreground">
                  {title}
                </h2>
                {description ? <p className="mt-1 text-sm leading-6 text-muted">{description}</p> : null}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="grid size-9 shrink-0 place-items-center rounded-full border border-border text-muted transition-colors hover:border-yellow-400/40 hover:text-yellow-700 dark:hover:text-yellow-100"
                aria-label="Close modal"
              >
                <RiCloseLine className="size-5" aria-hidden />
              </button>
            </div>
            <div className="mt-6">{children}</div>
            {showDefaultClose ? (
              <div className="mt-6 flex justify-end">
                <Button type="button" variant="secondary" onClick={onClose}>
                  Close
                </Button>
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
