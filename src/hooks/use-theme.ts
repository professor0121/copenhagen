"use client";

import { useEffect } from "react";
import {
  THEME_MODES,
  THEME_STORAGE_KEY,
  type ThemeMode,
} from "@/lib/constants";
import { useThemeStore, type ResolvedTheme } from "@/store/theme-store";

function isThemeMode(value: string | null): value is ThemeMode {
  return value !== null && THEME_MODES.includes(value as ThemeMode);
}

function resolveSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyThemeToDocument(resolved: ResolvedTheme): void {
  const root = document.documentElement;
  if (root.dataset.theme === resolved) return;
  root.classList.toggle("dark", resolved === "dark");
  root.dataset.theme = resolved;
}

export function useTheme() {
  const mode = useThemeStore((state) => state.mode);
  const resolvedTheme = useThemeStore((state) => state.resolvedTheme);
  const setMode = useThemeStore((state) => state.setMode);
  const setResolvedTheme = useThemeStore((state) => state.setResolvedTheme);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (isThemeMode(saved) && saved !== mode) {
        setMode(saved);
      }
    } catch {
      // Ignore storage read errors
    }
    // Run once on mount to hydrate saved user preference
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const syncTheme = () => {
      const nextResolved: ResolvedTheme =
        mode === "system" ? resolveSystemTheme() : mode;
      setResolvedTheme(nextResolved);
      applyThemeToDocument(nextResolved);
    };

    syncTheme();

    if (mode !== "system") return;

    mediaQuery.addEventListener("change", syncTheme);
    return () => mediaQuery.removeEventListener("change", syncTheme);
  }, [mode, setResolvedTheme]);

  return {
    mode,
    resolvedTheme,
    setMode,
  };
}

