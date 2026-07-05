"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

export function AnimatedBackground({ className }: { className?: string }) {
  const meshRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!meshRef.current || !linesRef.current) return;

    const context = gsap.context(() => {
      gsap.to(meshRef.current, {
        backgroundPosition: "70% 42%, 24% 74%, 50% 50%",
        duration: 14,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      gsap.to(linesRef.current, {
        xPercent: 4,
        yPercent: -3,
        duration: 9,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    });

    return () => context.revert();
  }, []);

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      <div
        className="absolute inset-0 opacity-90 dark:hidden"
        style={{
          background:
            "radial-gradient(circle at 58% 28%, rgba(234,179,8,0.18), transparent 28%), radial-gradient(circle at 18% 78%, rgba(250,204,21,0.12), transparent 32%), linear-gradient(135deg, #f7f7f2 0%, #ffffff 46%, #efefea 100%)",
          backgroundSize: "130% 130%, 150% 150%, 100% 100%",
        }}
      />
      <div
        ref={meshRef}
        className="absolute inset-0 hidden opacity-90 dark:block"
        style={{
          background:
            "radial-gradient(circle at 58% 28%, rgba(234,179,8,0.22), transparent 28%), radial-gradient(circle at 18% 78%, rgba(250,204,21,0.14), transparent 32%), linear-gradient(135deg, #040405 0%, #101012 44%, #050507 100%)",
          backgroundSize: "130% 130%, 150% 150%, 100% 100%",
        }}
      />
      <div
        ref={linesRef}
        className="absolute -inset-16 opacity-[0.16] dark:opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(113,113,122,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(113,113,122,0.16) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "linear-gradient(to bottom, transparent, black 18%, black 74%, transparent)",
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_0%,rgba(255,255,255,0.42)_44%,transparent_62%)] dark:bg-[linear-gradient(115deg,transparent_0%,rgba(255,255,255,0.05)_44%,transparent_62%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(255,255,255,0.28)_78%)] dark:bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.58)_78%)]" />
      <div className="noise-overlay absolute inset-0 opacity-[0.08] dark:opacity-[0.16]" />
    </div>
  );
}
