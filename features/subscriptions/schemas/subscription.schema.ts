import { z } from "zod";

export const createSubscriptionSchema = z.object({
  planCode: z.string().min(1, "Select a plan."),
  customerEmail: z.string().email("Select a customer."),
  allowRetries: z.boolean(),
});
