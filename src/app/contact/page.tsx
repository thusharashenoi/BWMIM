"use client";

import { ContentPage } from "@/components/layout/content-page";
import { offices } from "@/lib/data/mock-member";
import { officialCpfc, officialDirectory, officialHeadOffice } from "@/lib/data/official";

export default function ContactPage() {
  return (
    <ContentPage crumbs={[{ label: "Contact us" }]} title="Directory / Contact us">
      <h2>{officialHeadOffice.name}</h2>
      <p>
        {officialHeadOffice.lines.map((line) => (
          <span key={line}>
            {line}
            <br />
          </span>
        ))}
        Telephone: {officialHeadOffice.phone}
        <br />
        FAX: {officialHeadOffice.fax}
        <br />
        E-mail: {officialHeadOffice.email}
      </p>
      <p>
        <strong>CPFC:</strong> {officialCpfc.name}
        <br />
        National helpline {officialHeadOffice.helpline} ({officialHeadOffice.helplineHours})
        <br />
        {officialHeadOffice.sms}
        <br />
        {officialHeadOffice.missedCall}
      </p>
      <h2>Other establishments</h2>
      <ul>
        {officialDirectory.map((item) => (
          <li key={item.title}>
            <strong>{item.title}</strong> — {item.body}
          </li>
        ))}
      </ul>
      <h2>Locate an EPF office (A–Z)</h2>
      <ul className="grid sm:grid-cols-2 md:grid-cols-3">
        {offices.map((office) => (
          <li key={office}>{office}</li>
        ))}
      </ul>
    </ContentPage>
  );
}
