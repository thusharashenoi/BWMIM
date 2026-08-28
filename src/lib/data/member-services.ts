export type MemberService = {
  id: string;
  title: string;
  description: string;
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
    description: "Account snapshot, pending tasks and recent activity.",
    href: "/member",
    category: "account",
    keywords: ["dashboard", "home"],
    navLabelKey: "member.overview",
  },
  {
    id: "passbook",
    title: "Passbook",
    description: "View contributions, interest and balances by member ID.",
    href: "/member/passbook",
    category: "records",
    keywords: ["balance", "contribution", "ledger"],
    featured: true,
    navLabelKey: "member.passbook",
  },
  {
    id: "online-services",
    title: "Online Services",
    description: "Explore member records and submit online requests.",
    href: "/member/online-services",
    category: "requests",
    keywords: ["services", "requests"],
    navLabelKey: "member.onlineServices",
  },
  {
    id: "service-history",
    title: "Service history",
    description: "See linked employment, pensionable service and transfer state.",
    href: "/member/service-history",
    category: "records",
    keywords: ["employment", "member id", "employer"],
    featured: true,
  },
  {
    id: "transfer",
    title: "Transfer PF account",
    description: "Move previous service to your current member ID.",
    href: "/member/transfer",
    category: "requests",
    keywords: ["form 13", "account transfer", "previous employer"],
    eligibility: "A previous and current member ID must be linked to this UAN.",
    featured: true,
  },
  {
    id: "scheme-certificate",
    title: "Scheme certificate",
    description: "View EPS certificates or surrender one into current service.",
    href: "/member/scheme-certificate",
    category: "requests",
    keywords: ["eps", "pension", "10c", "surrender"],
    eligibility: "Available when an EPS scheme certificate is active.",
    featured: true,
  },
  {
    id: "claims",
    title: "Claims",
    description: "File and track PF, pension, advance and death claims.",
    href: "/member/claims",
    category: "requests",
    keywords: ["form 19", "form 31", "10c", "10d", "settlement"],
    featured: true,
    navLabelKey: "member.claims",
  },
  {
    id: "grievances",
    title: "Grievances",
    description: "Register and track member-specific grievances.",
    href: "/member/grievance",
    category: "support",
    keywords: ["complaint", "epfigms", "help"],
    navLabelKey: "member.grievance",
  },
  {
    id: "nomination",
    title: "e-Nomination",
    description: "Manage family details and EPF/EPS nominees.",
    href: "/member/nomination",
    category: "account",
    keywords: ["nominee", "family", "esign"],
    featured: true,
  },
  {
    id: "alerts",
    title: "Alerts",
    description: "Review notices and personalized workflow updates.",
    href: "/member/alerts",
    category: "account",
    keywords: ["notifications", "status"],
    navLabelKey: "member.alerts",
  },
  {
    id: "profile",
    title: "Profile",
    description: "Review personal, contact, bank and KYC details.",
    href: "/member/profile",
    category: "account",
    keywords: ["kyc", "bank", "contact"],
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
