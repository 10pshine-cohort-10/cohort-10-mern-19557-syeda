import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Appearance = "light" | "dark" | "system";
type ResolvedTheme = "light" | "dark";

interface ThemeContextValue {
  appearance: Appearance;
  theme: ResolvedTheme;
  setAppearance: (appearance: Appearance) => void;
}

const STORAGE_KEY = "notely-settings";
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function getStoredAppearance(): Appearance {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return "dark";

    const parsed = JSON.parse(stored) as { appearance?: Appearance };
    return parsed.appearance === "light" ||
      parsed.appearance === "dark" ||
      parsed.appearance === "system"
      ? parsed.appearance
      : "dark";
  } catch {
    return "dark";
  }
}

function getSystemTheme(): ResolvedTheme {
  return window.matchMedia?.("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [appearance, setAppearanceState] =
    useState<Appearance>(getStoredAppearance);
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(getSystemTheme);

  const theme: ResolvedTheme =
    appearance === "system" ? systemTheme : appearance;

  const setAppearance = useCallback((nextAppearance: Appearance) => {
    setAppearanceState(nextAppearance);

    try {
      const current = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "{}",
      ) as Record<string, unknown>;

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...current, appearance: nextAppearance }),
      );
    } catch {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ appearance: nextAppearance }),
      );
    }
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const updateSystemTheme = () =>
      setSystemTheme(media.matches ? "light" : "dark");

    updateSystemTheme();
    media.addEventListener?.("change", updateSystemTheme);

    return () => media.removeEventListener?.("change", updateSystemTheme);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  const value = useMemo(
    () => ({ appearance, theme, setAppearance }),
    [appearance, theme, setAppearance],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider.");
  }

  return context;
}
