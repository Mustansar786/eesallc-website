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
import { localeFromPath } from "@/lib/locale-path";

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
let current: Prefs = { theme: "light", locale: "en" };
let hydrated = false;

function readStoredTheme(): Theme {
  try {
    return window.localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function readClientPrefs(): Prefs {
  return {
    theme: readStoredTheme(),
    locale: localeFromPath(window.location.pathname),
  };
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

function syncFromBrowser() {
  const next = readClientPrefs();
  if (next.theme !== current.theme || next.locale !== current.locale) {
    current = next;
    applyPrefs(current);
    emit();
  } else {
    applyPrefs(current);
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!hydrated) {
    current = readClientPrefs();
    hydrated = true;
    applyPrefs(current);
  } else {
    syncFromBrowser();
  }
  const onNav = () => syncFromBrowser();
  window.addEventListener("popstate", onNav);
  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_KEY || event.key === LANG_KEY || event.key === null) {
      current = { ...current, theme: readStoredTheme() };
      applyPrefs(current);
      emit();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("popstate", onNav);
  };
}

function getClientSnapshot() {
  const locale = localeFromPath(window.location.pathname);
  if (current.locale !== locale) {
    current = { ...current, locale };
  }
  return current;
}

function getEnglishServerSnapshot() {
  return { theme: "light" as const, locale: "en" as const };
}

function getArabicServerSnapshot() {
  return { theme: "light" as const, locale: "ar" as const };
}

function persistTheme(theme: Theme) {
  current = { ...current, theme };
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* ignore quota / private mode */
  }
  applyPrefs(current);
  emit();
}

export function PreferencesProvider({
  children,
  locale = "en",
}: {
  children: ReactNode;
  locale?: Locale;
}) {
  const prefs = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    locale === "ar" ? getArabicServerSnapshot : getEnglishServerSnapshot,
  );

  const setTheme = useCallback((theme: Theme) => {
    persistTheme(theme);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    try {
      window.localStorage.setItem(LANG_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const toggleTheme = useCallback(() => {
    persistTheme(current.theme === "dark" ? "light" : "dark");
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
