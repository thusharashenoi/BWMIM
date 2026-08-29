"use client";

import Link from "next/link";
import { MemberIdSelect } from "@/components/member/member-id-select";
import { StatusBadge } from "@/components/member/workflow-primitives";
import { AlertBanner } from "@/components/ui/alert";
import { PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";
import { formatInr } from "@/lib/utils";

export default function ClaimsPage() {
  const { session } = useAuth();
  const t = useT();
  if (!session) return null;

  const claimGroups = [
    {
      title: t("clm.g1"),
      description: t("clm.g1d"),
      items: [
        { href: "/member/claims/form-19", title: t("clm.i19"), form: "Form 19", eligibility: t("clm.e19") },
        { href: "/member/claims/form-10c", title: t("clm.i10c"), form: "Form 10C", eligibility: t("clm.e10c") },
        { href: "/member/claims/form-31", title: t("clm.i31"), form: "Form 31", eligibility: t("clm.e31") },
      ],
    },
    {
      title: t("clm.g2"),
      description: t("clm.g2d"),
      items: [
        { href: "/member/claims/form-10d", title: t("clm.i10d"), form: "Form 10D", eligibility: t("clm.e10d") },
      ],
    },
    {
      title: t("clm.g3"),
      description: t("clm.g3d"),
      items: [
        { href: "/member/transfer", title: t("clm.i13"), form: "Form 13", eligibility: t("clm.e13") },
      ],
    },
    {
      title: t("clm.g4"),
      description: t("clm.g4d"),
      items: [
        { href: "/member/claims/death-claim", title: t("clm.iDeath"), form: "Forms 20, 10D & 5-IF", eligibility: t("clm.eDeath") },
      ],
    },
  ];

  return (
    <div>
      <PageHeader
        title={t("member.pages.claimsTitle")}
        description={t("clm.intro")}
        actions={
          <Link href="/member/claims/track" className="btn-ghost">
            {t("clm.track")}
          </Link>
        }
      />
      <AlertBanner tone="info" title={t("clm.checklist")} className="mb-6">
        {t("clm.checklistBody")}
      </AlertBanner>
      <div className="mb-6 max-w-xl">
        <MemberIdSelect />
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {claimGroups.map((group) => (
          <section key={group.title} className="rounded-3xl border border-navy-100 bg-white p-5 shadow-card">
            <h2 className="font-display text-xl font-semibold text-navy-950">{group.title}</h2>
            <p className="mt-1 text-sm text-navy-600">{group.description}</p>
            <div className="mt-4 grid gap-3">
              {group.items.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-2xl border border-navy-100 p-4 hover:bg-navy-50">
                  <span className="text-xs font-semibold uppercase tracking-wider text-saffron-700">{item.form}</span>
                  <h3 className="mt-1 font-semibold text-navy-950">{item.title}</h3>
                  <p className="mt-1 text-xs text-navy-600"><strong>{t("clm.eligibility")}:</strong> {item.eligibility}</p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
      <Surface className="mt-8">
        <h2 className="font-semibold text-navy-950">{t("clm.recent")}</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-wider text-navy-600">
                <th scope="col" className="py-2 pr-4">ID</th>
                <th scope="col" className="py-2 pr-4">{t("clm.type")}</th>
                <th scope="col" className="py-2 pr-4">{t("common.amount")}</th>
                <th scope="col" className="py-2 pr-4">{t("common.status")}</th>
                <th scope="col" className="py-2">{t("clm.updated")}</th>
              </tr>
            </thead>
            <tbody>
              {session.claims.slice(0, 5).map((claim) => (
                <tr key={claim.id} className="border-t border-navy-50">
                  <td className="py-2 pr-4 font-medium"><Link className="underline decoration-navy-200 underline-offset-2" href={`/member/claims/track?claim=${claim.id}`}>{claim.id}</Link></td>
                  <td className="py-2 pr-4">{claim.type === "form-31" ? t("clm.advanceTitle") : claim.title}</td>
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
