"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth/auth-context";

const hubs = [
  {
    href: "/member",
    title: "Member e-Sewa",
    body: "Claims, KYC, e-Nomination, profile and member IDs",
  },
  {
    href: "/member/passbook",
    title: "Passbook",
    body: "EPF Passbook & claim status — same UAN session",
  },
  {
    href: "/member/grievance",
    title: "EPFiGMS Grievances",
    body: "Register, remind, track and upload — no second login",
  },
];

export function SessionHub({ compact = false }: { compact?: boolean }) {
  const { session } = useAuth();
  if (!session) return null;

  return (
    <div className="rounded-3xl border border-india-green/30 bg-emerald-50 p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">Already signed in</p>
      <h2 className="mt-1 font-display text-xl font-semibold text-navy-950">
        {session.name} · UAN {session.uan}
      </h2>
      <p className="mt-1 text-sm text-navy-800">
        One login. Open the member portal, passbook and grievances from here — you will not be asked to sign in again.
      </p>
      <div className={`mt-4 grid gap-3 ${compact ? "" : "sm:grid-cols-3"}`}>
        {hubs.map((item) => (
          <Link key={item.href} href={item.href} className="rounded-2xl bg-white px-4 py-3 shadow-sm hover:shadow-card">
            <p className="font-semibold text-navy-950">{item.title}</p>
            <p className="mt-1 text-sm text-navy-700">{item.body}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export { hubs as unifiedHubs };
