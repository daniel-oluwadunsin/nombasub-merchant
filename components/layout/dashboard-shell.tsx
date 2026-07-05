"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  RiBankCardLine,
  RiCodeBoxLine,
  RiDashboardLine,
  RiExchangeFundsLine,
  RiFileList3Line,
  RiLogoutBoxLine,
  RiMenuLine,
  RiPriceTag3Line,
  RiRepeatLine,
  RiSettings3Line,
  RiSideBarLine,
  RiUser3Line,
} from "react-icons/ri";
import { BrandMark } from "@/components/layout/brand-mark";
import { ThemeSwitch } from "@/components/theme/theme-switch";
import { Button } from "@/components/ui/button";
import { useSignOut } from "@/features/auth/hooks/use-sign-out";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: RiDashboardLine },
  { label: "Plans", href: "/dashboard/plans", icon: RiPriceTag3Line },
  { label: "Customers", href: "/dashboard/customers", icon: RiUser3Line },
  { label: "Subscriptions", href: "/dashboard/subscriptions", icon: RiRepeatLine },
  { label: "Invoices", href: "/dashboard/invoices", icon: RiFileList3Line },
  { label: "Settlements", href: "/dashboard/settlements", icon: RiBankCardLine },
  { label: "Refunds", href: "/dashboard/refunds", icon: RiExchangeFundsLine },
  { label: "Webhook Deliveries", href: "/dashboard/webhook-deliveries", icon: RiCodeBoxLine },
  { label: "Settings", href: "/dashboard/settings", icon: RiSettings3Line },
];

function initials(name?: string | null) {
  if (!name) return "NS";
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const tenant = useAuthStore((state) => state.tenant);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const signOut = useSignOut();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const businessName = tenant?.businessName || "Nombasub merchant";
  const accountId = tenant?.accountId || "Nomba account";

  const handleSignOut = async () => {
    try {
      await signOut.mutateAsync();
    } finally {
      clearAuth();
      router.push("/sign-in");
    }
  };

  if (!isAuthenticated) {
    return (
      <main className="grid min-h-screen place-items-center bg-background px-4 text-foreground">
        <div className="max-w-sm rounded-2xl border border-border bg-surface p-6 text-center shadow-sm">
          <p className="text-sm text-muted">Please sign in to access your merchant dashboard.</p>
          <Button className="mt-5" onClick={() => router.push("/sign-in")}>
            Go to sign in
          </Button>
        </div>
      </main>
    );
  }

  const sidebar = (
    <aside
      className={cn(
        "flex h-full flex-col border-r border-border bg-surface/95 text-foreground backdrop-blur-xl transition-all duration-300 dark:bg-zinc-950/92",
        collapsed ? "w-[86px]" : "w-[286px]",
      )}
    >
      <div className="flex h-20 items-center justify-between gap-3 border-b border-border px-4">
        {!collapsed ? <BrandMark /> : <div className="grid size-10 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 text-sm font-semibold text-yellow-700 dark:border-yellow-200/25 dark:bg-yellow-200/10 dark:text-yellow-100">NS</div>}
        <button
          type="button"
          onClick={() => setCollapsed((value) => !value)}
          className="hidden size-10 place-items-center rounded-full border border-border text-muted transition-colors hover:border-yellow-400/40 hover:text-yellow-700 dark:hover:text-yellow-100 lg:grid"
          aria-label="Toggle sidebar"
        >
          <RiSideBarLine className="size-5" aria-hidden />
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex h-11 items-center gap-3 rounded-full border px-3 text-sm font-medium transition-colors",
                active
                  ? "border-yellow-500/30 bg-yellow-400/10 text-yellow-700 dark:border-yellow-200/30 dark:bg-yellow-200/10 dark:text-yellow-100"
                  : "border-transparent text-muted hover:bg-surface-muted hover:text-foreground",
                collapsed && "justify-center px-0",
              )}
              title={collapsed ? item.label : undefined}
            >
              <Icon className="size-5 shrink-0" aria-hidden />
              {!collapsed ? <span className="truncate">{item.label}</span> : null}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-3">
        <div className={cn("mb-3 flex items-center gap-3 rounded-2xl border border-border bg-surface-muted p-3", collapsed && "justify-center p-2")}>
          <div className="grid size-10 shrink-0 place-items-center rounded-full border border-yellow-500/25 bg-yellow-400/10 text-sm font-semibold text-yellow-700 dark:border-yellow-200/25 dark:bg-yellow-200/10 dark:text-yellow-100">
            {initials(businessName)}
          </div>
          {!collapsed ? (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">{businessName}</p>
              <p className="truncate text-xs text-muted">{accountId}</p>
            </div>
          ) : null}
        </div>
        <div className="mb-3">
          <ThemeSwitch compact={collapsed} />
        </div>
        <Button
          type="button"
          variant="secondary"
          className={cn("w-full", collapsed && "size-11 px-0")}
          loading={signOut.isPending}
          onClick={handleSignOut}
          title={collapsed ? "Sign out" : undefined}
        >
          {!signOut.isPending ? <RiLogoutBoxLine className="size-5" aria-hidden /> : null}
          {!collapsed ? "Sign out" : null}
        </Button>
      </div>
    </aside>
  );

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="lg:hidden">
        <header className="flex h-16 items-center justify-between border-b border-border bg-surface/90 px-4 backdrop-blur-xl dark:bg-zinc-950/90">
          <BrandMark />
          <button
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            className="grid size-10 place-items-center rounded-full border border-border text-muted"
            aria-label="Open navigation"
          >
            <RiMenuLine className="size-5" aria-hidden />
          </button>
        </header>
        {mobileOpen ? <div className="fixed inset-0 z-40 bg-zinc-950/50 dark:bg-black/60" onClick={() => setMobileOpen(false)} /> : null}
        <div className={cn("fixed inset-y-0 left-0 z-50 transition-transform duration-300", mobileOpen ? "translate-x-0" : "-translate-x-full")}>{sidebar}</div>
      </div>

      <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:block">{sidebar}</div>
      <section className={cn("min-h-screen transition-[padding] duration-300", collapsed ? "lg:pl-[86px]" : "lg:pl-[286px]")}>
        <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</div>
      </section>
    </main>
  );
}
