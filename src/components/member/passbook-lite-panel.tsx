"use client";

import Link from "next/link";
import { MemberIdSelect, useSelectedAccount } from "@/components/member/member-id-select";
import { EmptyState } from "@/components/member/workflow-primitives";
import { Surface } from "@/components/ui/page-header";
import { mockPassbooks } from "@/lib/data/mock-member";
import { CALENDAR_MONTHS } from "@/lib/months";
import { passbookTotals, recentPassbookEntries } from "@/lib/passbook";
import { formatInr, formatInrExact } from "@/lib/utils";

export function PassbookLitePanel({ compact = false }: { compact?: boolean }) {
  const account = useSelectedAccount();
  if (!account) return null;

  const recent = recentPassbookEntries(mockPassbooks[account.memberId] ?? [], 6);
  const totals = passbookTotals(recent);
  const corpus = account.employeeShare + account.employerShare + account.pensionShare + account.interest;

  return (
    <Surface>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-navy-600">Passbook Lite</p>
          <h2 className="mt-1 font-display text-xl font-semibold text-navy-950">Last six wage months</h2>
          <p className="mt-1 text-sm text-navy-700">
            A quick snapshot of the selected member ID. Open the full passbook for every year, or Archive for closed and pre-UAN ledgers.
          </p>
        </div>
        <p className="font-display text-2xl font-semibold text-navy-950">{formatInr(corpus)}</p>
      </div>
      {!compact ? <div className="mt-5 max-w-xl"><MemberIdSelect /></div> : null}
      <p className="mt-3 text-sm text-navy-700">
        {account.establishmentName}
        {account.isCurrent ? " · Current service" : ` · Exited ${account.dateOfExit}`}
      </p>
      {recent.length ? (
        <div className="mt-5 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <caption className="sr-only">Most recent EPF contributions</caption>
            <thead>
              <tr className="border-b border-navy-100 text-xs uppercase tracking-wider text-navy-600">
                <th scope="col" className="py-2 pr-4">Month</th>
                <th scope="col" className="py-2 pr-4 text-right">Employee</th>
                <th scope="col" className="py-2 pr-4 text-right">Employer</th>
                <th scope="col" className="py-2 text-right">Pension</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((row) => (
                <tr key={`${row.year}-${row.month}`} className="border-b border-navy-50">
                  <th scope="row" className="whitespace-nowrap py-2 pr-4 font-medium">
                    {CALENDAR_MONTHS[row.month - 1].en} {row.year}
                  </th>
                  <td className="py-2 pr-4 text-right tabular-nums">{formatInrExact(row.employeeShare)}</td>
                  <td className="py-2 pr-4 text-right tabular-nums">{formatInrExact(row.employerShare)}</td>
                  <td className="py-2 text-right tabular-nums">{formatInrExact(row.pensionShare)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="font-semibold">
                <th scope="row" className="pt-3 pr-4">Period total</th>
                <td className="pt-3 pr-4 text-right tabular-nums">{formatInrExact(totals.employeeShare)}</td>
                <td className="pt-3 pr-4 text-right tabular-nums">{formatInrExact(totals.employerShare)}</td>
                <td className="pt-3 text-right tabular-nums">{formatInrExact(totals.pensionShare)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      ) : (
        <div className="mt-5"><EmptyState title="No recent contributions" body="This member ID has no live passbook rows yet." /></div>
      )}
      <div className="mt-5 flex flex-wrap gap-2">
        <Link href="/member/passbook" className="btn-primary">Open full passbook</Link>
        <Link href="/member/archive" className="btn-ghost">Archive &amp; old data</Link>
      </div>
    </Surface>
  );
}
