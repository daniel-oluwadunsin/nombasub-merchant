"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { RiFingerprintLine } from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { ApiError } from "@/lib/api/client";
import { useSignIn } from "@/features/auth/hooks/use-sign-in";
import {
  signInSchema,
  type SignInInput,
} from "@/features/auth/schemas/auth.schema";
import { useAuthStore } from "@/features/auth/store/auth.store";

export function SignInForm() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  const signIn = useSignIn();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInInput>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      accountId: "",
      password: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    const response = await signIn.mutateAsync(values);

    setAuth({
      tenant: {
        accountId: response.data.tenant?.accountId ?? values.accountId,
        businessName: response.data.tenant?.businessName,
      },
      accessToken: response.data.accessToken,
      expiresAt: response.data.expiresAt,
    });

    router.push("/dashboard");
  });

  const errorMessage =
    signIn.error instanceof ApiError
      ? signIn.error.message
      : signIn.error
        ? "Unable to sign in right now."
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
      <PasswordInput
        autoComplete="current-password"
        placeholder="Enter your password"
        error={errors.password?.message}
        {...register("password")}
      />
      <Button type="submit" className="w-full" loading={signIn.isPending}>
        Sign In
      </Button>
      <p className="text-center text-sm text-muted">
        New to Nombasub?{" "}
        <Link
          href="/sign-up"
          className="font-medium text-yellow-700 transition-colors hover:text-yellow-600 dark:text-yellow-200 dark:hover:text-yellow-100"
        >
          Create a tenant
        </Link>
      </p>
    </form>
  );
}
