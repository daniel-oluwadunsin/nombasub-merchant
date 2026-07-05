"use client";

import { RiComputerLine, RiMoonLine, RiSunLine } from "react-icons/ri";
import { useTheme, type ThemePreference } from "@/components/theme/theme-provider";
import { cn } from "@/lib/utils";

const options: Array<{
  value: ThemePreference;
  label: string;
  icon: typeof RiSunLine;
}> = [
  { value: "light", label: "Light", icon: RiSunLine },
  { value: "dark", label: "Dark", icon: RiMoonLine },
  { value: "system", label: "System", icon: RiComputerLine },
];

export function ThemeSwitch({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme } = useTheme();

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full bg-transparent p-0.5",
        compact && "scale-95",
      )}
      aria-label="Theme preference"
    >
      {options.map((option) => {
        const Icon = option.icon;
        const active = theme === option.value;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setTheme(option.value)}
            className={cn(
              "inline-flex h-8 items-center justify-center gap-2 rounded-full px-3 text-xs font-medium text-muted transition-colors",
              active && "bg-surface-muted text-foreground",
              compact && "w-8 px-0",
            )}
            title={option.label}
            aria-pressed={active}
          >
            <Icon className="size-4" aria-hidden />
            {!compact ? option.label : null}
          </button>
        );
      })}
    </div>
  );
}
