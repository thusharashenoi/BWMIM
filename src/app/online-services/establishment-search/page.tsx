"use client";

import { useMemo, useState } from "react";
import { ContentPage } from "@/components/layout/content-page";
import { indianStates } from "@/lib/data/mock-member";

const establishments = [
  { name: "Nimbus Analytics Pvt. Ltd.", code: "MH/BAN/45123", state: "Maharashtra" },
  { name: "Northwind Consulting LLP", code: "DL/CPM/21988", state: "Delhi" },
  { name: "Aarohan Textiles", code: "TN/CHN/11820", state: "Tamil Nadu" },
  { name: "Blueridge Logistics", code: "KA/BNG/33011", state: "Karnataka" },
].sort((a, b) => a.name.localeCompare(b.name));

export default function EstablishmentSearchPage() {
  const [q, setQ] = useState("");
  const [state, setState] = useState("All");
  const rows = useMemo(
    () =>
      establishments.filter((row) => {
        const matchQ = `${row.name} ${row.code}`.toLowerCase().includes(q.toLowerCase());
        const matchS = state === "All" || row.state === state;
        return matchQ && matchS;
      }),
    [q, state],
  );

  return (
    <ContentPage
      crumbs={[{ label: "Establishment search" }]}
      title="Establishment search"
      description="States are listed alphabetically."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <input className="input" placeholder="Name or code" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="input" value={state} onChange={(e) => setState(e.target.value)}>
          <option>All</option>
          {indianStates.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <ul className="mt-6 space-y-2">
        {rows.map((row) => (
          <li key={row.code} className="rounded-2xl border border-navy-100 px-4 py-3">
            <p className="font-semibold">{row.name}</p>
            <p className="text-sm text-navy-700">
              {row.code} · {row.state}
            </p>
          </li>
        ))}
        {rows.length === 0 ? <li className="text-sm text-navy-700">No establishments match that filter.</li> : null}
      </ul>
    </ContentPage>
  );
}
