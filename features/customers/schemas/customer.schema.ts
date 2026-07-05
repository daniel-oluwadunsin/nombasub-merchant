import { z } from "zod";

export const customerSchema = z.object({
  name: z.string().trim().optional(),
  email: z.string().trim().email("Enter a valid email address."),
  phoneNumber: z.string().trim().optional(),
});
