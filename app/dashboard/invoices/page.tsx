"use client";

import { RiFileList3Line } from "react-icons/ri";
import { DashboardPlaceholder } from "@/components/layout/dashboard-placeholder";

export default function InvoicesPage() {
  return (
    <DashboardPlaceholder
      title="Invoices"
      description="Track upcoming, open, paid, failed, and refunded invoices across subscription cycles."
      actionLabel="Create invoice"
      modalTitle="Create invoice"
      modalDescription="Create or review invoice details without leaving the dashboard context."
      icon={RiFileList3Line}
    />
  );
}
