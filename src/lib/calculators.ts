/** EPS 1995 — educational estimate used by the pension calculator. */
export function estimateMonthlyPension(input: {
  averageWages: number;
  years: number;
  months: number;
}) {
  const pensionableSalary = Math.min(Math.max(input.averageWages, 0), 15000);
  const pensionableService = Math.min(input.years + input.months / 12, 35);
  const raw = pensionableService > 0 ? (pensionableSalary * pensionableService) / 70 : 0;
  const monthly = Math.max(raw >= 1 ? raw : 0, raw > 0 ? 1000 : 0);
  return {
    pensionableSalary,
    pensionableService,
    monthly: Math.round(monthly),
    annual: Math.round(monthly * 12),
  };
}

/** EDLI 1976 — 30× last-12-month average, plus 20% extra, min ₹2.5L, max ₹7L on the base. */
export function estimateEdliBenefit(averageWages: number) {
  const wages = Math.max(averageWages, 0);
  const uncapped = wages * 30;
  const base = Math.min(Math.max(uncapped, wages > 0 ? 250000 : 0), 700000);
  const extra = Math.round(base * 0.2);
  return {
    averageWages: wages,
    base,
    extra,
    total: base + extra,
  };
}
