/**
 * Reports, per locale, how many dictionary leaves are missing or still identical
 * to the English source. Run with: npx tsx scripts/check-i18n.ts
 */
import { dictionaries, en, localeMeta } from "../src/lib/i18n/dictionaries";
import type { Locale } from "../src/types";

type Leaf = { path: string; value: string };

function leaves(node: unknown, prefix = ""): Leaf[] {
  if (typeof node === "string") return [{ path: prefix, value: node }];
  if (!node || typeof node !== "object") return [];
  return Object.entries(node as Record<string, unknown>).flatMap(([key, child]) =>
    leaves(child, prefix ? `${prefix}.${key}` : key),
  );
}

const englishLeaves = leaves(en);
const englishByPath = new Map(englishLeaves.map((leaf) => [leaf.path, leaf.value]));

/** Official abbreviations and proper nouns that may stay in Latin script. */
const LATIN_TERMS =
  /\b(UAN|EPFO|EPF|EPS|EDLI|KYC|PAN|EPFiGMS|IFSC|NEFT|ECR|OTP|RTI|DOB|SMS|QR|EOI|CBT|PF|Aadhaar|Jeevan Pramaan|WhatsApp|Northwind Consulting|Nimbus Analytics|Demo@1234)\b/gi;

/** Keys whose value is deliberately the same in every locale. */
const exemptPaths = new Set(["brand.orgHi"]);

/**
 * A value is exempt when nothing translatable remains after stripping
 * placeholders, numbers, punctuation and Latin-script official terms.
 */
const exempt = (value: string) => {
  const residue = value
    .replace(/\{[^}]*\}/g, " ")
    .replace(LATIN_TERMS, " ")
    .replace(/[\s\d.,:;%!?—–·|/()+'"…@-]/g, "");
  return residue.length === 0;
};

const verbose = process.argv.includes("--verbose");
const only = process.argv.find((arg) => arg.startsWith("--locale="))?.split("=")[1];

let failed = false;

for (const { id, label } of localeMeta) {
  if (only && id !== only) continue;
  if (id === "en") continue;
  const localeLeaves = leaves(dictionaries[id as Locale]);
  const localeByPath = new Map(localeLeaves.map((leaf) => [leaf.path, leaf.value]));

  const missing = englishLeaves.filter((leaf) => !localeByPath.has(leaf.path));

  /** A dropped or renamed {token} renders as literal braces, so treat it as an error. */
  const badPlaceholders = englishLeaves.flatMap((leaf) => {
    const value = localeByPath.get(leaf.path);
    if (value === undefined) return [];
    const expected = [...leaf.value.matchAll(/\{[^}]*\}/g)].map((match) => match[0]).sort();
    const actual = [...value.matchAll(/\{[^}]*\}/g)].map((match) => match[0]).sort();
    if (expected.join("|") === actual.join("|")) return [];
    return [{ path: leaf.path, expected, actual }];
  });
  const untranslated = englishLeaves.filter((leaf) => {
    if (exemptPaths.has(leaf.path)) return false;
    const value = localeByPath.get(leaf.path);
    return value !== undefined && value === englishByPath.get(leaf.path) && !exempt(value);
  });

  const pct = (((englishLeaves.length - untranslated.length - missing.length) / englishLeaves.length) * 100).toFixed(1);
  const clean = missing.length === 0 && untranslated.length === 0 && badPlaceholders.length === 0;
  console.log(
    `${(clean ? "ok" : "GAPS").padEnd(5)} ${id}  ${label.padEnd(10)} ${pct}% translated  (${englishLeaves.length} keys, ${missing.length} missing, ${untranslated.length} identical to English, ${badPlaceholders.length} placeholder mismatches)`,
  );

  for (const bad of badPlaceholders) {
    failed = true;
    console.log(`        placeholders: ${bad.path} expected ${bad.expected.join(" ") || "none"}, got ${bad.actual.join(" ") || "none"}`);
  }

  if (missing.length || untranslated.length) {
    failed = true;
    for (const leaf of missing) console.log(`        missing: ${leaf.path}`);

    const byNamespace = new Map<string, Leaf[]>();
    for (const leaf of untranslated) {
      const namespace = leaf.path.split(".").slice(0, 2).join(".");
      byNamespace.set(namespace, [...(byNamespace.get(namespace) ?? []), leaf]);
    }
    for (const [namespace, group] of [...byNamespace].sort((a, b) => b[1].length - a[1].length)) {
      console.log(`        ${String(group.length).padStart(4)} still English under ${namespace}`);
      if (verbose) for (const leaf of group) console.log(`             ${leaf.path} = ${JSON.stringify(leaf.value)}`);
    }
  }
}

console.log(`\n${englishLeaves.length} English keys checked across ${localeMeta.length - 1} locales.`);
process.exit(failed ? 1 : 0);
