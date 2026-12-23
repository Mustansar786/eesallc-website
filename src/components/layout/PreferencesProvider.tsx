"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { getMessages } from "@/i18n";
import type { Locale, Messages, Theme } from "@/i18n/types";

const THEME_KEY = "eesa-theme";
const LANG_KEY = "eesa-lang";

type Prefs = {
  theme: Theme;
  locale: Locale;
};

type PreferencesContextValue = Prefs & {
  messages: Messages;
  setTheme: (theme: Theme) => void;
  setLocale: (locale: Locale) => void;
  toggleTheme: () => void;
};

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

const listeners = new Set<() => void>();
const serverPrefs: Prefs = { theme: "light", locale: "en" };
let current: Prefs = serverPrefs;
let hydrated = false;

function readStoredPrefs(): Prefs {
  try {
    const theme = window.localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
    const locale = window.localStorage.getItem(LANG_KEY) === "ar" ? "ar" : "en";
    return { theme, locale };
  } catch {
    return serverPrefs;
  }
}

function applyPrefs(prefs: Prefs) {
  const root = document.documentElement;
  root.dataset.theme = prefs.theme;
  root.lang = prefs.locale;
  root.dir = prefs.locale === "ar" ? "rtl" : "ltr";
  root.style.colorScheme = prefs.theme;
}

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!hydrated) {
    current = readStoredPrefs();
    hydrated = true;
    applyPrefs(current);
  }
  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_KEY || event.key === LANG_KEY || event.key === null) {
      current = readStoredPrefs();
      applyPrefs(current);
      emit();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getClientSnapshot() {
  return current;
}

function getServerSnapshot() {
  return serverPrefs;
}

function persist(next: Prefs) {
  current = next;
  try {
    window.localStorage.setItem(THEME_KEY, next.theme);
    window.localStorage.setItem(LANG_KEY, next.locale);
  } catch {
    /* ignore quota / private mode */
  }
  applyPrefs(next);
  emit();
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const prefs = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  const setTheme = useCallback((theme: Theme) => {
    persist({ ...current, theme });
  }, []);

  const setLocale = useCallback((locale: Locale) => {
    persist({ ...current, locale });
  }, []);

  const toggleTheme = useCallback(() => {
    persist({ ...current, theme: current.theme === "dark" ? "light" : "dark" });
  }, []);

  const value = useMemo<PreferencesContextValue>(
    () => ({
      theme: prefs.theme,
      locale: prefs.locale,
      messages: getMessages(prefs.locale),
      setTheme,
      setLocale,
      toggleTheme,
    }),
    [prefs.theme, prefs.locale, setTheme, setLocale, toggleTheme],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  const value = useContext(PreferencesContext);
  if (!value) {
    throw new Error("usePreferences must be used within PreferencesProvider");
  }
  return value;
}
