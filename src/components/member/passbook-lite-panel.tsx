"use client";

import Link from "next/link";
import { MemberIdSelect, useSelectedAccount } from "@/components/member/member-id-select";
import { EmptyState } from "@/components/member/workflow-primitives";
import { Surface } from "@/components/ui/page-header";
import { mockPassbooks } from "@/lib/data/mock-member";
import { CALENDAR_MONTHS } from "@/lib/months";
import { passbookTotals, recentPassbookEntries } from "@/lib/passbook";
import { useT } from "@/lib/i18n/locale-context";
import { formatInr, formatInrExact } from "@/lib/utils";

export function PassbookLitePanel({ compact = false }: { compact?: boolean }) {
  const t = useT();
  const account = useSelectedAccount();
  if (!account) return null;

  const recent = recentPassbookEntries(mockPassbooks[account.memberId] ?? [], 6);
  const totals = passbookTotals(recent);
  const corpus = account.employeeShare + account.employerShare + account.pensionShare + account.interest;

  return (
    <Surface>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-navy-600">{t("member.passbookLite")}</p>
          <h2 className="mt-1 font-display text-xl font-semibold text-navy-950">{t("screens.widgets.lastSixWageMonths")}</h2>
          <p className="mt-1 text-sm text-navy-700">
            {t("screens.widgets.passbookLiteBody")}
          </p>
        </div>
        <p className="font-display text-2xl font-semibold text-navy-950">{formatInr(corpus)}</p>
      </div>
      {!compact ? <div className="mt-5 max-w-xl"><MemberIdSelect /></div> : null}
      <p className="mt-3 text-sm text-navy-700">
        {account.isCurrent
          ? t("screens.widgets.currentAccountSummary", { establishment: account.establishmentName })
          : t("screens.widgets.exitedAccountSummary", { establishment: account.establishmentName, date: account.dateOfExit ?? "" })}
      </p>
      {recent.length ? (
        <div className="mt-5 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <caption className="sr-only">{t("screens.widgets.recentContributions")}</caption>
            <thead>
              <tr className="border-b border-navy-100 text-xs uppercase tracking-wider text-navy-600">
                <th scope="col" className="py-2 pr-4">{t("screens.widgets.month")}</th>
                <th scope="col" className="py-2 pr-4 text-right">{t("screens.widgets.employee")}</th>
                <th scope="col" className="py-2 pr-4 text-right">{t("screens.common.employer")}</th>
                <th scope="col" className="py-2 text-right">{t("screens.widgets.pension")}</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((row) => (
                <tr key={`${row.year}-${row.month}`} className="border-b border-navy-50">
                  <th scope="row" className="whitespace-nowrap py-2 pr-4 font-medium">
                    {t(`screens.passbook.months.${CALENDAR_MONTHS[row.month - 1].en.toLowerCase()}`)} {row.year}
                  </th>
                  <td className="py-2 pr-4 text-right tabular-nums">{formatInrExact(row.employeeShare)}</td>
                  <td className="py-2 pr-4 text-right tabular-nums">{formatInrExact(row.employerShare)}</td>
                  <td className="py-2 text-right tabular-nums">{formatInrExact(row.pensionShare)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="font-semibold">
                <th scope="row" className="pt-3 pr-4">{t("screens.widgets.periodTotal")}</th>
                <td className="pt-3 pr-4 text-right tabular-nums">{formatInrExact(totals.employeeShare)}</td>
                <td className="pt-3 pr-4 text-right tabular-nums">{formatInrExact(totals.employerShare)}</td>
                <td className="pt-3 text-right tabular-nums">{formatInrExact(totals.pensionShare)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      ) : (
        <div className="mt-5"><EmptyState title={t("screens.widgets.noRecentContributions")} body={t("screens.widgets.noRecentContributionsBody")} /></div>
      )}
      <div className="mt-5 flex flex-wrap gap-2">
        <Link href="/member/passbook" className="btn-primary">{t("screens.widgets.openFullPassbook")}</Link>
        <Link href="/member/archive" className="btn-ghost">{t("member.archive")}</Link>
      </div>
    </Surface>
  );
}
