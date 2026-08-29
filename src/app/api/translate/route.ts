import { NextResponse } from "next/server";
import type { Locale } from "@/types";

const cache = new Map<string, string>();

const ALLOWED: Locale[] = ["en", "hi", "bn", "ta", "te", "mr", "gu", "kn", "ml", "pa"];

function protect(text: string) {
  return text.replace(/\{(\w+)\}/g, "[[[$1]]]");
}

function restore(text: string) {
  return text.replace(/\[\[\[(\w+)\]\]\]/g, "{$1}");
}

async function translateOne(text: string, target: string): Promise<string> {
  const key = `${target}::${text}`;
  const hit = cache.get(key);
  if (hit) return hit;
  if (!text.trim() || /^[\d\s./:-]+$/.test(text)) {
    cache.set(key, text);
    return text;
  }

  const url = new URL("https://translate.googleapis.com/translate_a/single");
  url.searchParams.set("client", "gtx");
  url.searchParams.set("sl", "en");
  url.searchParams.set("tl", target);
  url.searchParams.set("dt", "t");
  url.searchParams.set("q", protect(text));

  const res = await fetch(url.toString(), { next: { revalidate: 86400 } });
  if (!res.ok) throw new Error("translate failed");
  const json = (await res.json()) as unknown;
  const chunks = Array.isArray(json) && Array.isArray(json[0]) ? json[0] : [];
  const translated = restore(
    chunks
      .map((row: unknown) => (Array.isArray(row) && typeof row[0] === "string" ? row[0] : ""))
      .join(""),
  );
  const out = translated || text;
  cache.set(key, out);
  return out;
}

export async function POST(request: Request) {
  const body = (await request.json()) as { texts?: unknown; target?: unknown };
  const texts = Array.isArray(body.texts) ? body.texts.filter((item): item is string => typeof item === "string") : [];
  const target = typeof body.target === "string" ? (body.target as Locale) : "en";

  if (!ALLOWED.includes(target) || texts.length === 0) {
    return NextResponse.json({ translations: texts });
  }
  if (target === "en") {
    return NextResponse.json({ translations: texts });
  }

  const translations = await Promise.all(
    texts.map(async (text) => {
      try {
        return await translateOne(text, target);
      } catch {
        return text;
      }
    }),
  );

  return NextResponse.json({ translations });
}
