import { apiRequest } from "@/lib/api/client";

export type DashboardAnalytics = {
  period: {
    from: string;
    to: string;
    currency: string;
    timezone: string;
  };
  top_cards: {
    monthly_recurring_revenue: {
      amount: number;
      helper: string;
    };
    total_revenue: {
      amount: number;
      last_30_days_amount: number;
      helper: string;
    };
    active_subscriptions: {
      count: number;
      total: number;
      helper: string;
    };
    total_customers: {
      count: number;
      total: number;
      helper: string;
    };
    arpu: {
      amount: number;
      helper: string;
    };
    payment_success_rate: {
      rate: number;
      successful: number;
      failed: number;
      helper: string;
    };
    outstanding_invoices: {
      amount: number;
      helper: string;
    };
  };
  summary: {
    gross_revenue: number;
    net_revenue: number;
    platform_fees: number;
    mrr: number;
    arr: number;
    revenue_growth_percent: number;
    active_subscriptions: number;
    new_subscriptions: number;
    canceled_subscriptions: number;
    past_due_subscriptions: number;
    payment_success_rate: number;
    payment_failure_rate: number;
    churn_rate: number;
    retention_rate: number;
  };
  revenue: {
    gross_revenue: number;
    net_revenue: number;
    platform_fees: number;
    mrr: number;
    arr: number;
    average_revenue_per_customer: number;
    average_revenue_per_subscription: number;
    revenue_growth_percent: number;
    previous_period: {
      gross_revenue: number;
      net_revenue: number;
      platform_fees: number;
      mrr: number;
    };
  };
  subscriptions: {
    total_subscriptions: number;
    active: number;
    trialing: number;
    past_due: number;
    paused: number;
    canceled: number;
    new: number;
    churned: number;
    non_renewing: number;
    subscription_growth_percent: number;
    churn_rate: number;
    retention_rate: number;
    breakdown_by_status: Array<{
      name: string;
      count: number;
    }>;
    by_payment_source_type: Array<{
      name: string;
      count: number;
    }>;
  };
  payments: {
    total_payment_attempts: number;
    successful_payments: number;
    failed_payments: number;
    success_rate: number;
    failure_rate: number;
    total_successful_amount: number;
    total_failed_amount: number;
    most_common_failure_reason: string;
    by_payment_method: Array<{
      method: string;
      attempts: number;
      successful: number;
      failed: number;
      success_rate: number;
      failure_rate: number;
      successful_amount: number;
      failed_amount: number;
    }>;
  };
  plans: {
    total_plans: number;
    top_plan_by_revenue: {
      plan_key: string;
      name: string;
      gross_revenue: number;
      active_subscriptions: number;
    } | null;
    revenue_by_plan: Array<{
      plan_key: string;
      name: string;
      interval: string;
      amount: number;
      active_subscriptions: number;
      new_subscriptions: number;
      canceled_subscriptions: number;
      gross_revenue: number;
      net_revenue: number;
      mrr: number;
      churn_rate: number;
      payment_success_rate: number;
    }>;
  };
  revenue_trend: {
    interval: string;
    data: Array<{
      date: string;
      gross_revenue: number;
      net_revenue: number;
      platform_fees: number;
      successful_payments: number;
      failed_payments: number;
      new_subscriptions: number;
      canceled_subscriptions: number;
    }>;
  };
  upcoming_renewals: {
    next_7_days: {
      count: number;
      expected_gross_revenue: number;
      expected_net_revenue: number;
    };
    next_30_days: {
      count: number;
      expected_gross_revenue: number;
      expected_net_revenue: number;
    };
    subscriptions: Array<{
      subscription_key: string;
      customer_key: string;
      customer_email: string;
      plan_name: string;
      amount: number;
      payment_method: string;
      next_billing_at: string;
      status: string;
    }>;
  };
  direct_debit_mandates: {
    mandates_created: number;
    active_mandates: number;
    pending_mandates: number;
    failed_mandates: number;
    mandate_activation_rate: number;
    average_activation_time_hours: number;
    pending: Array<{
      customer_key: string;
      customer_email: string;
      mandate_reference: string;
      status: string;
      created_at: string;
    }>;
  };
  webhooks: {
    events_sent: number;
    successful_deliveries: number;
    failed_deliveries: number;
    success_rate: number;
    pending_retries: number;
    most_failed_endpoint: string;
    recent_failed_deliveries: Array<{
      event_type: string;
      endpoint_url: string;
      response_status: number;
      attempt_count: number;
      next_retry_at: string;
    }>;
  };
  recent_failed_invoices: Array<{
    invoice_key: string;
    subscription_key: string;
    customer_key: string;
    customer_email: string;
    plan_name: string;
    amount_due: number;
    currency: string;
    payment_method: string;
    failure_reason: string;
    failed_at: string;
    status: string;
  }>;
  at_risk_customers: Array<{
    customer_key: string;
    email: string;
    subscription_key: string;
    plan_name: string;
    risk_reason: string;
    amount_at_risk: number;
    payment_method: string;
  }>;
  top_customers: Array<{
    customer_key: string;
    name: string;
    email: string;
    total_revenue: number;
    active_subscriptions: number;
    invoice_count: number;
  }>;
  ai_insights: Array<{
    type: "warning" | "opportunity" | "positive";
    title: string;
    message: string;
    metric: string;
    severity: "low" | "medium" | "high";
    recommended_action: string;
  }>;
};

export type DashboardAnalyticsFilters = {
  from?: string;
  to?: string;
};

export function getDashboardAnalytics(filters: DashboardAnalyticsFilters = {}) {
  const searchParams = new URLSearchParams();
  if (filters.from) {
    searchParams.set("from", filters.from);
  }
  if (filters.to) {
    searchParams.set("to", filters.to);
  }

  const query = searchParams.toString();
  return apiRequest<DashboardAnalytics>(
    `/v1/dashboard/analytics${query ? `?${query}` : ""}`,
  );
}
