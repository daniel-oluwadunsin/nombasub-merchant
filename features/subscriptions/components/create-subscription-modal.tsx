"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useCustomers } from "@/features/customers/hooks/use-customers";
import { usePlans } from "@/features/plans/hooks/use-plans";
import { formatMoney, formatPlanInterval } from "@/features/plans/utils/plan-format";
import { useCreateSubscription } from "@/features/subscriptions/hooks/use-create-subscription";
import { createSubscriptionSchema } from "@/features/subscriptions/schemas/subscription.schema";
import { ApiError } from "@/lib/api/client";

type FormValues = {
  planCode: string;
  customerEmail: string;
  allowRetries: boolean;
};

export function CreateSubscriptionModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const plans = usePlans({ page: 1, limit: 100, status: "active" });
  const customers = useCustomers({ page: 1, limit: 100 });
  const createSubscription = useCreateSubscription();

  const form = useForm<FormValues>({
    resolver: zodResolver(createSubscriptionSchema),
    defaultValues: {
      planCode: "",
      customerEmail: "",
      allowRetries: true,
    },
  });
  const allowRetries = useWatch({
    control: form.control,
    name: "allowRetries",
  });

  const planOptions = useMemo(() => {
    if (plans.isLoading) return [{ label: "Loading active plans...", value: "" }];
    const data = plans.data?.data.data ?? [];
    if (!data.length) return [{ label: "No active plans available", value: "" }];
    return [
      { label: "Select a plan", value: "" },
      ...data.map((plan) => ({
        label: `${plan.name} - ${formatMoney(plan.amount, plan.currency)}/${formatPlanInterval(plan.interval, plan.intervalCount)}`,
        value: plan.code,
      })),
    ];
  }, [plans.data?.data.data, plans.isLoading]);

  const customerOptions = useMemo(() => {
    if (customers.isLoading) return [{ label: "Loading customers...", value: "" }];
    const data = customers.data?.data.data ?? [];
    if (!data.length) return [{ label: "No customers available", value: "" }];
    return [
      { label: "Select a customer", value: "" },
      ...data.map((customer) => ({
        label: customer.name ? `${customer.name}, ${customer.email}` : customer.email,
        value: customer.email,
      })),
    ];
  }, [customers.data?.data.data, customers.isLoading]);

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      await createSubscription.mutateAsync({
        planCode: values.planCode,
        customerEmailOrCode: values.customerEmail,
        allowRetries: values.allowRetries,
      });
      form.reset();
      onClose();
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : "Unable to create subscription.");
    }
  });

  const selectsLoading = plans.isLoading || customers.isLoading;
  const canSubmit =
    !selectsLoading &&
    !createSubscription.isPending &&
    (plans.data?.data.data.length ?? 0) > 0 &&
    (customers.data?.data.data.length ?? 0) > 0;

  return (
    <Modal
      open={open}
      title="Create subscription"
      description="Attach an existing customer to an active recurring plan."
      onClose={onClose}
      showDefaultClose={false}
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <Select
          label="Plan"
          options={planOptions}
          disabled={plans.isLoading || createSubscription.isPending}
          error={form.formState.errors.planCode?.message}
          {...form.register("planCode")}
        />
        <Select
          label="Customer"
          options={customerOptions}
          disabled={customers.isLoading || createSubscription.isPending}
          error={form.formState.errors.customerEmail?.message}
          {...form.register("customerEmail")}
        />
        <Switch
          checked={Boolean(allowRetries)}
          onCheckedChange={(checked) => form.setValue("allowRetries", checked, { shouldDirty: true })}
          label="Allow retries"
          description="After an invoice fails, NombaSub will retry it three times before eventually pausing the subscription."
          disabled={createSubscription.isPending}
        />
        {plans.error || customers.error ? (
          <div className="rounded-2xl border border-red-400/20 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-100">
            Unable to load plans or customers. Please retry.
          </div>
        ) : null}
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose} disabled={createSubscription.isPending}>
            Cancel
          </Button>
          <Button type="submit" loading={createSubscription.isPending} disabled={!canSubmit}>
            Create subscription
          </Button>
        </div>
      </form>
    </Modal>
  );
}
