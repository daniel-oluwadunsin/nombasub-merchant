"use client";

import { flexRender, type Row } from "@tanstack/react-table";
import { motion } from "framer-motion";
import type { WebhookDeliveryListItem } from "@/features/webhook-deliveries/types/webhook-delivery.types";
import { cn } from "@/lib/utils";

export function WebhookDeliveryRow({
  row,
  selected,
  onSelect,
}: {
  row: Row<WebhookDeliveryListItem>;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.tr
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={onSelect}
      className={cn(
        "cursor-pointer border-b border-border transition-colors hover:bg-yellow-400/[0.055]",
        selected && "bg-yellow-400/[0.08] shadow-[inset_3px_0_0_rgba(234,179,8,0.9)]",
      )}
    >
      {row.getVisibleCells().map((cell) => (
        <td key={cell.id} className="px-4 py-3 align-middle">
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </td>
      ))}
    </motion.tr>
  );
}
