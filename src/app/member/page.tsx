"use client";

import Link from "next/link";
import { AlertBanner } from "@/components/ui/alert";
import { PageHeader, Surface } from "@/components/ui/page-header";
import { MemberIdSelect, useSelectedAccount } from "@/components/member/member-id-select";
import { unifiedHubs } from "@/components/auth/session-hub";
import { useAuth } from "@/lib/auth/auth-context";
import { formatInr } from "@/lib/utils";

export default function MemberDashboardPage() {
  const { session } = useAuth();
  const account = useSelectedAccount();
  if (!session || !account) return null;

  const total = account.employeeShare + account.employerShare + account.pensionShare + account.interest;

  return (
    <div>
      <PageHeader
        eyebrow={`UAN ${session.uan}`}
        title={`Namaste, ${session.name}`}
        description="One-time login. This session covers Member e-Sewa, Passbook and EPFiGMS grievances."
        actions={
          <Link href="/member/archive" className="btn-ghost">
            Archive & old data
          </Link>
        }
      />

      <AlertBanner tone="success" title="Single session — no second login" className="mb-6">
        Officially these are three websites. Here they share one UAN sign-in. Switch between portal, passbook and
        grievances from the bar above.
      </AlertBanner>

      <div className="mb-6 grid gap-4 md:grid-cols-3">
        {unifiedHubs.map((item) => (
          <Link key={item.href} href={item.href} className="rounded-3xl border border-navy-100 bg-white p-5 shadow-card hover:shadow-lift">
            <h2 className="font-display text-xl font-semibold text-navy-950">{item.title}</h2>
            <p className="mt-2 text-sm text-navy-700">{item.body}</p>
            <span className="mt-4 inline-block text-sm font-semibold text-navy-800">Open</span>
          </Link>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <Surface>
          <MemberIdSelect />
          <p className="mt-3 text-sm text-navy-700">
            {account.establishmentName} · Joined {account.dateOfJoining}
            {account.dateOfExit ? ` · Exited ${account.dateOfExit}` : " · In service"}
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Balance label="Employee share" value={account.employeeShare} />
            <Balance label="Employer share" value={account.employerShare} />
            <Balance label="Pension share" value={account.pensionShare} />
            <Balance label="Interest" value={account.interest} />
          </div>
          <p className="mt-5 font-display text-3xl font-semibold text-navy-950">{formatInr(total)}</p>
          <p className="text-sm text-navy-700">Approximate corpus on the selected member ID</p>
        </Surface>

        <Surface>
          <h2 className="font-semibold text-navy-950">Also in this session</h2>
          <div className="mt-3 grid gap-2">
            <Link href="/member/claims" className="rounded-xl bg-navy-50 px-3 py-2 text-sm font-semibold">
              File or track a claim
            </Link>
            <Link href="/member/nomination" className="rounded-xl bg-navy-50 px-3 py-2 text-sm font-semibold">
              e-Nomination
            </Link>
            <Link href="/member/profile" className="rounded-xl bg-navy-50 px-3 py-2 text-sm font-semibold">
              Profile & KYC
            </Link>
          </div>
        </Surface>
      </div>
    </div>
  );
}

function Balance({ label, value }: { label: number | string; value: number }) {
  return (
    <div className="rounded-2xl bg-navy-50 px-4 py-3">
      <p className="text-xs uppercase tracking-wider text-navy-600">{label}</p>
      <p className="font-display text-xl font-semibold">{formatInr(value)}</p>
    </div>
  );
}
