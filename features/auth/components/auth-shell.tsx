"use client";

import type { ReactNode } from "react";
import { AnimatedBackground } from "@/components/layout/animated-background";
import { BrandMark } from "@/components/layout/brand-mark";
import { ThemeSwitch } from "@/components/theme/theme-switch";

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <AnimatedBackground />
      <div className="absolute right-4 top-4 z-20">
        <ThemeSwitch compact />
      </div>
      <section className="relative z-10 flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:px-10">
        <div className="w-full max-w-md">
          <BrandMark className="mb-8 justify-center" />
          {children}
        </div>
      </section>
    </main>
  );
}
