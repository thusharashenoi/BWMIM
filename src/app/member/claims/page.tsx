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
    title: "Withdraw or settle my PF / pension",
    description: "Composite Claim Form (Aadhaar or Non-Aadhaar)",
    items: [
      { href: "/member/claims/form-19", title: "Leave service and settle PF", form: "Form 19", eligibility: "Exited member ID; PAN also needed when service is under 5 years." },
      { href: "/member/claims/form-10c", title: "Withdraw pension or get a scheme certificate", form: "Form 10C", eligibility: "Exited member ID; withdrawal benefit applies below 10 years of service." },
      { href: "/member/claims/form-31", title: "Take a PF advance", form: "Form 31", eligibility: "Active member ID; limits depend on your reason and balance." },
    ],
  },
  {
    title: "Start a monthly pension",
    description: "Pension application",
    items: [
      { href: "/member/claims/form-10d", title: "Apply for monthly pension", form: "Form 10D", eligibility: "Usually 10+ years of pensionable service and the applicable pension age/event." },
    ],
  },
  {
    title: "Transfer an old PF account",
    description: "Dedicated transfer workflow",
    items: [
      { href: "/member/transfer", title: "Move service and balance to my current account", form: "Form 13", eligibility: "A previous and a current member ID with matching personal details." },
    ],
  },
  {
    title: "Claim benefits after a member's death",
    description: "Composite death claim",
    items: [
      { href: "/member/claims/death-claim", title: "Claim PF, pension and EDLI", form: "Forms 20, 10D & 5-IF", eligibility: "Family member, eligible dependant or recorded nominee with supporting proof." },
    ],
  },
];

export default function ClaimsPage() {
  const { session } = useAuth();
  const t = useT();
  if (!session) return null;

  return (
    <div>
      <PageHeader
        title={t("member.pages.claimsTitle")}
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
                  <p className="mt-1 text-xs text-navy-600"><strong>Eligibility:</strong> {item.eligibility}</p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
      <Surface className="mt-8">
        <h2 className="font-semibold text-navy-950">Recent claims</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-wider text-navy-600">
                <th scope="col" className="py-2 pr-4">ID</th>
                <th scope="col" className="py-2 pr-4">Type</th>
                <th scope="col" className="py-2 pr-4">Amount</th>
                <th scope="col" className="py-2 pr-4">Status</th>
                <th scope="col" className="py-2">Updated</th>
              </tr>
            </thead>
            <tbody>
              {session.claims.slice(0, 5).map((claim) => (
                <tr key={claim.id} className="border-t border-navy-50">
                  <td className="py-2 pr-4 font-medium"><Link className="underline decoration-navy-200 underline-offset-2" href={`/member/claims/track?claim=${claim.id}`}>{claim.id}</Link></td>
                  <td className="py-2 pr-4">{claim.title}</td>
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
