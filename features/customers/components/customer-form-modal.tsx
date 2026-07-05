"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { useCreateCustomer } from "@/features/customers/hooks/use-create-customer";
import { useUpdateCustomer } from "@/features/customers/hooks/use-update-customer";
import { customerSchema } from "@/features/customers/schemas/customer.schema";
import type { Customer, CustomerFormValues } from "@/features/customers/types/customer.types";
import { ApiError } from "@/lib/api/client";

const defaultValues: CustomerFormValues = {
  name: "",
  email: "",
  phoneNumber: "",
};

export function CustomerFormModal({
  open,
  mode,
  customer,
  onClose,
}: {
  open: boolean;
  mode: "create" | "edit";
  customer?: Customer | null;
  onClose: () => void;
}) {
  const createCustomer = useCreateCustomer();
  const updateCustomer = useUpdateCustomer();
  const isEdit = mode === "edit" && Boolean(customer);
  const isPending = createCustomer.isPending || updateCustomer.isPending;

  const form = useForm<CustomerFormValues>({
    resolver: zodResolver(customerSchema),
    defaultValues,
  });

  useEffect(() => {
    if (!open) return;
    form.reset(
      isEdit && customer
        ? {
            name: customer.name ?? "",
            email: customer.email,
            phoneNumber: customer.phoneNumber ?? "",
          }
        : defaultValues,
    );
  }, [customer, form, isEdit, open]);

  const onSubmit = form.handleSubmit(async (values) => {
    const payload = {
      name: values.name?.trim() || undefined,
      email: values.email.trim(),
      phoneNumber: values.phoneNumber?.trim() || undefined,
    };

    try {
      if (isEdit && customer) {
        await updateCustomer.mutateAsync({ emailOrCode: customer.code, payload });
      } else {
        await createCustomer.mutateAsync(payload);
      }
      onClose();
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : "Unable to save customer.");
    }
  });

  return (
    <Modal
      open={open}
      title={isEdit ? "Edit customer" : "Create customer"}
      description="Only email is required. Name and phone help with support and reminders."
      onClose={onClose}
      showDefaultClose={false}
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <Input label="Name" placeholder="Ada Lovelace" error={form.formState.errors.name?.message} {...form.register("name")} />
        <Input label="Email" type="email" placeholder="ada@example.com" error={form.formState.errors.email?.message} {...form.register("email")} />
        <Input label="Phone number" placeholder="+2348000000000" error={form.formState.errors.phoneNumber?.message} {...form.register("phoneNumber")} />
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose} disabled={isPending}>
            Cancel
          </Button>
          <Button type="submit" loading={isPending}>
            {isEdit ? "Save changes" : "Create customer"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
