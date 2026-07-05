import { z } from "zod";

export const signUpSchema = z.object({
  accountId: z.string().trim().min(1, "Nomba Account ID is required"),
  businessName: z.string().trim().min(1, "Business name is required"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(72, "Password must be 72 characters or fewer"),
});

export const signInSchema = z.object({
  accountId: z.string().trim().min(1, "Nomba Account ID is required"),
  password: z.string().min(1, "Password is required"),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
