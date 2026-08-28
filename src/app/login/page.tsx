"use client";

import Link from "next/link";
import { Suspense } from "react";
import { PublicShell } from "@/components/layout/public-shell";
import { SignInCard } from "@/components/auth/sign-in-card";
import { AlertBanner } from "@/components/ui/alert";

const services = [
  {
    href: "/activate-uan",
    title: "Activate UAN",
    body: "Activate your UAN to access EPF services online. Portal activation is discontinued — use UMANG Face Auth.",
  },
  {
    href: "/track-application",
    title: "Track Application Status",
    body: "Check the progress of your Pension on Higher Wages application.",
  },
  {
    href: "/know-your-uan",
    title: "Know Your UAN",
    body: "Retrieve your Universal Account Number using basic details.",
  },
  {
    href: "/activate-uan",
    title: "Direct UAN Allotment",
    body: "Self-generate your UAN without employer request. Now only through UMANG Face Auth.",
  },
  {
    href: "/activate-uan",
    title: "UAN for Existing PF",
    body: "Generate UAN for members with an active PF account.",
  },
  {
    href: "/member/claims/death-claim",
    title: "Death Claim filing by Nominee (Claims)",
    body: "Death Claim filing by Nominee (Claims).",
  },
  {
    href: "/member/claims/death-claim",
    title: "Death Claim filing by Nominee (Pension)",
    body: "Pension Claim filing by Family or Nominee in case of member’s demise.",
  },
];

function MemberEsewa() {
  return (
    <PublicShell>
      <div className="border-b border-navy-100 bg-navy-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
            Employees&apos; Provident Fund Organisation, India
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold md:text-4xl">MEMBER e-SEWA</h1>
          <p className="mt-2 text-white/70">Ministry of Labour &amp; Employment, Government of India</p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-navy-950">Dear EPF Members !!</h2>
          <AlertBanner tone="success" title="One-time login">
            Sign in once. The same session opens Member e-Sewa, Passbook and EPFiGMS grievances. The official sites
            ask for three separate logins — this redesign does not.
          </AlertBanner>
          <AlertBanner tone="info" title="NEW">
            Dear Member, UAN activation for existing UANs and generation of new UANs can be done through the UMANG app.
          </AlertBanner>
          <AlertBanner tone="info" title="e-SHRAM">
            Benefits for unorganised workers registering on the e-SHRAM portal.
          </AlertBanner>
          <AlertBanner tone="warning" title="Important notice about EDLI">
            Online payment of PF, Pension and Insurance (EDLI) up to ₹7 lakh to eligible family members.
          </AlertBanner>
          <AlertBanner tone="warning" title="e-Nomination is mandatory">
            Filing of nominations by members is mandatory as per EPF Scheme. E-Nominations can be filed and updated
            during service period.
          </AlertBanner>
          <AlertBanner tone="danger" title="Alert — be vigilant">
            Be vigilant against credential (UAN &amp; password) theft that may lead to cyber fraud. Install licensed
            anti-virus. Keep the system updated. Maintain a complex password and do not share it. EPFO never requests
            Aadhaar, PAN or bank details over the phone, and never asks for monetary deposits.
          </AlertBanner>

          <div className="grid gap-3 sm:grid-cols-2">
            {services.map((item) => (
              <Link key={item.title} href={item.href} className="rounded-2xl border border-navy-100 bg-white p-4 shadow-sm hover:shadow-card">
                <h3 className="font-semibold text-navy-950">{item.title}</h3>
                <p className="mt-1 text-sm text-navy-700">{item.body}</p>
              </Link>
            ))}
          </div>
        </div>

        <Suspense>
          <SignInCard title="Login" defaultNext="/member" />
        </Suspense>
      </div>
    </PublicShell>
  );
}

export default function LoginPage() {
  return <MemberEsewa />;
}
