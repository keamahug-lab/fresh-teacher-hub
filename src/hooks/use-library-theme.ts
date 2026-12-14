import { useEffect, useState } from "react";

const STORAGE_KEY = "ft-theme";

export type LibraryTheme = "light" | "dark";

// Mirrors the source site: the choice lives in localStorage and is applied to <html>.
export function useLibraryTheme() {
  const [theme, setTheme] = useState<LibraryTheme>("light");

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === "dark") setTheme("dark");
    } catch {
      // Storage is unavailable: stay on the light theme.
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const next: LibraryTheme = theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage is unavailable: the choice lasts for this visit only.
    }
    setTheme(next);
  };

  return { theme, toggleTheme };
}
