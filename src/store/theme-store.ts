import { create } from "zustand";
import { THEME_STORAGE_KEY, type ThemeMode } from "@/lib/constants";

export type ResolvedTheme = "light" | "dark";

interface ThemeState {
  mode: ThemeMode;
  resolvedTheme: ResolvedTheme;
  setMode: (mode: ThemeMode) => void;
  setResolvedTheme: (resolved: ResolvedTheme) => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  mode: "system",
  resolvedTheme: "light",
  setMode: (mode) => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, mode);
      } catch {
        // Ignore storage write failures (e.g., private browsing restrictions)
      }
    }
    set({ mode });
  },
  setResolvedTheme: (resolvedTheme) => set({ resolvedTheme }),
}));

