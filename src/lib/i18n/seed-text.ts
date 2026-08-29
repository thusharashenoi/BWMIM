import { seedEn } from "@/lib/i18n/seed/en";

const slugByEnglish = new Map(Object.entries(seedEn).map(([slug, text]) => [text, slug]));

type Translate = (path: string, vars?: Record<string, string | number>) => string;

/**
 * Translates text that came from a seeded mock record. Anything the user typed
 * themselves has no matching slug and is returned untouched.
 */
export function localizeSeed(t: Translate, text: string | null | undefined): string {
  if (!text) return "";
  const slug = slugByEnglish.get(text);
  return slug ? t(`seed.${slug}`) : text;
}
