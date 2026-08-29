/**
 * Localized copy for the member service registry in `@/lib/data/member-services`.
 * Keys mirror `MemberService.id`. `keywords` is a space-separated search haystack,
 * so each locale can add its own synonyms without changing the registry.
 */
export const servicesEn = {
  categories: {
    all: "All services",
    records: "Records",
    requests: "Requests",
    support: "Support",
    account: "Account",
  },
  overview: {
    title: "Overview",
    description: "Account snapshot, pending tasks and recent activity.",
    keywords: "dashboard home overview snapshot",
  },
  passbook: {
    title: "Passbook",
    description: "Full month-wise ledger, all years, print and claim status.",
    keywords: "balance contribution ledger passbook statement",
  },
  "passbook-lite": {
    title: "Passbook Lite",
    description: "Last six wage months and a running total for the selected member ID.",
    keywords: "snapshot recent lite balance summary",
  },
  archive: {
    title: "Archive & old data",
    description: "Closed member IDs, transferred service and pre-UAN ledgers.",
    keywords: "old data legacy closed archive previous",
  },
  "online-services": {
    title: "Online Services",
    description: "Explore member records and submit online requests.",
    keywords: "services requests online",
  },
  "service-history": {
    title: "Service history",
    description: "See linked employment, pensionable service and transfer state.",
    keywords: "employment member id employer service period",
  },
  transfer: {
    title: "Transfer PF account",
    description: "Move previous service to your current member ID.",
    keywords: "form 13 account transfer previous employer merge",
    eligibility: "A previous and current member ID must be linked to this UAN.",
  },
  "scheme-certificate": {
    title: "Scheme certificate",
    description: "View EPS certificates or surrender one into current service.",
    keywords: "eps pension 10c surrender certificate",
    eligibility: "Available when an EPS scheme certificate is active.",
  },
  claims: {
    title: "Claims",
    description: "File and track PF, pension, advance and death claims.",
    keywords: "form 19 form 31 10c 10d settlement withdrawal advance",
  },
  grievances: {
    title: "Grievances",
    description: "Register and track member-specific grievances.",
    keywords: "complaint epfigms help grievance",
  },
  nomination: {
    title: "e-Nomination",
    description: "Manage family details and EPF/EPS nominees.",
    keywords: "nominee family esign nomination",
  },
  alerts: {
    title: "Alerts",
    description: "Review notices and personalized workflow updates.",
    keywords: "notifications status alerts",
  },
  profile: {
    title: "Profile",
    description: "UAN card, personal, contact, bank and KYC details.",
    keywords: "kyc bank contact uan card profile",
  },
};

export type ServicesDictionary = typeof servicesEn;
