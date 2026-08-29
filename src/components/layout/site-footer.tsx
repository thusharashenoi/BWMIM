"use client";

import Link from "next/link";
import { officialHeadOffice, officialRelatedLinks } from "@/lib/data/official";
import { useT } from "@/lib/i18n/locale-context";

export function SiteFooter() {
  const t = useT();
  const columns = [
    {
      title: t("footer.onlineServices"),
      links: [
        { href: "/login", label: t("nav.memberPortal") },
        { href: "/employer/login", label: t("nav.employerPortal") },
        { href: "/passbook", label: t("nav.passbook") },
        { href: "/pensioners", label: t("nav.pensionersPortal") },
        { href: "/know-your-uan", label: t("nav.knowUan") },
      ],
    },
    {
      title: t("footer.ourServices"),
      links: [
        { href: "/services/employees", label: t("nav.forEmployees") },
        { href: "/services/employers", label: t("nav.forEmployers") },
        { href: "/services/pensioners", label: t("nav.forPensioners") },
        { href: "/services/international-workers", label: t("nav.forIw") },
        { href: "/calculators/pension", label: t("nav.pensionCalc") },
        { href: "/calculators/edli", label: t("nav.edliCalc") },
      ],
    },
    {
      title: t("footer.miscellaneous"),
      links: [
        { href: "/about", label: t("nav.about") },
        { href: "/downloads", label: t("nav.downloads") },
        { href: "/miscellaneous/rti", label: t("footer.rtiAct") },
        { href: "/member/grievance", label: t("nav.grievance") },
        { href: "/miscellaneous/citizens-charter", label: t("nav.charter") },
        { href: "/contact", label: t("footer.directory") },
        { href: "/faq", label: t("nav.faq") },
      ],
    },
  ];

  return (
    <footer className="mt-16 border-t border-navy-200 bg-navy-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <p className="font-display text-xl font-semibold">EPFO</p>
          <p className="mt-3 text-sm leading-relaxed text-white/70">{t("brand.ministry")}</p>
          <p className="mt-4 text-sm leading-relaxed text-white/80">
            {officialHeadOffice.lines.slice(2).join(", ")}
          </p>
          <p className="mt-4 text-sm text-white/80">
            {t("footer.helpline")} <span className="font-semibold text-white">{officialHeadOffice.helpline}</span>
            <br />
            {t("footer.helplineHours")}
            <br />
            {officialHeadOffice.sms}
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">{col.title}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/80 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-x-4 gap-y-2 px-4 py-4 text-xs text-white/55 sm:px-6">
          {officialRelatedLinks.slice(0, 6).map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="hover:text-white">
              {link.label}
            </a>
          ))}
        </div>
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 pb-4 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {t("footer.copyright")}</p>
          <p>{t("footer.officialSite")}</p>
        </div>
      </div>
    </footer>
  );
}
