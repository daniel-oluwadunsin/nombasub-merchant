import { z } from "zod";

export const planSchema = z.object({
  name: z.string().trim().min(2, "Enter a plan name."),
  description: z.string().trim().optional(),
  amount: z.number().positive("Enter an amount greater than zero."),
  interval: z.enum(["daily", "weekly", "bi-weekly", "monthly", "quarterly", "yearly"]),
  intervalCount: z.number().int().positive("Interval count must be at least 1."),
  updateExistingSubscriptions: z.boolean(),
});
