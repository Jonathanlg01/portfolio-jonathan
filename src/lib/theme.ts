export type ThemeMode = "light" | "dark";

export const THEME_STORAGE_KEY = "portfolio-jonathan-theme";
const THEME_CHANGE_EVENT = "portfolio-theme-change";

/**
 * Script inline executado no <head> antes da hidratação para evitar FOUC.
 * Prioridade: localStorage ("light" | "dark") -> prefers-color-scheme: dark -> light padrão.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var k="${THEME_STORAGE_KEY}";var s=window.localStorage.getItem(k);var d=s==="dark"||(s!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(_e){}})();`;

export function readDomTheme(): ThemeMode {
  if (typeof document === "undefined") {
    return "light";
  }
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function applyTheme(theme: ThemeMode, persist = true): void {
  if (typeof document === "undefined") return;

  document.documentElement.classList.toggle("dark", theme === "dark");

  if (persist) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignora falhas de storage bloqueado (ex.: modo privado restrito)
    }
  }

  window.dispatchEvent(new CustomEvent<ThemeMode>(THEME_CHANGE_EVENT, { detail: theme }));
}

export function toggleTheme(): ThemeMode {
  const next: ThemeMode = readDomTheme() === "dark" ? "light" : "dark";
  applyTheme(next, true);
  return next;
}

export function subscribeTheme(onChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleCustom = () => onChange();

  const handleStorage = (event: StorageEvent) => {
    if (event.key !== THEME_STORAGE_KEY) return;
    const saved = event.newValue;
    const isDark =
      saved === "dark" ||
      (saved !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", isDark);
    onChange();
  };

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const handleMedia = (event: MediaQueryListEvent) => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      saved = null;
    }
    if (saved !== "light" && saved !== "dark") {
      document.documentElement.classList.toggle("dark", event.matches);
      onChange();
    }
  };

  window.addEventListener(THEME_CHANGE_EVENT, handleCustom);
  window.addEventListener("storage", handleStorage);
  mediaQuery.addEventListener("change", handleMedia);

  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, handleCustom);
    window.removeEventListener("storage", handleStorage);
    mediaQuery.removeEventListener("change", handleMedia);
  };
}
