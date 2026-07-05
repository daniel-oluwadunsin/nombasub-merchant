"use client";

import { RiRepeatLine } from "react-icons/ri";
import { DashboardPlaceholder } from "@/components/layout/dashboard-placeholder";

export default function SubscriptionsPage() {
  return (
    <DashboardPlaceholder
      title="Subscriptions"
      description="Monitor active, past-due, paused, canceled, and non-renewing subscription relationships."
      actionLabel="Create subscription"
      modalTitle="Create subscription"
      modalDescription="Attach a customer to a plan and choose how the recurring billing source is collected."
      icon={RiRepeatLine}
    />
  );
}
