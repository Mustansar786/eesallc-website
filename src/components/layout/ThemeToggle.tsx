"use client";

import { Moon, Sun } from "lucide-react";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, messages, toggleTheme } = usePreferences();
  const dark = theme === "dark";

  return (
    <button
      type="button"
      className={cn("theme", className)}
      aria-label={dark ? messages.prefs.switchToLight : messages.prefs.switchToDark}
      onClick={toggleTheme}
    >
      {dark ? <Sun className="h-4 w-4" strokeWidth={1.75} /> : <Moon className="h-4 w-4" strokeWidth={1.75} />}
    </button>
  );
}
