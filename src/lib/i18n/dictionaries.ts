import type { Locale } from "@/types";
import { en, type Dictionary } from "@/lib/i18n/en";

export type { Dictionary };
export { en };

export const dictionaries: Record<"en", Dictionary> = { en };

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
