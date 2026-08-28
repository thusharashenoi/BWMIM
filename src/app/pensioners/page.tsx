"use client";

import { ContentPage } from "@/components/layout/content-page";
import { AlertBanner } from "@/components/ui/alert";
import { officialForPensioners, officialPensionerServices } from "@/lib/data/official";

export default function PensionersPortalPage() {
  return (
    <ContentPage crumbs={[{ label: "Pensioners' Portal" }]} title="Pensioners' Portal">
      <AlertBanner tone="success" title="Jeevan Pramaan through Facial Authentication Technology">
        Dear Pensioner, now submit Digital Life Certificate (Jeevan Pramaan Patra) from the comfort of sitting at home.
        Use jeevanpramaan.gov.in, UMANG, or your pension-disbursing bank.
      </AlertBanner>
      <p className="mt-6">{officialForPensioners}</p>
      <ul>
        {officialPensionerServices.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </ContentPage>
  );
}
