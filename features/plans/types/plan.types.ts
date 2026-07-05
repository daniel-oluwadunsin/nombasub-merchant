export type PlanInterval = "daily" | "weekly" | "bi-weekly" | "monthly" | "quarterly" | "yearly";
export type PlanStatus = "active" | "inactive";

export type Plan = {
  id: string;
  name: string;
  description: string | null;
  code: string;
  amount: number;
  currency: string;
  interval: PlanInterval;
  intervalCount: number | null;
  trialPeriodDays: number;
  invoiceLimit: number | null;
  status: PlanStatus;
  archivedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type PlansFilters = {
  page: number;
  limit: number;
  search?: string;
  status?: string;
  interval?: string;
  from?: string;
  to?: string;
};

export type PaginatedPlans = {
  data: Plan[];
  totalCount: number;
  page?: number;
  limit?: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

export type PlanFormValues = {
  name: string;
  description?: string;
  amount: number;
  interval: PlanInterval;
  intervalCount: number;
  updateExistingSubscriptions: boolean;
};

export type CreatePlanPayload = {
  name: string;
  description?: string;
  amount: number;
  interval: PlanInterval;
  intervalCount: number;
  currency: "NGN";
};

export type UpdatePlanPayload = Partial<CreatePlanPayload> & {
  status?: PlanStatus;
  updateExistingSubscriptions?: boolean;
};
