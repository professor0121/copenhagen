"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { THEME_MODES, type ThemeMode } from "@/lib/constants";
import { cn } from "@/lib/utils";

const THEME_LABELS: Record<ThemeMode, string> = {
  light: "Light theme",
  dark: "Dark theme",
  system: "System theme",
};

const THEME_ICONS: Record<ThemeMode, typeof Sun> = {
  light: Sun,
  dark: Moon,
  system: Monitor,
};

export function ThemeSwitcher() {
  const { mode, setMode } = useTheme();

  return (
    <div
      role="group"
      aria-label="Theme preference"
      className="inline-flex items-center gap-0.5 rounded-lg border border-border bg-surface p-1"
    >
      {THEME_MODES.map((option) => {
        const Icon = THEME_ICONS[option];
        const isActive = mode === option;

        return (
          <button
            key={option}
            type="button"
            onClick={() => setMode(option)}
            aria-label={THEME_LABELS[option]}
            aria-pressed={isActive}
            title={THEME_LABELS[option]}
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer",
              isActive
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}

