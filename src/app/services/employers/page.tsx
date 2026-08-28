"use client";

import Link from "next/link";
import { ContentPage } from "@/components/layout/content-page";
import { officialEmployerServices, officialForEmployers } from "@/lib/data/official";

export default function EmployersPage() {
  return (
    <ContentPage
      crumbs={[{ href: "/services", label: "Our Services" }, { label: "For Employers" }]}
      title="For Employers"
    >
      <p>{officialForEmployers}</p>
      <h2>Services</h2>
      <ul>
        {officialEmployerServices.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <Link href="/employer/login" className="btn-primary mt-2">
        Employer e-Sewa
      </Link>
    </ContentPage>
  );
}
