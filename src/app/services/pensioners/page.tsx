"use client";

import Link from "next/link";
import { ContentPage } from "@/components/layout/content-page";
import { officialForPensioners, officialPensionerServices } from "@/lib/data/official";

export default function PensionersServicesPage() {
  return (
    <ContentPage
      crumbs={[{ href: "/services", label: "Our Services" }, { label: "For Pensioners" }]}
      title="For Pensioners"
    >
      <p>{officialForPensioners}</p>
      <h2>Services</h2>
      <ul>
        {officialPensionerServices.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <Link href="/pensioners" className="btn-primary mt-2">
        Open Pensioners&apos; Portal
      </Link>
    </ContentPage>
  );
}
