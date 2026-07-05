"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { RiBuilding2Line, RiFingerprintLine } from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { ApiError } from "@/lib/api/client";
import { useSignUp } from "@/features/auth/hooks/use-sign-up";
import {
  signUpSchema,
  type SignUpInput,
} from "@/features/auth/schemas/auth.schema";

export function SignUpForm() {
  const router = useRouter();
  const signUp = useSignUp();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      accountId: "",
      businessName: "",
      password: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    await signUp.mutateAsync(values);
    router.push("/sign-in");
  });

  const errorMessage =
    signUp.error instanceof ApiError
      ? signUp.error.message
      : signUp.error
        ? "Unable to create tenant right now."
        : null;

  return (
    <form className="space-y-5 flex flex-col" onSubmit={onSubmit} noValidate>
      <FormError message={errorMessage} />
      <Input
        label="Nomba Account ID"
        placeholder="nomba-account-id"
        autoComplete="organization"
        icon={<RiFingerprintLine className="size-5" aria-hidden />}
        error={errors.accountId?.message}
        {...register("accountId")}
      />
      <Input
        label="Business Name"
        placeholder="Acme Digital"
        autoComplete="organization-title"
        icon={<RiBuilding2Line className="size-5" aria-hidden />}
        error={errors.businessName?.message}
        {...register("businessName")}
      />
      <PasswordInput
        autoComplete="new-password"
        placeholder="Create a secure password"
        error={errors.password?.message}
        {...register("password")}
      />
      <Button type="submit" className="w-full" loading={signUp.isPending}>
        Create Account
      </Button>
      <p className="text-center text-sm text-muted">
        Already have a tenant?{" "}
        <Link
          href="/sign-in"
          className="font-medium text-yellow-700 transition-colors hover:text-yellow-600 dark:text-yellow-200 dark:hover:text-yellow-100"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}
