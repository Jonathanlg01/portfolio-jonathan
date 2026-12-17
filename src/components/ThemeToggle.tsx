"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import {
  readDomTheme,
  subscribeTheme,
  toggleTheme,
  type ThemeMode,
} from "@/lib/theme";

interface ThemeToggleProps {
  variant?: "compact" | "labeled";
  className?: string;
}

const getServerTheme = (): ThemeMode => "light";

export function ThemeToggle({
  variant = "labeled",
  className = "",
}: ThemeToggleProps) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    readDomTheme,
    getServerTheme,
  );

  const ariaLabel =
    theme === "dark"
      ? "Alternar para tema claro"
      : "Alternar para tema escuro";

  if (variant === "compact") {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={ariaLabel}
        title={ariaLabel}
        className={`inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[6px] border border-[var(--hairline)] bg-[var(--surface)]/60 text-[var(--ink)] transition-colors duration-150 ease-out hover:border-[var(--border-interactive)] hover:bg-[var(--surface-hover)] ${className}`}
      >
        <Moon
          className="h-[18px] w-[18px] dark:hidden"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <Sun
          className="hidden h-[18px] w-[18px] dark:block"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={ariaLabel}
      title={ariaLabel}
      className={`inline-flex min-h-[38px] shrink-0 cursor-pointer items-center justify-center rounded-[6px] border border-[var(--hairline)] bg-[var(--surface)]/60 px-3.5 py-2 text-[13px] font-medium leading-none text-[var(--ink)] transition-colors duration-150 ease-out hover:border-[var(--border-interactive)] hover:bg-[var(--surface-hover)] ${className}`}
    >
      <span className="inline-flex items-center gap-2 dark:hidden">
        <Moon
          className="h-4 w-4 shrink-0"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span>Escuro</span>
      </span>
      <span className="hidden items-center gap-2 dark:inline-flex">
        <Sun
          className="h-4 w-4 shrink-0"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span>Claro</span>
      </span>
    </button>
  );
}
