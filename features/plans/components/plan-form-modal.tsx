"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useCreatePlan } from "@/features/plans/hooks/use-create-plan";
import { useUpdatePlan } from "@/features/plans/hooks/use-update-plan";
import { planSchema } from "@/features/plans/schemas/plan.schema";
import type { Plan, PlanFormValues, PlanInterval } from "@/features/plans/types/plan.types";
import { ApiError } from "@/lib/api/client";

const intervalOptions: Array<{ label: string; value: PlanInterval }> = [
  { label: "Daily", value: "daily" },
  { label: "Weekly", value: "weekly" },
  { label: "Bi-weekly", value: "bi-weekly" },
  { label: "Monthly", value: "monthly" },
  { label: "Quarterly", value: "quarterly" },
  { label: "Yearly", value: "yearly" },
];

const defaultValues: PlanFormValues = {
  name: "",
  description: "",
  amount: 0,
  interval: "monthly",
  intervalCount: 1,
  updateExistingSubscriptions: false,
};

export function PlanFormModal({
  open,
  mode,
  plan,
  onClose,
}: {
  open: boolean;
  mode: "create" | "edit";
  plan?: Plan | null;
  onClose: () => void;
}) {
  const createPlan = useCreatePlan();
  const updatePlan = useUpdatePlan();
  const isEdit = mode === "edit" && Boolean(plan);
  const isPending = createPlan.isPending || updatePlan.isPending;

  const form = useForm<PlanFormValues>({
    resolver: zodResolver(planSchema),
    defaultValues,
  });
  const updateExistingSubscriptions = useWatch({
    control: form.control,
    name: "updateExistingSubscriptions",
  });

  useEffect(() => {
    if (!open) return;
    if (isEdit && plan) {
      form.reset({
        name: plan.name,
        description: plan.description ?? "",
        amount: plan.amount / 100,
        interval: plan.interval,
        intervalCount: plan.intervalCount ?? 1,
        updateExistingSubscriptions: false,
      });
    } else {
      form.reset(defaultValues);
    }
  }, [form, isEdit, open, plan]);

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      const payload = {
        name: values.name,
        description: values.description?.trim() || undefined,
        amount: Math.round(Number(values.amount) * 100),
        interval: values.interval,
        intervalCount: Number(values.intervalCount),
        currency: "NGN" as const,
      };

      if (isEdit && plan) {
        await updatePlan.mutateAsync({
          planCode: plan.code,
          payload: {
            ...payload,
            updateExistingSubscriptions: values.updateExistingSubscriptions,
          },
        });
      } else {
        await createPlan.mutateAsync(payload);
      }
      onClose();
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : "Unable to save plan.");
    }
  });

  return (
    <Modal
      open={open}
      title={isEdit ? "Edit plan" : "Create plan"}
      description={isEdit ? "Update pricing terms and decide how existing subscriptions should be handled." : "Create a recurring billing plan for subscriptions."}
      onClose={onClose}
      showDefaultClose={false}
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <Input
          label="Plan name"
          placeholder="Premium monthly"
          error={form.formState.errors.name?.message}
          {...form.register("name")}
        />
        <Textarea
          label="Description"
          placeholder="What this plan includes"
          error={form.formState.errors.description?.message}
          {...form.register("description")}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Amount"
            type="number"
            min="0"
            step="0.01"
            placeholder="5000"
            error={form.formState.errors.amount?.message}
            {...form.register("amount", { valueAsNumber: true })}
          />
          <Input label="Currency" value="NGN" readOnly disabled />
        </div>
        <div className="grid gap-4 sm:grid-cols-[1fr_160px]">
          <Select
            label="Interval"
            options={intervalOptions}
            error={form.formState.errors.interval?.message}
            {...form.register("interval")}
          />
          <Input
            label="Count"
            type="number"
            min="1"
            error={form.formState.errors.intervalCount?.message}
            {...form.register("intervalCount", { valueAsNumber: true })}
          />
        </div>
        {isEdit ? (
          <Switch
            checked={Boolean(updateExistingSubscriptions)}
            onCheckedChange={(checked) => form.setValue("updateExistingSubscriptions", checked, { shouldDirty: true })}
            label="Apply to existing subscriptions"
            description="Existing subscriptions will use the new plan version from their next billing cycle."
          />
        ) : null}
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose} disabled={isPending}>
            Cancel
          </Button>
          <Button type="submit" loading={isPending}>
            {isEdit ? "Save changes" : "Create plan"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
