import type { Dictionary } from "@/lib/i18n/en";

export function flattenStrings(value: unknown, prefix = "", out: Record<string, string> = {}) {
  if (typeof value === "string") {
    out[prefix] = value;
    return out;
  }
  if (value && typeof value === "object") {
    for (const [key, nested] of Object.entries(value)) {
      flattenStrings(nested, prefix ? `${prefix}.${key}` : key, out);
    }
  }
  return out;
}

export function applyMap(base: Dictionary, map: Record<string, string>): Dictionary {
  const walk = (node: unknown, path: string): unknown => {
    if (typeof node === "string") return map[path] ?? node;
    if (node && typeof node === "object") {
      const next: Record<string, unknown> = {};
      for (const [key, nested] of Object.entries(node)) {
        next[key] = walk(nested, path ? `${path}.${key}` : key);
      }
      return next;
    }
    return node;
  };
  return walk(base, "") as Dictionary;
}

export function resolvePath(dict: unknown, path: string): string | undefined {
  const parts = path.split(".");
  let node: unknown = dict;
  for (const part of parts) {
    if (typeof node !== "object" || node === null || !(part in node)) return undefined;
    node = (node as Record<string, unknown>)[part];
  }
  return typeof node === "string" ? node : undefined;
}

const INDIC_DIGITS = [
  "०१२३४५६७८९",
  "০১২৩৪৫৬৭৮৯",
  "௦௧௨௩௪௫௬௭௮௯",
  "౦౧౨౩౪౫౬౭౮౯",
  "૦૧૨૩૪૫૬૭૮૯",
  "೦೧೨೩೪೫೬೭೮೯",
  "൦൧൨൩൪൫൬൭൮൯",
  "੦੧੨੩੪੫੬੭੮੯",
];

const DIGIT_TO_LATIN: Record<string, string> = {};
for (const set of INDIC_DIGITS) {
  [...set].forEach((ch, index) => {
    DIGIT_TO_LATIN[ch] = String(index);
  });
}

export function keepLatinDigits(text: string) {
  return [...text].map((ch) => DIGIT_TO_LATIN[ch] ?? ch).join("");
}
