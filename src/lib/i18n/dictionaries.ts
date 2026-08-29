import type { Locale } from "@/types";
import { en, type Dictionary } from "@/lib/i18n/en";
import { applyMap } from "@/lib/i18n/tree";
import hi from "@/lib/i18n/messages/hi.json";
import bn from "@/lib/i18n/messages/bn.json";
import ta from "@/lib/i18n/messages/ta.json";
import te from "@/lib/i18n/messages/te.json";
import mr from "@/lib/i18n/messages/mr.json";
import gu from "@/lib/i18n/messages/gu.json";
import kn from "@/lib/i18n/messages/kn.json";
import ml from "@/lib/i18n/messages/ml.json";
import pa from "@/lib/i18n/messages/pa.json";

export type { Dictionary };
export { en };

export const localeMeta: { id: Locale; label: string; native: string }[] = [
  { id: "en", label: "English", native: "English" },
  { id: "hi", label: "Hindi", native: "हिन्दी" },
  { id: "bn", label: "Bengali", native: "বাংলা" },
  { id: "ta", label: "Tamil", native: "தமிழ்" },
  { id: "te", label: "Telugu", native: "తెలుగు" },
  { id: "mr", label: "Marathi", native: "मराठी" },
  { id: "gu", label: "Gujarati", native: "ગુજરાતી" },
  { id: "kn", label: "Kannada", native: "ಕನ್ನಡ" },
  { id: "ml", label: "Malayalam", native: "മലയാളം" },
  { id: "pa", label: "Punjabi", native: "ਪੰਜਾਬੀ" },
];

export const dictionaries: Record<Locale, Dictionary> = {
  en,
  hi: applyMap(en, hi as Record<string, string>),
  bn: applyMap(en, bn as Record<string, string>),
  ta: applyMap(en, ta as Record<string, string>),
  te: applyMap(en, te as Record<string, string>),
  mr: applyMap(en, mr as Record<string, string>),
  gu: applyMap(en, gu as Record<string, string>),
  kn: applyMap(en, kn as Record<string, string>),
  ml: applyMap(en, ml as Record<string, string>),
  pa: applyMap(en, pa as Record<string, string>),
};

export function isLocale(value: string | null | undefined): value is Locale {
  return !!value && localeMeta.some((item) => item.id === value);
}

export function localeFromCookie(value: string | undefined): Locale {
  return isLocale(value) ? value : "en";
}
