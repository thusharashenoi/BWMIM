export type NavChild = { href: string; labelKey: string; owner: "A" | "B" };

export type NavItem = {
  href?: string;
  labelKey: string;
  owner: "A" | "B";
  children?: NavChild[];
};

/**
 * Work split for the two-person team:
 * Person A — public website, content, downloads, miscellaneous, i18n copy
 * Person B — member portal, passbook, claims, profile, calculators
 */
export const publicNav: NavItem[] = [
  { href: "/", labelKey: "nav.home", owner: "A" },
  {
    labelKey: "nav.about",
    owner: "A",
    children: [
      { href: "/about", labelKey: "nav.aboutUs", owner: "A" },
      { href: "/about/history", labelKey: "nav.history", owner: "A" },
      { href: "/about/organisation", labelKey: "nav.organisation", owner: "A" },
      { href: "/about/cbt", labelKey: "nav.cbt", owner: "A" },
      { href: "/about/whos-who", labelKey: "nav.whosWho", owner: "A" },
    ],
  },
  {
    labelKey: "nav.services",
    owner: "A",
    children: [
      { href: "/services/employees", labelKey: "nav.forEmployees", owner: "A" },
      { href: "/services/employers", labelKey: "nav.forEmployers", owner: "A" },
      { href: "/services/pensioners", labelKey: "nav.forPensioners", owner: "A" },
      { href: "/services/international-workers", labelKey: "nav.forIw", owner: "A" },
    ],
  },
  {
    labelKey: "nav.online",
    owner: "B",
    children: [
      { href: "/login", labelKey: "nav.memberPortal", owner: "B" },
      { href: "/employer/login", labelKey: "nav.employerPortal", owner: "B" },
      { href: "/passbook", labelKey: "nav.passbook", owner: "B" },
      { href: "/pensioners", labelKey: "nav.pensionersPortal", owner: "B" },
      { href: "/calculators/pension", labelKey: "nav.pensionCalc", owner: "B" },
      { href: "/calculators/edli", labelKey: "nav.edliCalc", owner: "B" },
      { href: "/online-services/establishment-search", labelKey: "nav.estSearch", owner: "A" },
      { href: "/know-your-uan", labelKey: "nav.knowUan", owner: "B" },
    ],
  },
  { href: "/downloads", labelKey: "nav.downloads", owner: "A" },
  {
    labelKey: "nav.misc",
    owner: "A",
    children: [
      { href: "/miscellaneous/rti", labelKey: "nav.rti", owner: "A" },
      { href: "/miscellaneous/tenders", labelKey: "nav.tenders", owner: "A" },
      { href: "/miscellaneous/recruitments", labelKey: "nav.recruitments", owner: "A" },
      { href: "/miscellaneous/grievance", labelKey: "nav.grievance", owner: "A" },
      { href: "/miscellaneous/citizens-charter", labelKey: "nav.charter", owner: "A" },
      { href: "/faq", labelKey: "nav.faq", owner: "A" },
    ],
  },
  { href: "/contact", labelKey: "nav.contact", owner: "A" },
];

export const memberNav: NavChild[] = [
  { href: "/member", labelKey: "member.dashboard", owner: "B" },
  { href: "/member/passbook", labelKey: "member.passbook", owner: "B" },
  { href: "/member/grievance", labelKey: "member.grievance", owner: "B" },
  { href: "/member/claims", labelKey: "member.claims", owner: "B" },
  { href: "/member/profile", labelKey: "member.profile", owner: "B" },
  { href: "/member/nomination", labelKey: "member.nomination", owner: "B" },
  { href: "/member/alerts", labelKey: "member.alerts", owner: "B" },
  { href: "/member/archive", labelKey: "member.archive", owner: "B" },
];
