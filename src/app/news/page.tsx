"use client";

import { ContentPage } from "@/components/layout/content-page";
import { whatsNew } from "@/lib/data/mock-member";

export default function NewsPage() {
  return (
    <ContentPage
      crumbs={[{ label: "What's new" }]}
      title="What's New"
      description="Notices as published on the official EPFO homepage."
    >
      <ul className="space-y-3">
        {whatsNew.map((item) => (
          <li key={item.title} className="rounded-2xl border border-navy-100 px-4 py-3">
            <p className="text-xs text-navy-600">{item.date}</p>
            <p className="font-semibold">{item.title}</p>
          </li>
        ))}
      </ul>
    </ContentPage>
  );
}
