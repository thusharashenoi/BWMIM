"use client";

import { ContentPage } from "@/components/layout/content-page";
import { officialCbtComposition } from "@/lib/data/official";

export default function CbtPage() {
  return (
    <ContentPage
      crumbs={[{ href: "/about", label: "About EPFO" }, { label: "Central Board of Trustees" }]}
      title="Central Board of Trustees, Employees' Provident Fund"
    >
      <p>
        The Act and the Schemes framed thereunder are administered by a tri-partite Board known as the Central Board of
        Trustees, Employees&apos; Provident Fund. The Board is a statutory body established by the Employees&apos; Provident
        Funds and Miscellaneous Provisions Act, 1952. It administers the EPF Scheme 1952, the EPS 1995 and the EDLI
        Scheme 1976. An Executive Committee is chosen from CBT members to assist the Board on administrative matters.
      </p>
      <h2>Composition</h2>
      <ul>
        {officialCbtComposition.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </ContentPage>
  );
}
