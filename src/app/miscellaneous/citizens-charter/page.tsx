"use client";

import { ContentPage } from "@/components/layout/content-page";
import { useT } from "@/lib/i18n/locale-context";

const rows = [
  { service: "charter.s1", scheme: "charter.days20", charter: "charter.days7" },
  { service: "charter.s2", scheme: "charter.days20", charter: "charter.days3" },
  { service: "charter.s3", scheme: "charter.days20", charter: "charter.days10" },
  { service: "charter.s4", scheme: "charter.days20", charter: "charter.days7" },
  { service: "charter.s5", scheme: "charter.days20", charter: "charter.days7" },
] as const;

export default function CharterPage() {
  const t = useT();

  return (
    <ContentPage
      crumbs={[{ label: t("nav.charter") }]}
      title={t("pg.charterTitle")}
      description={t("pg.charterDesc")}
    >
      <p>{t("pg.charterLead")}</p>
      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-navy-100 text-xs uppercase tracking-wider text-navy-600">
              <th className="py-2 pr-4">{t("pg.serviceCol")}</th>
              <th className="py-2 pr-4">{t("pg.schemeTime")}</th>
              <th className="py-2">{t("pg.charterTime")}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.service} className="border-b border-navy-50">
                <td className="py-2 pr-4">{t(row.service)}</td>
                <td className="py-2 pr-4">{t(row.scheme)}</td>
                <td className="py-2 font-semibold">{t(row.charter)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ContentPage>
  );
}
