"use client";

import Link from "next/link";
import { ContentPage } from "@/components/layout/content-page";
import { officialEmployeeServices, officialForEmployees } from "@/lib/data/official";

const links = [
  ["Member e-Sewa", "/login"],
  ["Member Passbook", "/member/passbook"],
  ["Online claims", "/member/claims"],
  ["e-Nomination", "/member/nomination"],
  ["Know your UAN", "/know-your-uan"],
  ["Activate UAN", "/activate-uan"],
  ["Pension calculator", "/calculators/pension"],
  ["EPFiGMS", "/miscellaneous/grievance"],
];

export default function EmployeesPage() {
  return (
    <ContentPage
      crumbs={[{ href: "/services", label: "Our Services" }, { label: "For Employees" }]}
      title="For Employees"
    >
      <p>{officialForEmployees}</p>
      <h2>Services</h2>
      <ul>
        {officialEmployeeServices.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <h2>Important links</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {links.map(([label, href]) => (
          <Link key={href} href={href} className="rounded-2xl border border-navy-100 px-4 py-3 font-semibold hover:bg-navy-50">
            {label}
          </Link>
        ))}
      </div>
    </ContentPage>
  );
}
