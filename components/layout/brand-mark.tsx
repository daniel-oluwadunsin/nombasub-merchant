"use client";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useTheme } from "../theme/theme-provider";

export function BrandMark({ className }: { className?: string }) {
  const theme = useTheme();
  return (
    <Link href="/" className={cn("group inline-flex items-center", className)}>
      <span className="relative block h-11 w-40 transition-transform duration-300 group-hover:scale-[1.02]">
        <Image
          src={
            theme.resolvedTheme === "light" ? "/logo-light.png" : "/logo.png"
          }
          alt="Nombasub"
          fill
          sizes="160px"
          className="object-contain object-left"
          priority
        />
      </span>
    </Link>
  );
}
