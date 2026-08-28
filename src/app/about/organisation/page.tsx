"use client";

import { ContentPage } from "@/components/layout/content-page";
import { offices } from "@/lib/data/mock-member";
import { officialDirectory, officialHierarchy } from "@/lib/data/official";

export default function OrganisationPage() {
  return (
    <ContentPage
      crumbs={[{ href: "/about", label: "About EPFO" }, { label: "Organisation" }]}
      title="Organisation structure"
      description="The Board is assisted by EPFO, with zonal, regional and district offices across the country."
    >
      <p>
        Administratively, the organisation is divided into zones headed by an Additional Central Provident Fund
        Commissioner. Each zone has Regional Offices headed by Regional Provident Fund Commissioners (RPFC-I / RPFC-II),
        assisted by Assistant Provident Fund Commissioners. EPFO has about 20 zonal offices, 149 regional offices and
        113 district offices, besides PDNASS (training), the National Data Centre and the Vigilance Wing.
      </p>
      <h2>Hierarchy</h2>
      <ul>
        {officialHierarchy.map(([role, note]) => (
          <li key={role}>
            <strong>{role}</strong> — {note}
          </li>
        ))}
      </ul>
      <h2>Key establishments</h2>
      <ul>
        {officialDirectory.map((item) => (
          <li key={item.title}>
            <strong>{item.title}</strong> — {item.body}
          </li>
        ))}
      </ul>
      <h2>Field offices (A–Z)</h2>
      <ul className="grid gap-2 sm:grid-cols-2">
        {offices.map((office) => (
          <li key={office} className="rounded-xl bg-navy-50 px-3 py-2">
            {office}
          </li>
        ))}
      </ul>
    </ContentPage>
  );
}
