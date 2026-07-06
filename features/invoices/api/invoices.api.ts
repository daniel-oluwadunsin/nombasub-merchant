import { apiRequest } from "@/lib/api/client";
import type {
  GenerateInvoiceCheckoutLinkPayload,
  GenerateInvoiceCheckoutLinkResponse,
  Invoice,
  InvoicesFilters,
  PaginatedInvoices,
} from "@/features/invoices/types/invoice.types";

function queryString(filters: InvoicesFilters) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.set(key, String(value));
    }
  });
  return params.toString();
}

export function getInvoices(filters: InvoicesFilters) {
  return apiRequest<PaginatedInvoices>(`/v1/invoice/?${queryString(filters)}`);
}

export function getInvoice(idOrCode: string) {
  return apiRequest<Invoice>(`/v1/invoice/${idOrCode}`);
}

export function generateInvoiceCheckoutLink(idOrCode: string, payload: GenerateInvoiceCheckoutLinkPayload) {
  return apiRequest<GenerateInvoiceCheckoutLinkResponse>(`/v1/invoice/${idOrCode}/checkout-link`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
