"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

type ThemeToggleProps = {
  className?: string;
};

export default function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { theme, toggleTheme, mounted } = useTheme();
  const isDark = mounted && theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--brand-border-strong)] bg-[var(--brand-surface)] text-[var(--brand-navy)] transition-colors hover:bg-[var(--brand-ice)] hover:text-[var(--brand-blue)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)] ${className}`}
    >
      <span className="relative h-5 w-5">
        <Sun
          className={`absolute inset-0 h-5 w-5 transition-all ${mounted ? (isDark ? "scale-100 opacity-100" : "scale-75 opacity-0") : "scale-75 opacity-0"}`}
          aria-hidden="true"
        />
        <Moon
          className={`absolute inset-0 h-5 w-5 transition-all ${mounted ? (isDark ? "scale-75 opacity-0" : "scale-100 opacity-100") : "scale-100 opacity-100"}`}
          aria-hidden="true"
        />
      </span>
    </button>
  );
}
