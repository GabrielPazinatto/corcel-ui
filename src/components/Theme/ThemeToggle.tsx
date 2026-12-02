import { useCallback, useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { IconButton, type IconButtonSize, type IconButtonVariant } from "../IconButton/IconButton";

export type CorcelTheme = "light" | "dark";

export interface UseThemeOptions {
  defaultTheme?: CorcelTheme;
  storageKey?: string;
  applyToDocument?: boolean;
}

export function useTheme({
  defaultTheme = "light",
  storageKey = "corcel-ui-theme",
  applyToDocument = true,
}: UseThemeOptions = {}) {
  const [theme, setThemeState] = useState<CorcelTheme>(() => {
    if (typeof window === "undefined") return defaultTheme;
    const saved = window.localStorage.getItem(storageKey);
    if (saved === "light" || saved === "dark") return saved;
    const domTheme = document.documentElement.dataset.theme;
    if (domTheme === "light" || domTheme === "dark") return domTheme;
    return defaultTheme;
  });

  useEffect(() => {
    if (!applyToDocument || typeof document === "undefined") return;
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("light", theme === "light");
    try {
      window.localStorage.setItem(storageKey, theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme, storageKey, applyToDocument]);

  const setTheme = useCallback((next: CorcelTheme) => {
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  return { theme, setTheme, toggleTheme };
}

export interface ThemeToggleProps {
  theme?: CorcelTheme;
  onToggle?: () => void;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  lightLabel?: string;
  darkLabel?: string;
  className?: string;
}

export function ThemeToggle({
  theme: controlledTheme,
  onToggle,
  variant = "subtle",
  size = "md",
  lightLabel = "Mudar para tema claro",
  darkLabel = "Mudar para tema escuro",
  className,
}: ThemeToggleProps) {
  const internal = useTheme({ applyToDocument: controlledTheme === undefined });
  const current = controlledTheme ?? internal.theme;
  const handleToggle = onToggle ?? internal.toggleTheme;

  return (
    <IconButton
      icon={current === "dark" ? <Sun size={16} /> : <Moon size={16} />}
      aria-label={current === "dark" ? lightLabel : darkLabel}
      variant={variant}
      size={size}
      onClick={handleToggle}
      className={className}
    />
  );
}
