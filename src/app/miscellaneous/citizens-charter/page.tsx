"use client";

import { ContentPage } from "@/components/layout/content-page";
import { officialCharterRows } from "@/lib/data/official";

export default function CharterPage() {
  return (
    <ContentPage
      crumbs={[{ label: "Citizen's charter" }]}
      title="Citizens' / Clients' Charter"
      description="Employees' Provident Fund Organisation, Ministry of Labour & Employment. Issue date: November 2022."
    >
      <p>
        Settlement time as per the Citizens&apos; Charter is aspirational and is over and above the time-limits
        statutorily mandated by the Schemes framed under the EPF &amp; MP Act, 1952.
      </p>
      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-navy-100 text-xs uppercase tracking-wider text-navy-600">
              <th className="py-2 pr-4">Service</th>
              <th className="py-2 pr-4">Scheme time</th>
              <th className="py-2">Charter time</th>
            </tr>
          </thead>
          <tbody>
            {officialCharterRows.map((row) => (
              <tr key={row.service} className="border-b border-navy-50">
                <td className="py-2 pr-4">{row.service}</td>
                <td className="py-2 pr-4">{row.scheme}</td>
                <td className="py-2 font-semibold">{row.charter}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ContentPage>
  );
}
