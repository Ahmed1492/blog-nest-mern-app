import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "blog-nest-theme";
const LIGHT_QUERY = "(prefers-color-scheme: light)";

const readSaved = () => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

// index.html sets data-theme before React loads; this hook reads it and keeps it in sync.
export const useTheme = () => {
  const [mode, setMode] = useState(() => (document.documentElement.dataset.theme === "light" ? "light" : "dark"));

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
  }, [mode]);

  // Follow the device setting until the visitor picks a mode.
  useEffect(() => {
    const media = window.matchMedia(LIGHT_QUERY);
    const followDevice = (e) => {
      if (!readSaved()) setMode(e.matches ? "light" : "dark");
    };
    media.addEventListener("change", followDevice);
    return () => media.removeEventListener("change", followDevice);
  }, []);

  const toggleMode = useCallback(() => {
    const next = mode === "dark" ? "light" : "dark";
    setMode(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be blocked; the choice then lasts until the page reloads.
    }
  }, [mode]);

  return { mode, toggleMode };
};
