"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="relative p-2 rounded-full bg-white/10 dark:bg-black/20 hover:bg-white/20 dark:hover:bg-white/10 transition-colors border border-white/10"
      aria-label="Toggle theme"
    >
      <Sun className="h-5 w-5 dark:scale-0 dark:-rotate-90 transition-all text-accent" />
      <Moon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-5 w-5 scale-0 rotate-90 dark:scale-100 dark:rotate-0 transition-all text-accent" />
    </button>
  );
}
