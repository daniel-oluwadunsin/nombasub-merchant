"use client";

import { useState } from "react";
import { RiCheckLine, RiFileCopyLine } from "react-icons/ri";
import { parsePayload } from "@/features/webhook-deliveries/utils/webhook-delivery-format";

export function PayloadViewer({ payload }: { payload: string }) {
  const [copied, setCopied] = useState(false);
  const formatted = parsePayload(payload);

  const copyPayload = async () => {
    await navigator.clipboard.writeText(formatted);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <section className="rounded-2xl border border-border bg-zinc-950 text-white dark:border-emerald-400/10">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">Payload</p>
        <button
          type="button"
          onClick={copyPayload}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:border-yellow-300/40 hover:text-yellow-100"
        >
          {copied ? <RiCheckLine className="size-4" /> : <RiFileCopyLine className="size-4" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="max-h-[360px] overflow-auto p-4 font-mono text-xs leading-6 text-emerald-300 [text-shadow:0_0_18px_rgba(16,185,129,0.2)]">
        {formatted}
      </pre>
    </section>
  );
}
