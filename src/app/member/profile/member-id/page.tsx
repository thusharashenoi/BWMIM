"use client";

import { MemberIdSelect, useSelectedAccount } from "@/components/member/member-id-select";
import { AlertBanner } from "@/components/ui/alert";
import { Breadcrumbs, PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";
import { formatInr } from "@/lib/utils";

export default function MemberIdPage() {
  const { session } = useAuth();
  const t = useT();
  const selected = useSelectedAccount();
  if (!session || !selected) return null;

  return (
    <div>
      <Breadcrumbs items={[{ href: "/member/profile", label: t("member.manageProfile") }, { label: t("screens.profile.sections.memberId.title") }]} />
      <PageHeader
        title={t("member.selectMember")}
        description={t("screens.profile.memberId.description")}
      />
      <AlertBanner tone="success" title={t("screens.profile.memberId.available")} className="mb-5">
        {t("screens.profile.memberId.linked", { count: session.accounts.length, uan: session.uan })}
      </AlertBanner>
      <Surface>
        <MemberIdSelect />
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {session.accounts.map((account) => (
            <article
              key={account.memberId}
              className={`rounded-2xl border px-4 py-3 ${
                account.memberId === selected.memberId ? "border-navy-700 bg-navy-50" : "border-navy-100"
              }`}
            >
              <p className="text-xs uppercase tracking-wider text-navy-600">
                {account.isCurrent ? t("screens.profile.memberId.current") : t("screens.profile.memberId.previous")} · {account.establishmentCode}
              </p>
              <p className="font-semibold">{account.establishmentName}</p>
              <p className="mt-1 font-mono text-xs">{account.memberId}</p>
              <p className="mt-2 text-sm text-navy-700">
                {t("screens.profile.memberId.period", {
                  from: account.dateOfJoining,
                  to: account.dateOfExit ?? t("screens.profile.memberId.present"),
                })}
              </p>
              <p className="mt-2 font-display text-xl">{formatInr(account.employeeShare + account.employerShare + account.interest)}</p>
            </article>
          ))}
        </div>
      </Surface>
    </div>
  );
}
