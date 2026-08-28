"use client";

import { ContentPage } from "@/components/layout/content-page";
import { officialCpfc, officialHeadOffice } from "@/lib/data/official";

const people = [
  { role: "Chairman, Central Board of Trustees", name: "Hon'ble Union Minister for Labour & Employment" },
  { role: "Vice Chairman, CBT", name: "Hon'ble Minister of State for Labour & Employment" },
  { role: officialCpfc.role, name: officialCpfc.name },
].sort((a, b) => a.role.localeCompare(b.role));

export default function WhosWhoPage() {
  return (
    <ContentPage
      crumbs={[{ href: "/about", label: "About EPFO" }, { label: "Who's who" }]}
      title="Who's who"
    >
      <p>{officialCpfc.note}</p>
      <div className="mt-6 grid gap-3">
        {people.map((person) => (
          <div key={person.role} className="rounded-2xl border border-navy-100 px-4 py-3">
            <p className="text-xs uppercase tracking-wider text-navy-600">{person.role}</p>
            <p className="font-semibold">{person.name}</p>
          </div>
        ))}
      </div>
      <h2>Head Office</h2>
      <p>
        {officialHeadOffice.lines.join(", ")}
        <br />
        Telephone: {officialHeadOffice.phone} · FAX: {officialHeadOffice.fax}
        <br />
        E-mail: {officialHeadOffice.email}
      </p>
    </ContentPage>
  );
}
