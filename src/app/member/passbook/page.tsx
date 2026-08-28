"use client";

import { useMemo, useState } from "react";
import { MemberIdSelect, useSelectedAccount } from "@/components/member/member-id-select";
import { AlertBanner } from "@/components/ui/alert";
import { PageHeader, Surface } from "@/components/ui/page-header";
import { mockPassbooks } from "@/lib/data/mock-member";
import { CALENDAR_MONTHS } from "@/lib/months";
import { formatInrExact } from "@/lib/utils";

export default function PassbookPage() {
  const account = useSelectedAccount();
  const [year, setYear] = useState("all");
  const rows = account ? mockPassbooks[account.memberId] ?? [] : [];
  const years = useMemo(() => Array.from(new Set(rows.map((r) => r.year))).sort((a, b) => b - a), [rows]);
  const visible = rows
    .filter((row) => year === "all" || String(row.year) === year)
    .sort((a, b) => a.year - b.year || a.month - b.month);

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

  return (
    <div>
      <PageHeader
        title="EPF Passbook & Claim Status"
        description="Same UAN session as Member e-Sewa. Months are in calendar order (January–December). Download / print from here."
        actions={
          <button type="button" className="btn-primary" onClick={() => window.print()}>
            Download / print
          </button>
        }
      />
      <AlertBanner tone="info" title="Member Passbook" className="mb-6">
        This facility is to view the Member Passbook for members registered on the Unified Member Portal. Passbook
        will be available after 6 hours of registration. It has entries reconciled at EPFO field offices. Passbook
        is not available for Exempted Establishment members.
      </AlertBanner>
      <Surface>
        <div className="grid gap-4 md:grid-cols-2">
          <MemberIdSelect />
          <label>
            <span className="label">Financial year filter</span>
            <select className="input" value={year} onChange={(e) => setYear(e.target.value)}>
              <option value="all">All years</option>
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
            <thead>
              <tr className="border-b border-navy-100 text-xs uppercase tracking-wider text-navy-600">
                <th className="py-2 pr-4">Wage month</th>
                <th className="py-2 pr-4">Employee</th>
                <th className="py-2 pr-4">Employer</th>
                <th className="py-2 pr-4">Pension</th>
                <th className="py-2 pr-4">Interest</th>
                <th className="py-2">Remarks</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((row) => (
                <tr key={`${row.year}-${row.month}`} className="border-b border-navy-50">
                  <td className="py-2 pr-4 font-medium">
                    {CALENDAR_MONTHS[row.month - 1].en} {row.year}
                  </td>
                  <td className="py-2 pr-4">{formatInrExact(row.employeeShare)}</td>
                  <td className="py-2 pr-4">{formatInrExact(row.employerShare)}</td>
                  <td className="py-2 pr-4">{formatInrExact(row.pensionShare)}</td>
                  <td className="py-2 pr-4">{row.interest ? formatInrExact(row.interest) : "—"}</td>
                  <td className="py-2 text-navy-700">{row.remarks}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="font-semibold">
                <td className="pt-3 pr-4">Total</td>
                <td className="pt-3 pr-4">{formatInrExact(totals.employeeShare)}</td>
                <td className="pt-3 pr-4">{formatInrExact(totals.employerShare)}</td>
                <td className="pt-3 pr-4">{formatInrExact(totals.pensionShare)}</td>
                <td className="pt-3 pr-4">{formatInrExact(totals.interest)}</td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      </Surface>
    </div>
  );
}
