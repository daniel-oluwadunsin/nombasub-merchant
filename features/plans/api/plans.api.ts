import { apiRequest } from "@/lib/api/client";
import type {
  CreatePlanPayload,
  PaginatedPlans,
  Plan,
  PlansFilters,
  UpdatePlanPayload,
} from "@/features/plans/types/plan.types";

function queryString(filters: PlansFilters) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.set(key, String(value));
    }
  });
  return params.toString();
}

export function getPlans(filters: PlansFilters) {
  return apiRequest<PaginatedPlans>(`/v1/plan/?${queryString(filters)}`);
}

export function getPlan(planCode: string) {
  return apiRequest<Plan>(`/v1/plan/${planCode}`);
}

export function createPlan(payload: CreatePlanPayload) {
  return apiRequest<Plan>("/v1/plan/", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updatePlan(planCode: string, payload: UpdatePlanPayload) {
  return apiRequest<Plan>(`/v1/plan/${planCode}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}
