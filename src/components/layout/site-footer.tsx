import Link from "next/link";
import { officialHeadOffice, officialRelatedLinks } from "@/lib/data/official";
import { useT } from "@/lib/i18n/locale-context";

const columns = [
  {
    title: "Online Services",
    links: [
      { href: "/login", label: "Member e-Sewa" },
      { href: "/employer/login", label: "Employer e-Sewa" },
      { href: "/passbook", label: "Member Passbook" },
      { href: "/pensioners", label: "Pensioners' Portal" },
      { href: "/know-your-uan", label: "Know your UAN" },
    ],
  },
  {
    title: "Our Services",
    links: [
      { href: "/services/employees", label: "For Employees" },
      { href: "/services/employers", label: "For Employers" },
      { href: "/services/pensioners", label: "For Pensioners" },
      { href: "/services/international-workers", label: "International Workers" },
      { href: "/calculators/pension", label: "Pension Calculator" },
      { href: "/calculators/edli", label: "EDLI Calculator" },
    ],
  },
  {
    title: "Miscellaneous",
    links: [
      { href: "/about", label: "About EPFO" },
      { href: "/downloads", label: "Downloads" },
      { href: "/miscellaneous/rti", label: "RTI Act" },
      { href: "/member/grievance", label: "EPFiGMS" },
      { href: "/miscellaneous/citizens-charter", label: "Citizen's Charter" },
      { href: "/contact", label: "Directory / Contact" },
      { href: "/faq", label: "FAQs" },
    ],
  },
];

export function SiteFooter() {
  const t = useT();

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
            Helpline <span className="font-semibold text-white">{officialHeadOffice.helpline}</span>
            <br />
            {officialHeadOffice.helplineHours}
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
          <p>© Employees&apos; Provident Fund Organisation, Ministry of Labour &amp; Employment, Government of India.</p>
          <p>https://www.epfindia.gov.in is the only official website of EPFO.</p>
        </div>
      </div>
    </footer>
  );
}
