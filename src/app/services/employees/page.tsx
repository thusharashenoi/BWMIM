"use client";

import Link from "next/link";
import { ContentPage } from "@/components/layout/content-page";
import { useT } from "@/lib/i18n/locale-context";

const serviceKeys = ["empS.s1", "empS.s2", "empS.s3", "empS.s4", "empS.s5", "empS.s6", "empS.s7", "empS.s8"] as const;

export default function EmployeesPage() {
  const t = useT();
  const links = [
    [t("nav.memberPortal"), "/login"],
    [t("nav.passbook"), "/member/passbook"],
    [t("member.claims"), "/member/claims"],
    [t("member.nomination"), "/member/nomination"],
    [t("nav.knowUan"), "/know-your-uan"],
    [t("login.activate"), "/activate-uan"],
    [t("nav.pensionCalc"), "/calculators/pension"],
    ["EPFiGMS", "/miscellaneous/grievance"],
  ] as const;

  return (
    <ContentPage
      crumbs={[{ href: "/services", label: t("nav.services") }, { label: t("nav.forEmployees") }]}
      title={t("nav.forEmployees")}
    >
      <p>{t("official.forEmployees")}</p>
      <h2>{t("pg.servicesHeading")}</h2>
      <ul>
        {serviceKeys.map((key) => (
          <li key={key}>{t(key)}</li>
        ))}
      </ul>
      <h2>{t("pg.importantLinks")}</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {links.map(([label, href]) => (
          <Link key={href} href={href} className="rounded-2xl border border-navy-100 px-4 py-3 font-semibold hover:bg-navy-50">
            {label}
          </Link>
        ))}
      </div>
    </ContentPage>
  );
}
