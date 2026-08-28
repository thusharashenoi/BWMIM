"use client";

import Link from "next/link";
import { ContentPage } from "@/components/layout/content-page";
import { officialOnlineServices } from "@/lib/data/official";

export default function OnlineServicesPage() {
  return (
    <ContentPage
      crumbs={[{ label: "Online services" }]}
      title="Online Services"
      description="The same services listed on the official EPFO homepage."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {officialOnlineServices.map((item) => (
          <Link key={item.label} href={item.href} className="rounded-2xl border border-navy-100 px-4 py-3 font-semibold hover:bg-navy-50">
            {item.label}
          </Link>
        ))}
      </div>
    </ContentPage>
  );
}
