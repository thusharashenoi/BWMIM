"use client";

import { ContentPage } from "@/components/layout/content-page";
import { officialDownloads } from "@/lib/data/official";

export default function DownloadsPage() {
  return (
    <ContentPage
      crumbs={[{ label: "Downloads" }]}
      title="Downloads"
      description="Claim forms, composite forms and employer manuals published by EPFO. Listed in alphabetical order."
    >
      <div className="grid gap-3">
        {officialDownloads
          .slice()
          .sort((a, b) => a.name.localeCompare(b.name))
          .map((item) => (
            <div key={item.name} className="flex items-center justify-between gap-4 rounded-2xl border border-navy-100 px-4 py-3">
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-navy-700">{item.desc}</p>
              </div>
              <span className="text-xs font-semibold text-navy-600">Official form</span>
            </div>
          ))}
      </div>
    </ContentPage>
  );
}
