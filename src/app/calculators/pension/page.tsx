"use client";

import { useMemo, useState } from "react";
import { ContentPage } from "@/components/layout/content-page";
import { AlertBanner } from "@/components/ui/alert";
import { CALENDAR_MONTHS } from "@/lib/months";
import { estimateMonthlyPension } from "@/lib/calculators";
import { formatInr } from "@/lib/utils";

export default function PensionCalculatorPage() {
  const [wages, setWages] = useState("15000");
  const [years, setYears] = useState("12");
  const [months, setMonths] = useState("0");

  const result = useMemo(
    () =>
      estimateMonthlyPension({
        averageWages: Number(wages) || 0,
        years: Number(years) || 0,
        months: Number(months) || 0,
      }),
    [wages, years, months],
  );

  return (
    <ContentPage
      crumbs={[{ label: "Pension calculator" }]}
      eyebrow="Person B · EPS 1995"
      title="Pension calculator"
      description="This route is the pension calculator — not EDLI. Formula: (pensionable salary × pensionable service) / 70, salary capped at ₹15,000, minimum pension ₹1,000."
    >
      <AlertBanner tone="info" title="Estimate only">
        Actual pension depends on date of joining, past service benefit and the wage ceiling in force. This tool is for
        planning, not a sanction order.
      </AlertBanner>
      <form className="mt-6 grid gap-4 md:grid-cols-3">
        <label>
          <span className="label">Average monthly wages (last 60 months)</span>
          <input className="input" inputMode="decimal" value={wages} onChange={(e) => setWages(e.target.value)} />
        </label>
        <label>
          <span className="label">Pensionable service — years</span>
          <input className="input" inputMode="numeric" value={years} onChange={(e) => setYears(e.target.value)} />
        </label>
        <label>
          <span className="label">Additional months (calendar order)</span>
          <select className="input" value={months} onChange={(e) => setMonths(e.target.value)}>
            <option value="0">0 months</option>
            {CALENDAR_MONTHS.map((m, index) => (
              <option key={m.value} value={index + 1}>
                {index + 1} — {m.en}
              </option>
            ))}
          </select>
        </label>
      </form>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <Stat label="Pensionable salary" value={formatInr(result.pensionableSalary)} />
        <Stat label="Pensionable service" value={`${result.pensionableService.toFixed(2)} years`} />
        <Stat label="Estimated monthly pension" value={formatInr(result.monthly)} highlight />
      </div>
      <p className="mt-4 text-sm text-navy-700">Annualised estimate: {formatInr(result.annual)}</p>
    </ContentPage>
  );
}

function Stat({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={`rounded-2xl border px-4 py-4 ${highlight ? "border-india-green bg-emerald-50" : "border-navy-100 bg-navy-50"}`}>
      <p className="text-xs uppercase tracking-wider text-navy-600">{label}</p>
      <p className="mt-1 font-display text-2xl font-semibold text-navy-950">{value}</p>
    </div>
  );
}
