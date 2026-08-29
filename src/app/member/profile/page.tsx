"use client";

import Link from "next/link";
import { UanCard } from "@/components/member/uan-card";
import { StatusBadge } from "@/components/member/workflow-primitives";
import { PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";
import type { KycStatus } from "@/types";

export default function ProfileHubPage() {
  const { session } = useAuth();
  const t = useT();
  if (!session) return null;

  const manageCards = [
    { href: "/member/profile/personal", title: t("prof.personal"), body: t("prof.personalBody"), key: "personal" },
    { href: "/member/profile/contact", title: t("prof.contact"), body: t("prof.contactBody"), key: "contact" },
    { href: "/member/profile/kyc", title: t("prof.kyc"), body: t("prof.kycBody"), key: "kyc" },
    { href: "/member/profile/bank", title: t("prof.bank"), body: t("prof.bankBody"), key: "bank" },
    { href: "/member/profile/member-id", title: t("prof.memberIds"), body: t("prof.memberIdsBody"), key: "member-id" },
  ];

  const kycItems = Object.values(session.kyc);
  const kycOk = kycItems.every((status) => status === "verified");
  const completeness = [
    { label: t("prof.personal"), done: Boolean(session.profile.name && session.profile.dateOfBirth) },
    { label: t("prof.contact"), done: Boolean(session.profile.mobile && session.profile.email) },
    { label: t("prof.kycSeed"), done: kycOk },
    { label: t("prof.bank"), done: Boolean(session.profile.accountNumber && session.profile.ifsc) },
    { label: t("prof.nom"), done: session.nomination?.status === "e-signed" },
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
            <p className="mt-1 text-sm text-navy-700">{t("prof.uanHint")}</p>
          </div>
          <Link href="/member/profile/uan-card" className="btn-primary">{t("prof.openCard")}</Link>
        </div>
        <UanCard />
      </section>

      <Surface className="mb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-semibold text-navy-950">{t("prof.completeness")}</h2>
          <p className="text-sm font-semibold text-navy-800">{t("prof.ready", { done: completeCount, total: completeness.length })}</p>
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
        <p className="mt-1 mb-4 text-sm text-navy-700">{t("prof.manageHint")}</p>
        <div className="grid gap-4 md:grid-cols-2">
          {manageCards.map((card) => (
            <Link key={card.href} href={card.href} className="rounded-3xl border border-navy-100 bg-white p-5 shadow-card hover:shadow-lift">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold text-navy-950">{card.title}</h3>
                {card.key === "kyc" ? <KycChip status={kycOk ? "verified" : "pending"} /> : null}
              </div>
              <p className="mt-2 text-sm text-navy-700">{card.body}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function KycChip({ status }: { status: KycStatus }) {
  return <span className="rounded-full bg-navy-50 px-2.5 py-1 text-xs font-semibold capitalize">{status}</span>;
}
