"use client";

import { useMemo, useState } from "react";
import { ContentPage } from "@/components/layout/content-page";
import { AlertBanner } from "@/components/ui/alert";
import { estimateEdliBenefit } from "@/lib/calculators";
import { formatInr } from "@/lib/utils";

export default function EdliCalculatorPage() {
  const [wages, setWages] = useState("15000");
  const result = useMemo(() => estimateEdliBenefit(Number(wages) || 0), [wages]);

  return (
    <ContentPage
      crumbs={[{ label: "EDLI calculator" }]}
      eyebrow="Person B · EDLI 1976"
      title="EDLI calculator"
      description="This route is the insurance calculator — not the pension calculator. Benefit is 30 × average wages of the last 12 months, plus 20% extra. Base is at least ₹2.5 lakh and at most ₹7 lakh."
    >
      <AlertBanner tone="warning" title="Payable to eligible family on death of the member while in service">
        Online payment of PF, pension and EDLI (upto ₹7 lakh on the assurance benefit) is available to eligible family
        members.
      </AlertBanner>
      <label className="mt-6 block max-w-md">
        <span className="label">Average monthly wages (last 12 months)</span>
        <input className="input" inputMode="decimal" value={wages} onChange={(e) => setWages(e.target.value)} />
      </label>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <Stat label="Base assurance (30×)" value={formatInr(result.base)} />
        <Stat label="20% extra" value={formatInr(result.extra)} />
        <Stat label="Estimated EDLI benefit" value={formatInr(result.total)} highlight />
      </div>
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
