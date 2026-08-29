"use client";

import Link from "next/link";
import { UanCard } from "@/components/member/uan-card";
import { StatusBadge } from "@/components/member/workflow-primitives";
import { PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";
import type { KycStatus } from "@/types";

const manageCards = [
  { href: "/member/profile/personal", titleKey: "screens.profile.sections.personal.title", bodyKey: "screens.profile.sections.personal.body", key: "personal" },
  { href: "/member/profile/contact", titleKey: "screens.profile.sections.contact.title", bodyKey: "screens.profile.sections.contact.body", key: "contact" },
  { href: "/member/profile/kyc", titleKey: "screens.profile.sections.kyc.title", bodyKey: "screens.profile.sections.kyc.body", key: "kyc" },
  { href: "/member/profile/bank", titleKey: "screens.profile.sections.bank.title", bodyKey: "screens.profile.sections.bank.body", key: "bank" },
  { href: "/member/profile/member-id", titleKey: "screens.profile.sections.memberId.title", bodyKey: "screens.profile.sections.memberId.body", key: "member-id" },
];

export default function ProfileHubPage() {
  const { session } = useAuth();
  const t = useT();
  if (!session) return null;

  const kycItems = Object.values(session.kyc);
  const kycOk = kycItems.every((status) => status === "verified");
  const completeness = [
    { label: t("screens.profile.sections.personal.title"), done: Boolean(session.profile.name && session.profile.dateOfBirth) },
    { label: t("screens.profile.sections.contact.title"), done: Boolean(session.profile.mobile && session.profile.email) },
    { label: t("screens.profile.hub.kycSeeding"), done: kycOk },
    { label: t("screens.profile.sections.bank.title"), done: Boolean(session.profile.accountNumber && session.profile.ifsc) },
    { label: t("screens.profile.sections.nomination"), done: session.nomination?.status === "e-signed" },
  ];
  const completeCount = completeness.filter((item) => item.done).length;

  return (
    <div>
      <PageHeader
        title={t("member.pages.profileTitle")}
        description={t("member.pages.profileDescription")}
      />

      <section aria-labelledby="uan-card-heading" className="mb-8">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="uan-card-heading" className="font-display text-2xl font-semibold text-navy-950">{t("member.uanCard")}</h2>
            <p className="mt-1 text-sm text-navy-700">{t("screens.profile.hub.uanCardBody")}</p>
          </div>
          <Link href="/member/profile/uan-card" className="btn-primary">{t("screens.profile.hub.openUanCard")}</Link>
        </div>
        <UanCard />
      </section>

      <Surface className="mb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.profile.hub.completeness")}</h2>
          <p className="text-sm font-semibold text-navy-800">{t("screens.profile.hub.ready", { complete: completeCount, total: completeness.length })}</p>
        </div>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {completeness.map((item) => (
            <li key={item.label} className="rounded-xl bg-navy-50 px-3 py-2 text-sm">
              <StatusBadge status={item.done ? "completed" : "action-required"} />
              <span className="mt-2 block font-medium">{item.label}</span>
            </li>
          ))}
        </ul>
      </Surface>

      <section aria-labelledby="manage-heading">
        <h2 id="manage-heading" className="font-display text-2xl font-semibold text-navy-950">{t("member.manageProfile")}</h2>
        <p className="mt-1 mb-4 text-sm text-navy-700">{t("screens.profile.hub.updateHint")}</p>
        <div className="grid gap-4 md:grid-cols-2">
          {manageCards.map((card) => (
            <Link key={card.href} href={card.href} className="rounded-3xl border border-navy-100 bg-white p-5 shadow-card hover:shadow-lift">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold text-navy-950">{t(card.titleKey)}</h3>
                {card.key === "kyc" ? <KycChip status={kycOk ? "verified" : "pending"} /> : null}
              </div>
              <p className="mt-2 text-sm text-navy-700">{t(card.bodyKey)}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function KycChip({ status }: { status: KycStatus }) {
  const t = useT();
  return <span className="rounded-full bg-navy-50 px-2.5 py-1 text-xs font-semibold capitalize">{t(`screens.kyc.${status}`)}</span>;
}
