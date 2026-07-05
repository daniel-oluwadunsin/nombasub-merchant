import { AuthCard } from "@/features/auth/components/auth-card";
import { AuthShell } from "@/features/auth/components/auth-shell";
import { SignInForm } from "@/features/auth/components/sign-in-form";

export default function SignInPage() {
  return (
    <AuthShell>
      <AuthCard
        eyebrow="Merchant access"
        title="Sign in to your billing desk"
        description="Use your Nomba account credentials to continue managing plans, invoices, mandates, and webhook operations."
      >
        <SignInForm />
      </AuthCard>
    </AuthShell>
  );
}
