import { apiRequest } from "@/lib/api/client";
import type { RefundFilters, RefundsResponse } from "@/features/refunds/types/refund.types";

function queryString(filters: RefundFilters) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.set(key, String(value));
    }
  });
  return params.toString();
}

export function getRefunds(filters: RefundFilters) {
  return apiRequest<RefundsResponse>(`/v1/checkout/refunds?${queryString(filters)}`);
}

export function refundInvoice(payload: { invoiceId: string; reason: string }) {
  return apiRequest<null>("/v1/checkout/refunds", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
