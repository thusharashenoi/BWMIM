"use client";

import { ContentPage } from "@/components/layout/content-page";
import { officialHistory } from "@/lib/data/official";

export default function HistoryPage() {
  return (
    <ContentPage
      crumbs={[{ href: "/about", label: "About EPFO" }, { label: "History" }]}
      title="History of EPFO"
      description="From the 1951 Ordinance to the Universal Account Number."
    >
      <p>
        The Constitution of India enacted in 1950 a directive that the State shall make effective provisions for
        securing public assistance in cases of unemployment, old-age, sickness and disablement. The last months of 1951
        witnessed the promulgation of the Employees&apos; Provident Funds Ordinance.
      </p>
      <ol className="mt-6 space-y-4">
        {officialHistory.map(([year, text]) => (
          <li key={year} className="grid grid-cols-[110px_1fr] gap-4">
            <span className="font-display text-base font-semibold text-navy-800">{year}</span>
            <span>{text}</span>
          </li>
        ))}
      </ol>
    </ContentPage>
  );
}
