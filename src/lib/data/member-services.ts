export type MemberServiceId =
  | "overview"
  | "passbook"
  | "passbook-lite"
  | "archive"
  | "online-services"
  | "service-history"
  | "transfer"
  | "scheme-certificate"
  | "claims"
  | "grievances"
  | "nomination"
  | "alerts"
  | "profile";

export type MemberServiceCategory = "records" | "requests" | "support" | "account";

export type MemberService = {
  id: MemberServiceId;
  href: string;
  category: MemberServiceCategory;
  /** True when `services.<id>.eligibility` exists and should be shown on the card. */
  hasEligibility?: boolean;
  featured?: boolean;
  navLabelKey?: string;
};

/** Canonical registry for member navigation, service discovery and shortcuts.
 *  Human-readable copy lives in `@/lib/i18n/services/*` keyed by `id`. */
export const memberServices: MemberService[] = [
  {
    id: "overview",
    href: "/member",
    category: "account",
    navLabelKey: "member.overview",
  },
  {
    id: "passbook",
    href: "/member/passbook",
    category: "records",
    featured: true,
    navLabelKey: "member.passbook",
  },
  {
    id: "passbook-lite",
    href: "/member/passbook/lite",
    category: "records",
    featured: true,
  },
  {
    id: "archive",
    href: "/member/archive",
    category: "records",
    featured: true,
  },
  {
    id: "online-services",
    href: "/member/online-services",
    category: "requests",
    navLabelKey: "member.onlineServices",
  },
  {
    id: "service-history",
    href: "/member/service-history",
    category: "records",
    featured: true,
  },
  {
    id: "transfer",
    href: "/member/transfer",
    category: "requests",
    hasEligibility: true,
    featured: true,
  },
  {
    id: "scheme-certificate",
    href: "/member/scheme-certificate",
    category: "requests",
    hasEligibility: true,
    featured: true,
  },
  {
    id: "claims",
    href: "/member/claims",
    category: "requests",
    featured: true,
    navLabelKey: "member.claims",
  },
  {
    id: "grievances",
    href: "/member/grievance",
    category: "support",
    navLabelKey: "member.grievance",
  },
  {
    id: "nomination",
    href: "/member/nomination",
    category: "account",
    featured: true,
  },
  {
    id: "alerts",
    href: "/member/alerts",
    category: "account",
    navLabelKey: "member.alerts",
  },
  {
    id: "profile",
    href: "/member/profile",
    category: "account",
    navLabelKey: "member.profile",
  },
];

export const serviceTitleKey = (id: MemberServiceId) => `services.${id}.title`;
export const serviceDescriptionKey = (id: MemberServiceId) => `services.${id}.description`;
export const serviceEligibilityKey = (id: MemberServiceId) => `services.${id}.eligibility`;
export const serviceKeywordsKey = (id: MemberServiceId) => `services.${id}.keywords`;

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
