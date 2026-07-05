"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { updatePlan } from "@/features/plans/api/plans.api";
import type { UpdatePlanPayload } from "@/features/plans/types/plan.types";

export function useUpdatePlan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ planCode, payload }: { planCode: string; payload: UpdatePlanPayload }) =>
      updatePlan(planCode, payload),
    onSuccess: (response, variables) => {
      toast.success("Plan updated successfully");
      queryClient.invalidateQueries({ queryKey: ["plans"] });
      queryClient.setQueryData(["plan", variables.planCode], response);
    },
  });
}
