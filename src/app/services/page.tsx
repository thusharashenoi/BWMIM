"use client";

import Link from "next/link";
import { ContentPage } from "@/components/layout/content-page";

const items = [
  ["For Employees", "/services/employees"],
  ["For Employers", "/services/employers"],
  ["For Pensioners", "/services/pensioners"],
  ["For International Workers", "/services/international-workers"],
  ["FAQs", "/faq"],
  ["Downloads", "/downloads"],
];

export default function ServicesIndexPage() {
  return (
    <ContentPage crumbs={[{ label: "Our services" }]} title="Our services">
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map(([label, href]) => (
          <Link key={href} href={href} className="rounded-2xl border border-navy-100 px-4 py-3 font-semibold hover:bg-navy-50">
            {label}
          </Link>
        ))}
      </div>
    </ContentPage>
  );
}
