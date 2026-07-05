"use client";

import { motion } from "framer-motion";
import {
  RiArrowRightLine,
  RiBankCardLine,
  RiCodeSSlashLine,
  RiExchangeDollarLine,
  RiGitBranchLine,
  RiRobot2Line,
  RiShieldCheckLine,
  RiWebhookLine,
} from "react-icons/ri";
import { AnimatedBackground } from "@/components/layout/animated-background";
import { BrandMark } from "@/components/layout/brand-mark";
import { ThemeSwitch } from "@/components/theme/theme-switch";
import { LinkButton } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const features = [
  {
    title: "Tokenized card billing",
    copy: "Store reusable payment sources after checkout and retry invoices with clean lifecycle state.",
    icon: RiBankCardLine,
  },
  {
    title: "Direct debit mandates",
    copy: "Initialize mandates, poll authorization status, and bill bank payment sources on schedule.",
    icon: RiShieldCheckLine,
  },
  {
    title: "Recurring invoices",
    copy: "Create upcoming invoices, collect due balances, and surface fallback checkout links.",
    icon: RiExchangeDollarLine,
  },
  {
    title: "Webhook forwarding",
    copy: "Emit signed merchant events with durable delivery logs and retry-ready queueing.",
    icon: RiWebhookLine,
  },
  {
    title: "AI-ready MCP operations",
    copy: "Model billing primitives cleanly enough for future assistant-led operations.",
    icon: RiRobot2Line,
  },
];

function FeaturePill({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "rounded-full border border-yellow-500/25 bg-yellow-400/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-yellow-700 dark:border-yellow-200/20 dark:bg-yellow-200/10 dark:text-yellow-100",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <AnimatedBackground />
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between py-6">
          <BrandMark />
          <nav className="hidden items-center gap-2 sm:flex">
            <ThemeSwitch compact />
            <a
              href="http://nombasub.mintlify.site/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full px-4 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-muted hover:text-yellow-700 dark:hover:text-yellow-100"
            >
              Developer Docs
            </a>
            <LinkButton
              href="/sign-in"
              variant="secondary"
              className="h-10 px-4"
            >
              Sign In
            </LinkButton>
          </nav>
        </header>
        <section className="flex flex-1 items-center justify-center py-16 text-center">
          <div className="mx-auto max-w-4xl">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.08 } },
              }}
            >
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="flex flex-wrap justify-center gap-2"
              >
                <FeaturePill>Managed subscriptions</FeaturePill>
                <FeaturePill>Nomba native</FeaturePill>
              </motion.div>
              <motion.h1
                variants={{
                  hidden: { opacity: 0, y: 28 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="mt-7 text-5xl font-medium leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
              >
                Recurring billing infrastructure for Nomba-powered businesses.
              </motion.h1>
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-muted sm:text-xl"
              >
                Nombasub is a managed subscription engine built on top of Nomba
                APIs for recurring billing, tokenized cards, direct debit,
                invoices, webhooks, and merchant billing automation.
              </motion.p>
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
              >
                <LinkButton href="/sign-up" className="w-full sm:w-auto">
                  Get Started{" "}
                  <RiArrowRightLine className="size-5" aria-hidden />
                </LinkButton>
                <a
                  href="http://nombasub.mintlify.site/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-surface-muted px-5 text-sm font-semibold text-foreground transition-colors hover:border-yellow-400/45 hover:bg-surface"
                >
                  <RiCodeSSlashLine
                    className="size-5 text-yellow-700 dark:text-yellow-200"
                    aria-hidden
                  />
                  Developer Docs
                </a>
              </motion.div>
            </motion.div>
          </div>
        </section>
        <section className="pb-10">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.article
                  key={feature.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ delay: index * 0.05, duration: 0.55 }}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border border-border bg-surface/80 p-5 shadow-sm backdrop-blur-xl dark:bg-white/[0.055] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                >
                  <Icon
                    className="size-6 text-yellow-700 dark:text-yellow-200"
                    aria-hidden
                  />
                  <h3 className="mt-5 text-base font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {feature.copy}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
