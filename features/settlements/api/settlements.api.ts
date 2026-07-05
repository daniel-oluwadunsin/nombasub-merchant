import { apiRequest } from "@/lib/api/client";
import type {
  SettlementFilters,
  SettlementPayoutDetail,
  SettlementPayoutsResponse,
} from "@/features/settlements/types/settlement.types";

function queryString(filters: SettlementFilters) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.set(key, String(value));
    }
  });
  return params.toString();
}

export function getSettlementPayouts(filters: SettlementFilters) {
  return apiRequest<SettlementPayoutsResponse>(`/v1/settlement-payouts/?${queryString(filters)}`);
}

export function getSettlementPayout(id: string) {
  return apiRequest<SettlementPayoutDetail>(`/v1/settlement-payouts/${encodeURIComponent(id)}`);
}
