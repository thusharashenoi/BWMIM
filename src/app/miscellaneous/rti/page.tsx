"use client";

import { ContentPage } from "@/components/layout/content-page";
import { officialRti } from "@/lib/data/official";

export default function RtiPage() {
  return (
    <ContentPage crumbs={[{ label: "RTI" }]} title="Right to Information">
      <p>{officialRti}</p>
      <h2>Resources</h2>
      <ul>
        <li>RTI Online</li>
        <li>A Brief</li>
        <li>Information Handbook</li>
        <li>Guide to Information Seekers</li>
        <li>Guidelines for Filing Complaints with EPFO Vigilance</li>
      </ul>
    </ContentPage>
  );
}
