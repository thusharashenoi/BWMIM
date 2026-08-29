"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { Locale } from "@/types";
import { dictionaries, isLocale, localeMeta } from "@/lib/i18n/dictionaries";
import { en, type Dictionary } from "@/lib/i18n/en";
import { keepLatinDigits, resolvePath } from "@/lib/i18n/tree";

const STORAGE_KEY = "epfo.locale";
const COOKIE = "epfo.locale";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
  ready: boolean;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function persistLocale(next: Locale) {
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Locale switching should still work when storage is unavailable.
  }
  document.cookie = `${COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
  document.documentElement.lang = next;
  document.documentElement.dir = "ltr";
}

function readStoredLocale(): Locale | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    // Ignore storage errors.
  }
  return null;
}

export function LocaleProvider({
  children,
  initialLocale = "en",
}: {
  children: React.ReactNode;
  initialLocale?: Locale;
}) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window === "undefined") return initialLocale;
    return readStoredLocale() ?? initialLocale;
  });

  const setLocale = useCallback((next: Locale) => {
    if (!localeMeta.some((item) => item.id === next)) return;
    setLocaleState(next);
    persistLocale(next);
  }, []);

  const dictionary = dictionaries[locale] ?? en;

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      t: dictionary,
      ready: true,
    }),
    [locale, setLocale, dictionary],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}

export function useT() {
  const { locale } = useLocale();
  const dictionary = dictionaries[locale] ?? en;

  return useCallback(
    (path: string, vars?: Record<string, string | number>) => {
      let text = resolvePath(dictionary, path) ?? resolvePath(en, path) ?? path;
      if (vars) {
        for (const [key, value] of Object.entries(vars)) {
          text = text.split(`{${key}}`).join(String(value));
        }
      }
      return keepLatinDigits(text);
    },
    [dictionary],
  );
}
