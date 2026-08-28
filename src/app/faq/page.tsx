"use client";

import { ContentPage } from "@/components/layout/content-page";
import { officialFaqs } from "@/lib/data/official";

export default function FaqPage() {
  return (
    <ContentPage
      crumbs={[{ label: "FAQs" }]}
      title="Frequently asked questions"
      description="From the official EPFO FAQ — UAN, claims, passbook and grievances."
    >
      {officialFaqs.map((item) => (
        <div key={item.q}>
          <h2>{item.q}</h2>
          <p>{item.a}</p>
        </div>
      ))}
    </ContentPage>
  );
}
