"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { StatusBadge } from "@/components/member/workflow-primitives";
import { MemberIdSelect, useSelectedAccount } from "@/components/member/member-id-select";
import { AlertBanner } from "@/components/ui/alert";
import { PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import {
  memberServices,
  serviceDescriptionKey,
  serviceTitleKey,
} from "@/lib/data/member-services";
import { mockPassbooks } from "@/lib/data/mock-member";
import { CALENDAR_MONTHS } from "@/lib/months";
import { useT } from "@/lib/i18n/locale-context";
import { localizeSeed } from "@/lib/i18n/seed-text";
import { formatInrExact } from "@/lib/utils";

export default function PassbookPage() {
  const account = useSelectedAccount();
  const { session, selectMemberId } = useAuth();
  const t = useT();
  const [year, setYear] = useState("all");

  useEffect(() => {
    if (!session) return;
    const requestedMemberId = new URLSearchParams(window.location.search).get("memberId");
    if (
      requestedMemberId &&
      requestedMemberId !== session.selectedMemberId &&
      session.accounts.some((item) => item.memberId === requestedMemberId)
    ) {
      selectMemberId(requestedMemberId);
    }
  }, [selectMemberId, session]);

  const memberId = account?.memberId;
  const rows = useMemo(() => memberId ? mockPassbooks[memberId] ?? [] : [], [memberId]);
  const years = useMemo(() => Array.from(new Set(rows.map((r) => r.year))).sort((a, b) => b - a), [rows]);
  const visible = useMemo(() => rows
    .filter((row) => year === "all" || String(row.year) === year)
    .sort((a, b) => a.year - b.year || a.month - b.month), [rows, year]);

  const totals = visible.reduce(
    (acc, row) => ({
      employeeShare: acc.employeeShare + row.employeeShare,
      employerShare: acc.employerShare + row.employerShare,
      pensionShare: acc.pensionShare + row.pensionShare,
      interest: acc.interest + row.interest,
    }),
    { employeeShare: 0, employerShare: 0, pensionShare: 0, interest: 0 },
  );

  if (!account) return null;
  const relatedClaims = (session?.claims ?? []).filter((claim) => claim.memberId === account.memberId);
  const latestClaim = relatedClaims[0];
  const claimsService = memberServices.find((service) => service.id === "claims")!;
  const grievanceService = memberServices.find((service) => service.id === "grievances")!;

  return (
    <div>
      <PageHeader
        title={t("member.pages.passbookTitle")}
        description={t("screens.passbook.description")}
        actions={
          <div className="flex flex-wrap gap-2">
            <Link href="/member/passbook/lite" className="btn-ghost">{t("member.passbookLite")}</Link>
            <Link href="/member/archive" className="btn-ghost">{t("screens.passbook.actions.archive")}</Link>
            <button type="button" className="btn-primary" onClick={() => window.print()}>
              {t("screens.passbook.actions.downloadPrint")}
            </button>
          </div>
        }
      />
      <AlertBanner tone="info" title={t("screens.passbook.banner.title")} className="mb-6">
        {t("screens.passbook.banner.body")}
      </AlertBanner>
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Link href={latestClaim ? `/member/claims/track?claim=${latestClaim.id}` : "/member/claims/track"} className="rounded-2xl border border-navy-100 bg-white p-4 shadow-sm hover:bg-navy-50">
          <span className="text-xs font-semibold uppercase tracking-wider text-navy-600">{t("screens.passbook.claimStatus")}</span>
          <strong className="mt-2 block text-sm">{latestClaim?.id ?? t("screens.passbook.noClaim")}</strong>
          {latestClaim ? <span className="mt-3 block"><StatusBadge status={latestClaim.status} /></span> : <span className="mt-2 block text-xs text-navy-600">{t("screens.passbook.checkClaims")}</span>}
        </Link>
        <Link href={claimsService.href} className="rounded-2xl border border-navy-100 bg-white p-4 shadow-sm hover:bg-navy-50">
          <strong className="text-sm">{t(serviceTitleKey(claimsService.id))}</strong>
          <span className="mt-1 block text-xs text-navy-600">{t(serviceDescriptionKey(claimsService.id))}</span>
        </Link>
        <Link href={grievanceService.href} className="rounded-2xl border border-navy-100 bg-white p-4 shadow-sm hover:bg-navy-50">
          <strong className="text-sm">{t(serviceTitleKey(grievanceService.id))}</strong>
          <span className="mt-1 block text-xs text-navy-600">{t("screens.passbook.reportIssue")}</span>
        </Link>
      </div>
      <Surface>
        <div className="grid gap-4 md:grid-cols-2">
          <MemberIdSelect />
          <label>
            <span className="label">{t("screens.passbook.yearFilter")}</span>
            <select className="input" value={year} onChange={(e) => setYear(e.target.value)}>
              <option value="all">{t("screens.passbook.allYears")}</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <caption className="sr-only">{t("screens.passbook.table.caption", { employer: account.establishmentName })}</caption>
            <thead>
              <tr className="border-b border-navy-100 text-xs uppercase tracking-wider text-navy-600">
                <th scope="col" className="py-2 pr-4">{t("screens.passbook.table.wageMonth")}</th>
                <th scope="col" className="py-2 pr-4 text-right">{t("screens.passbook.table.employee")}</th>
                <th scope="col" className="py-2 pr-4 text-right">{t("screens.common.employer")}</th>
                <th scope="col" className="py-2 pr-4 text-right">{t("screens.passbook.table.pension")}</th>
                <th scope="col" className="py-2 pr-4 text-right">{t("screens.passbook.table.interest")}</th>
                <th scope="col" className="py-2">{t("screens.common.remarks")}</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((row) => (
                <tr key={`${row.year}-${row.month}`} className="border-b border-navy-50">
                  <th scope="row" className="whitespace-nowrap py-2 pr-4 font-medium">
                    {t(`screens.passbook.months.${CALENDAR_MONTHS[row.month - 1].en.toLowerCase()}`)} {row.year}
                  </th>
                  <td className="whitespace-nowrap py-2 pr-4 text-right tabular-nums">{formatInrExact(row.employeeShare)}</td>
                  <td className="whitespace-nowrap py-2 pr-4 text-right tabular-nums">{formatInrExact(row.employerShare)}</td>
                  <td className="whitespace-nowrap py-2 pr-4 text-right tabular-nums">{formatInrExact(row.pensionShare)}</td>
                  <td className="whitespace-nowrap py-2 pr-4 text-right tabular-nums">{row.interest ? formatInrExact(row.interest) : "—"}</td>
                  <td className="py-2 text-navy-700">{localizeSeed(t, row.remarks)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="font-semibold">
                <th scope="row" className="pt-3 pr-4">{t("screens.common.total")}</th>
                <td className="pt-3 pr-4 text-right tabular-nums">{formatInrExact(totals.employeeShare)}</td>
                <td className="pt-3 pr-4 text-right tabular-nums">{formatInrExact(totals.employerShare)}</td>
                <td className="pt-3 pr-4 text-right tabular-nums">{formatInrExact(totals.pensionShare)}</td>
                <td className="pt-3 pr-4 text-right tabular-nums">{formatInrExact(totals.interest)}</td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      </Surface>
    </div>
  );
}
