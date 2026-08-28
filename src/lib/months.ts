/** Calendar order — never shuffled, never alphabetical. */
export const CALENDAR_MONTHS = [
  { value: 1, en: "January", hi: "जनवरी" },
  { value: 2, en: "February", hi: "फ़रवरी" },
  { value: 3, en: "March", hi: "मार्च" },
  { value: 4, en: "April", hi: "अप्रैल" },
  { value: 5, en: "May", hi: "मई" },
  { value: 6, en: "June", hi: "जून" },
  { value: 7, en: "July", hi: "जुलाई" },
  { value: 8, en: "August", hi: "अगस्त" },
  { value: 9, en: "September", hi: "सितंबर" },
  { value: 10, en: "October", hi: "अक्टूबर" },
  { value: 11, en: "November", hi: "नवंबर" },
  { value: 12, en: "December", hi: "दिसंबर" },
] as const;

export function sortAlpha<T>(items: T[], getLabel: (item: T) => string) {
  return [...items].sort((a, b) =>
    getLabel(a).localeCompare(getLabel(b), undefined, { sensitivity: "base" }),
  );
}
