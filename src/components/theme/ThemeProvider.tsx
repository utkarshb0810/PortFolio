"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const STORAGE_KEY = "portfolio-theme";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");

  useEffect(() => {
    // Dark-only — theme toggle commented out in UI
    setThemeState("dark");
    applyTheme("dark");
    window.localStorage.setItem(STORAGE_KEY, "dark");
  }, []);

  const setTheme = useCallback((next: Theme) => {
    // Force dark while light mode is disabled
    const locked: Theme = "dark";
    void next;
    setThemeState(locked);
    applyTheme(locked);
    window.localStorage.setItem(STORAGE_KEY, locked);
  }, []);

  const toggleTheme = useCallback(() => {
    // no-op while dark-only
  }, []);

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme }),
    [theme, setTheme, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}
