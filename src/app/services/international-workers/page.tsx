"use client";

import { ContentPage } from "@/components/layout/content-page";
import { officialIwIntro, officialSsaCountries } from "@/lib/data/official";

export default function IwPage() {
  return (
    <ContentPage
      crumbs={[{ href: "/services", label: "Our Services" }, { label: "International Workers" }]}
      title="International Workers"
    >
      <p>{officialIwIntro}</p>
      <h2>Operating Social Security Agreements</h2>
      <p>
        For online generation of Certificate of Coverage (CoC), use the International Workers Portal. The worker
        applies on the IW portal; the employer verifies; the Regional Office issues the CoC.
      </p>
      <ul className="grid sm:grid-cols-2">
        {officialSsaCountries.map((country) => (
          <li key={country}>{country}</li>
        ))}
      </ul>
    </ContentPage>
  );
}
