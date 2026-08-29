export type MemberService = {
  id: string;
  title: string;
  titleKey: string;
  description: string;
  descriptionKey: string;
  href: string;
  category: "records" | "requests" | "support" | "account";
  keywords: string[];
  eligibility?: string;
  featured?: boolean;
  navLabelKey?: string;
};

/** Canonical registry for member navigation, service discovery and shortcuts. */
export const memberServices: MemberService[] = [
  {
    id: "overview",
    title: "Overview",
    titleKey: "svc.overviewTitle",
    description: "Account snapshot, pending tasks and recent activity.",
    descriptionKey: "svc.overviewBody",
    href: "/member",
    category: "account",
    keywords: ["dashboard", "home"],
    navLabelKey: "member.overview",
  },
  {
    id: "passbook",
    title: "Passbook",
    titleKey: "svc.passbookTitle",
    description: "Full month-wise ledger, all years, print and claim status.",
    descriptionKey: "svc.passbookBody",
    href: "/member/passbook",
    category: "records",
    keywords: ["balance", "contribution", "ledger"],
    featured: true,
    navLabelKey: "member.passbook",
  },
  {
    id: "passbook-lite",
    title: "Passbook Lite",
    titleKey: "svc.liteTitle",
    description: "Last six wage months and a running total for the selected member ID.",
    descriptionKey: "svc.liteBody",
    href: "/member/passbook/lite",
    category: "records",
    keywords: ["snapshot", "recent", "lite", "balance"],
    featured: true,
  },
  {
    id: "archive",
    title: "Archive & old data",
    titleKey: "svc.archiveTitle",
    description: "Closed member IDs, transferred service and pre-UAN ledgers.",
    descriptionKey: "svc.archiveBody",
    href: "/member/archive",
    category: "records",
    keywords: ["old data", "legacy", "closed", "archive"],
    featured: true,
  },
  {
    id: "online-services",
    title: "Online Services",
    titleKey: "svc.onlineTitle",
    description: "Explore member records and submit online requests.",
    descriptionKey: "svc.onlineBody",
    href: "/member/online-services",
    category: "requests",
    keywords: ["services", "requests"],
    navLabelKey: "member.onlineServices",
  },
  {
    id: "service-history",
    title: "Service history",
    titleKey: "svc.historyTitle",
    description: "See linked employment, pensionable service and transfer state.",
    descriptionKey: "svc.historyBody",
    href: "/member/service-history",
    category: "records",
    keywords: ["employment", "member id", "employer"],
    featured: true,
  },
  {
    id: "transfer",
    title: "Transfer PF account",
    titleKey: "svc.transferTitle",
    description: "Move previous service to your current member ID.",
    descriptionKey: "svc.transferBody",
    href: "/member/transfer",
    category: "requests",
    keywords: ["form 13", "account transfer", "previous employer"],
    eligibility: "A previous and current member ID must be linked to this UAN.",
    featured: true,
  },
  {
    id: "scheme-certificate",
    title: "Scheme certificate",
    titleKey: "svc.certTitle",
    description: "View EPS certificates or surrender one into current service.",
    descriptionKey: "svc.certBody",
    href: "/member/scheme-certificate",
    category: "requests",
    keywords: ["eps", "pension", "10c", "surrender"],
    eligibility: "Available when an EPS scheme certificate is active.",
    featured: true,
  },
  {
    id: "claims",
    title: "Claims",
    titleKey: "svc.claimsTitle",
    description: "File and track PF, pension, advance and death claims.",
    descriptionKey: "svc.claimsBody",
    href: "/member/claims",
    category: "requests",
    keywords: ["form 19", "form 31", "10c", "10d", "settlement"],
    featured: true,
    navLabelKey: "member.claims",
  },
  {
    id: "grievances",
    title: "Grievances",
    titleKey: "svc.grvTitle",
    description: "Register and track member-specific grievances.",
    descriptionKey: "svc.grvBody",
    href: "/member/grievance",
    category: "support",
    keywords: ["complaint", "epfigms", "help"],
    navLabelKey: "member.grievance",
  },
  {
    id: "nomination",
    title: "e-Nomination",
    titleKey: "svc.nomTitle",
    description: "Manage family details and EPF/EPS nominees.",
    descriptionKey: "svc.nomBody",
    href: "/member/nomination",
    category: "account",
    keywords: ["nominee", "family", "esign"],
    featured: true,
  },
  {
    id: "alerts",
    title: "Alerts",
    titleKey: "svc.alertsTitle",
    description: "Review notices and personalized workflow updates.",
    descriptionKey: "svc.alertsBody",
    href: "/member/alerts",
    category: "account",
    keywords: ["notifications", "status"],
    navLabelKey: "member.alerts",
  },
  {
    id: "profile",
    title: "Profile",
    titleKey: "svc.profileTitle",
    description: "UAN card, personal, contact, bank and KYC details.",
    descriptionKey: "svc.profileBody",
    href: "/member/profile",
    category: "account",
    keywords: ["kyc", "bank", "contact", "uan card"],
    navLabelKey: "member.profile",
  },
];

export const primaryMemberServiceIds = [
  "overview",
  "passbook",
  "online-services",
  "claims",
  "grievances",
  "profile",
] as const;

export const primaryMemberServices = primaryMemberServiceIds.map(
  (id) => memberServices.find((service) => service.id === id)!,
);
