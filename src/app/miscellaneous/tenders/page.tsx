"use client";

import { ContentPage } from "@/components/layout/content-page";
import { whatsNew } from "@/lib/data/mock-member";

export default function TendersPage() {
  return (
    <ContentPage crumbs={[{ label: "Tenders" }]} title="Tenders, EOIs and empanelment">
      <p>
        Notices inviting applications for empanelment of Advocates and Chartered Accountant firms, Expressions of
        Interest and related corrigenda — as published under What&apos;s New on epfindia.gov.in.
      </p>
      <ul className="mt-6 space-y-3">
        {whatsNew
          .filter((item) => /empanel|eoi|advocate|chartered/i.test(item.title))
          .map((item) => (
            <li key={item.title} className="rounded-2xl border border-navy-100 px-4 py-3">
              <p className="text-xs text-navy-600">{item.date}</p>
              <p className="font-semibold">{item.title}</p>
            </li>
          ))}
      </ul>
    </ContentPage>
  );
}
