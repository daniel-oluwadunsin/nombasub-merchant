"use client";

import { RiBankCardLine } from "react-icons/ri";
import { DashboardPlaceholder } from "@/components/layout/dashboard-placeholder";

export default function PaymentsPage() {
  return (
    <DashboardPlaceholder
      title="Payments"
      description="Review payment attempts, collection outcomes, failed reasons, and settlement-ready revenue."
      actionLabel="Record payment"
      modalTitle="Record payment"
      modalDescription="Payment operations will use modal workflows for focused review and action."
      icon={RiBankCardLine}
    />
  );
}
