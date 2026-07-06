import { AuthCard } from "@/features/auth/components/auth-card";
import { AuthRedirectGuard } from "@/features/auth/components/auth-redirect-guard";
import { AuthShell } from "@/features/auth/components/auth-shell";
import { SignUpForm } from "@/features/auth/components/sign-up-form";

export default function SignUpPage() {
  return (
    <AuthRedirectGuard>
      <AuthShell>
        <AuthCard
          eyebrow="Tenant setup"
          title="Create your merchant workspace"
          description="Connect a Nomba account to Nombasub and generate the tenant credentials your billing workflows will use."
        >
          <SignUpForm />
        </AuthCard>
      </AuthShell>
    </AuthRedirectGuard>
  );
}
