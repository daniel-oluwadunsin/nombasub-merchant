export type WebhookDeliveryStatus =
  | "success"
  | "delivered"
  | "failed"
  | "retrying"
  | "pending"
  | "processing";

export type WebhookDeliveryAttempt = {
  id: string;
  webhookDeliveryId: string;
  statusCode: number;
  responseBody: string;
  attemptCount: number;
  createdAt: string;
};

export type WebhookDeliveryListItem = {
  id: string;
  endpointUrl: string;
  eventType: string;
  payload: string;
  status: WebhookDeliveryStatus | string;
  retryCount: number;
  maxAttemptCount: number;
  createdAt: string;
  updatedAt: string;
  latestAttempt: WebhookDeliveryAttempt | null;
};

export type WebhookDeliveryDetail = Omit<WebhookDeliveryListItem, "latestAttempt"> & {
  attempts: WebhookDeliveryAttempt[];
};

export type WebhookDeliveryFilters = {
  page: number;
  limit: number;
  search?: string;
  status?: string;
  eventType?: string;
  from?: string;
  to?: string;
};

export type WebhookDeliveryStats = {
  total: number;
  successful: number;
  failed: number;
  retrying: number;
};

export type WebhookDeliveryListResponse = {
  data: WebhookDeliveryListItem[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  stats: WebhookDeliveryStats;
};
