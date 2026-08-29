"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Locale } from "@/types";
import { localeMeta } from "@/lib/i18n/dictionaries";
import { en, type Dictionary } from "@/lib/i18n/en";

const STORAGE_KEY = "epfo.locale";
const CACHE_PREFIX = "epfo.i18n.";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
  ready: boolean;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function resolve(dict: Dictionary, path: string): string | undefined {
  const parts = path.split(".");
  let node: unknown = dict;
  for (const part of parts) {
    if (typeof node !== "object" || node === null || !(part in node)) return undefined;
    node = (node as Record<string, unknown>)[part];
  }
  return typeof node === "string" ? node : undefined;
}

function flattenStrings(value: unknown, bucket: string[]) {
  if (typeof value === "string") {
    bucket.push(value);
    return;
  }
  if (value && typeof value === "object") {
    for (const nested of Object.values(value)) flattenStrings(nested, bucket);
  }
}

function catalogStrings() {
  const all: string[] = [];
  flattenStrings(en, all);
  return [...new Set(all)];
}

function readCache(locale: Locale): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(CACHE_PREFIX + locale);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === "object" ? (parsed as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function writeCache(locale: Locale, map: Record<string, string>) {
  window.localStorage.setItem(CACHE_PREFIX + locale, JSON.stringify(map));
}

function applyLang(locale: Locale) {
  document.documentElement.lang = locale;
  document.documentElement.dir = "ltr";
}

function isLocale(value: string | null): value is Locale {
  return !!value && localeMeta.some((item) => item.id === value);
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [map, setMap] = useState<Record<string, string>>({});
  const [ready, setReady] = useState(true);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (isLocale(stored)) {
        setLocaleState(stored);
        applyLang(stored);
      }
    } catch {
      // Keep the in-memory default when storage is unavailable.
    }
  }, []);

  useEffect(() => {
    if (locale === "en") {
      setMap({});
      setReady(true);
      return;
    }

    const strings = catalogStrings();
    const cached = readCache(locale);
    const missing = strings.filter((text) => !cached[text]);
    setMap(cached);

    if (missing.length === 0) {
      setReady(true);
      return;
    }

    let cancelled = false;
    setReady(false);

    (async () => {
      const chunkSize = 25;
      const next = { ...cached };
      for (let i = 0; i < missing.length; i += chunkSize) {
        const chunk = missing.slice(i, i + chunkSize);
        const res = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ texts: chunk, target: locale }),
        });
        const data = (await res.json()) as { translations?: string[] };
        const translations = data.translations ?? chunk;
        chunk.forEach((source, index) => {
          next[source] = translations[index] || source;
        });
        if (!cancelled) {
          setMap({ ...next });
          writeCache(locale, next);
        }
      }
      if (!cancelled) setReady(true);
    })().catch(() => {
      if (!cancelled) setReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, [locale]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Locale switching should still work when storage is unavailable.
    }
    applyLang(next);
  };

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      t: en,
      ready,
    }),
    [locale, ready],
  );

  return (
    <LocaleContext.Provider value={value}>
      <TranslationMap.Provider value={map}>{children}</TranslationMap.Provider>
    </LocaleContext.Provider>
  );
}

const TranslationMap = createContext<Record<string, string>>({});

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}

export function useT() {
  const { locale } = useLocale();
  const map = useContext(TranslationMap);

  return (path: string, vars?: Record<string, string | number>) => {
    const source = resolve(en, path) ?? path;
    let text = locale === "en" ? source : map[source] ?? source;
    if (vars) {
      for (const [key, value] of Object.entries(vars)) {
        text = text.split(`{${key}}`).join(String(value));
      }
    }
    return text;
  };
}
