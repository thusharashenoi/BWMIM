"use client";

import Link from "next/link";
import { MemberIdSelect } from "@/components/member/member-id-select";
import { AlertBanner } from "@/components/ui/alert";
import { PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { formatInr } from "@/lib/utils";

const claimTypes = [
  {
    href: "/member/claims/form-19",
    title: "Form 19 — PF final settlement",
    body: "Full withdrawal after leaving employment.",
  },
  {
    href: "/member/claims/form-10c",
    title: "Form 10C — Pension withdrawal",
    body: "EPS withdrawal benefit when service is under 10 years.",
  },
  {
    href: "/member/claims/form-10d",
    title: "Form 10D — Monthly pension",
    body: "Monthly pension after 10 or more years of pensionable service.",
  },
  {
    href: "/member/claims/form-31",
    title: "Form 31 — PF advance",
    body: "Part withdrawal for medical, housing, education or marriage.",
  },
  {
    href: "/member/claims/form-13",
    title: "Form 13 — Transfer",
    body: "Move an old member ID balance into the current account.",
  },
  {
    href: "/member/claims/death-claim",
    title: "Death claim by nominee",
    body: "PF, pension and EDLI claim for family or nominee.",
  },
];

const statusClass: Record<string, string> = {
  settled: "bg-emerald-50 text-emerald-800",
  submitted: "bg-sky-50 text-sky-800",
  "under-review": "bg-amber-50 text-amber-900",
  rejected: "bg-rose-50 text-rose-800",
  draft: "bg-navy-50 text-navy-800",
};

export default function ClaimsPage() {
  const { session } = useAuth();
  if (!session) return null;

  return (
    <div>
      <PageHeader
        title="Claims"
        description="EPFO has consolidated settlement forms into the Composite Claim Form (Aadhaar / Non-Aadhaar), replacing Forms 19, 10C and 31. Form 10D remains for monthly pension; Form 13 for transfer; a separate composite form covers death claims (20, 10D, 5-IF)."
        actions={
          <Link href="/member/claims/track" className="btn-ghost">
            Track a claim
          </Link>
        }
      />
      <AlertBanner tone="info" title="Eligibility checklist" className="mb-6">
        Activated UAN, Aadhaar-seeded mobile, bank + IFSC, and PAN for Form 19 when service is under five years.
      </AlertBanner>
      <div className="mb-6 max-w-xl">
        <MemberIdSelect />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {claimTypes.map((item) => (
          <Link key={item.href} href={item.href} className="rounded-3xl border border-navy-100 bg-white p-5 shadow-card hover:shadow-lift">
            <h2 className="font-semibold text-navy-950">{item.title}</h2>
            <p className="mt-2 text-sm text-navy-700">{item.body}</p>
          </Link>
        ))}
      </div>
      <Surface className="mt-8">
        <h2 className="font-semibold text-navy-950">Recent claims</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-wider text-navy-600">
                <th className="py-2 pr-4">ID</th>
                <th className="py-2 pr-4">Type</th>
                <th className="py-2 pr-4">Amount</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2">Updated</th>
              </tr>
            </thead>
            <tbody>
              {session.claims.map((claim) => (
                <tr key={claim.id} className="border-t border-navy-50">
                  <td className="py-2 pr-4 font-medium">{claim.id}</td>
                  <td className="py-2 pr-4">{claim.title}</td>
                  <td className="py-2 pr-4">{formatInr(claim.amount)}</td>
                  <td className="py-2 pr-4">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${statusClass[claim.status]}`}>
                      {claim.status}
                    </span>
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
