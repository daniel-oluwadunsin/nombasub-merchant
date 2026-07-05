import { apiRequest } from "@/lib/api/client";
import type {
  Customer,
  CustomerDetail,
  CustomerPayload,
  CustomersFilters,
  PaginatedCustomers,
} from "@/features/customers/types/customer.types";

function queryString(filters: CustomersFilters) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.set(key, String(value));
    }
  });
  return params.toString();
}

export function getCustomers(filters: CustomersFilters) {
  return apiRequest<PaginatedCustomers>(`/v1/customer/?${queryString(filters)}`);
}

export function getCustomer(emailOrCode: string) {
  return apiRequest<CustomerDetail>(`/v1/customer/${encodeURIComponent(emailOrCode)}`);
}

export function createCustomer(payload: CustomerPayload) {
  return apiRequest<Customer>("/v1/customer/", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateCustomer(emailOrCode: string, payload: CustomerPayload) {
  return apiRequest<Customer>(`/v1/customer/${encodeURIComponent(emailOrCode)}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function remindCardExpiry(emailOrCode: string, paymentSourceId: string) {
  return apiRequest<{ queued: boolean }>(
    `/v1/customer/${encodeURIComponent(emailOrCode)}/payment-sources/${paymentSourceId}/remind-card-expiry`,
    { method: "POST" },
  );
}
