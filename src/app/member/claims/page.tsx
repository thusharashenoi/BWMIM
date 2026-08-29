"use client";

import Link from "next/link";
import { MemberIdSelect } from "@/components/member/member-id-select";
import { StatusBadge } from "@/components/member/workflow-primitives";
import { AlertBanner } from "@/components/ui/alert";
import { PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";
import { formatInr } from "@/lib/utils";

const claimGroups = [
  {
    titleKey: "screens.claims.overview.groups.settlement.title",
    descriptionKey: "screens.claims.overview.groups.settlement.description",
    items: [
      { href: "/member/claims/form-19", titleKey: "screens.claims.overview.items.form19.title", form: "Form 19", eligibilityKey: "screens.claims.overview.items.form19.eligibility" },
      { href: "/member/claims/form-10c", titleKey: "screens.claims.overview.items.form10c.title", form: "Form 10C", eligibilityKey: "screens.claims.overview.items.form10c.eligibility" },
      { href: "/member/claims/form-31", titleKey: "screens.claims.overview.items.form31.title", form: "Form 31", eligibilityKey: "screens.claims.overview.items.form31.eligibility" },
    ],
  },
  {
    titleKey: "screens.claims.overview.groups.pension.title",
    descriptionKey: "screens.claims.overview.groups.pension.description",
    items: [
      { href: "/member/claims/form-10d", titleKey: "screens.claims.overview.items.form10d.title", form: "Form 10D", eligibilityKey: "screens.claims.overview.items.form10d.eligibility" },
    ],
  },
  {
    titleKey: "screens.claims.overview.groups.transfer.title",
    descriptionKey: "screens.claims.overview.groups.transfer.description",
    items: [
      { href: "/member/transfer", titleKey: "screens.claims.overview.items.form13.title", form: "Form 13", eligibilityKey: "screens.claims.overview.items.form13.eligibility" },
    ],
  },
  {
    titleKey: "screens.claims.overview.groups.death.title",
    descriptionKey: "screens.claims.overview.groups.death.description",
    items: [
      { href: "/member/claims/death-claim", titleKey: "screens.claims.overview.items.death.title", formKey: "screens.claims.overview.items.death.form", eligibilityKey: "screens.claims.overview.items.death.eligibility" },
    ],
  },
];

const purposeKeys: Record<string, string> = {
  "Cessation of employment": "screens.claims.purposes.cessation",
  Retirement: "screens.claims.purposes.retirement",
  "Permanent disablement": "screens.claims.purposes.disablement",
  "Withdrawal benefit": "screens.claims.purposes.withdrawalBenefit",
  "Scheme certificate": "screens.claims.purposes.schemeCertificate",
  "Superannuation pension": "screens.claims.purposes.superannuationPension",
  "Early pension": "screens.claims.purposes.earlyPension",
  "Disablement pension": "screens.claims.purposes.disablementPension",
  "Widow / widower pension": "screens.claims.purposes.widowPension",
  "Medical treatment": "screens.claims.purposes.medicalTreatment",
  Housing: "screens.claims.purposes.housing",
  Education: "screens.claims.purposes.education",
  Marriage: "screens.claims.purposes.marriage",
  "Natural calamity": "screens.claims.purposes.naturalCalamity",
  "PF balance (Form 20)": "screens.claims.purposes.pfBalance",
  "Monthly pension (Form 10D)": "screens.claims.purposes.monthlyPension",
  "EDLI insurance (Form 5-IF)": "screens.claims.purposes.edliInsurance",
  "All applicable benefits": "screens.claims.purposes.allBenefits",
};

export default function ClaimsPage() {
  const { session } = useAuth();
  const t = useT();
  if (!session) return null;
  const claimTitle = (claim: (typeof session.claims)[number]) => {
    const typeKey = `screens.claims.types.${claim.type}`;
    const translatedType = t(typeKey);
    if (translatedType === typeKey) return claim.title;
    if (!claim.purpose) return translatedType;
    const purposeKey = purposeKeys[claim.purpose];
    return purposeKey ? t("screens.claims.titleWithPurpose", { type: translatedType, purpose: t(purposeKey) }) : claim.title;
  };

  return (
    <div>
      <PageHeader
        title={t("member.pages.claimsTitle")}
        description={t("screens.claims.overview.description")}
        actions={
          <Link href="/member/claims/track" className="btn-ghost">
            {t("screens.claims.overview.trackAction")}
          </Link>
        }
      />
      <AlertBanner tone="info" title={t("screens.claims.overview.eligibilityChecklist")} className="mb-6">
        {t("screens.claims.overview.eligibilityChecklistBody")}
      </AlertBanner>
      <div className="mb-6 max-w-xl">
        <MemberIdSelect />
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {claimGroups.map((group) => (
          <section key={group.titleKey} className="rounded-3xl border border-navy-100 bg-white p-5 shadow-card">
            <h2 className="font-display text-xl font-semibold text-navy-950">{t(group.titleKey)}</h2>
            <p className="mt-1 text-sm text-navy-600">{t(group.descriptionKey)}</p>
            <div className="mt-4 grid gap-3">
              {group.items.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-2xl border border-navy-100 p-4 hover:bg-navy-50">
                  <span className="text-xs font-semibold uppercase tracking-wider text-saffron-700">{"formKey" in item ? t(item.formKey) : item.form}</span>
                  <h3 className="mt-1 font-semibold text-navy-950">{t(item.titleKey)}</h3>
                  <p className="mt-1 text-xs text-navy-600"><strong>{t("screens.claims.overview.eligibility")}</strong> {t(item.eligibilityKey)}</p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
      <Surface className="mt-8">
        <h2 className="font-semibold text-navy-950">{t("screens.claims.overview.recentClaims")}</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-wider text-navy-600">
                <th scope="col" className="py-2 pr-4">{t("screens.claims.overview.id")}</th>
                <th scope="col" className="py-2 pr-4">{t("screens.common.type")}</th>
                <th scope="col" className="py-2 pr-4">{t("common.amount")}</th>
                <th scope="col" className="py-2 pr-4">{t("common.status")}</th>
                <th scope="col" className="py-2">{t("screens.claims.overview.updated")}</th>
              </tr>
            </thead>
            <tbody>
              {session.claims.slice(0, 5).map((claim) => (
                <tr key={claim.id} className="border-t border-navy-50">
                  <td className="py-2 pr-4 font-medium"><Link className="underline decoration-navy-200 underline-offset-2" href={`/member/claims/track?claim=${claim.id}`}>{claim.id}</Link></td>
                  <td className="py-2 pr-4">{claimTitle(claim)}</td>
                  <td className="py-2 pr-4">{formatInr(claim.amount)}</td>
                  <td className="py-2 pr-4">
                    <StatusBadge status={claim.status} />
                  </td>
                  <td className="py-2">{claim.lastUpdated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Surface>
    </div>
  );
}
