"use client";

import Link from "next/link";
import { Suspense } from "react";
import { PublicShell } from "@/components/layout/public-shell";
import { SignInCard } from "@/components/auth/sign-in-card";
import { AlertBanner } from "@/components/ui/alert";

const features = [
  "This facility is to view the Member Passbook for the members registered on the Unified Member Portal.",
  "Passbook will be available after 6 Hours of registration at Unified Member Portal. Changes in the credentials at Unified Member Portal will also be effective at this Portal after 6 Hours.",
  "Passbook will have the entries which have been reconciled at the EPFO field offices.",
  "Passbook facility will not be available for the Exempted Establishments Members.",
  "Online claim submission on death of member. Paperless and speedy claim settlement.",
  "Online payment of PF, Pension and Insurance (EDLI) up to ₹7 lakhs to eligible family members.",
];

function PassbookLanding() {
  return (
    <PublicShell>
      <div className="border-b border-navy-100 bg-navy-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
            कर्मचारी भविष्य निधि संगठन · Employees&apos; Provident Fund Organisation
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold md:text-4xl">EPF Passbook &amp; Claim Status</h1>
          <p className="mt-3 text-sm text-white/75">
            For EPF Balance Enquiry: 1. Give a missed call to <strong>9966044425</strong> or 2. SMS EPFOHO UAN to{" "}
            <strong>7738299899</strong>
          </p>
          <p className="mt-1 text-sm text-white/75">Help Desk / Toll Free Number: 1800118005 · Helpline 14470</p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <AlertBanner tone="success" title="Same login as Member e-Sewa">
            Use your UAN once. After sign-in you can open Passbook, the member portal and grievances without signing
            in again.
          </AlertBanner>
          <AlertBanner tone="danger" title="Please never respond to calls asking for personal details">
            Please never respond to any call for sharing Aadhaar, PAN, bank details, OTP or a request for any payment.
            EPFO never calls members / pensioners to deposit any amount.
          </AlertBanner>
          <h2 className="font-display text-2xl font-semibold text-navy-950">Features &amp; Benefits</h2>
          <ul className="space-y-3">
            {features.map((item) => (
              <li key={item} className="rounded-2xl border border-navy-100 bg-white px-4 py-3 text-sm leading-relaxed text-navy-800">
                {item}
              </li>
            ))}
          </ul>
          <p className="text-sm text-navy-700">
            Same UAN and password as{" "}
            <Link href="/login" className="font-semibold underline">
              Member e-Sewa
            </Link>
            . You do not sign in twice.
          </p>
          <div className="flex flex-wrap gap-4 text-sm font-semibold text-navy-800">
            <Link href="/" className="hover:underline">
              EPFO
            </Link>
            <Link href="/login" className="hover:underline">
              Member Portal
            </Link>
            <Link href="/miscellaneous/grievance" className="hover:underline">
              EPFO Grievance Portal
            </Link>
          </div>
        </div>
        <Suspense>
          <SignInCard title="Sign In" defaultNext="/member/passbook" />
        </Suspense>
      </div>
    </PublicShell>
  );
}

export default function PassbookPublicPage() {
  return <PassbookLanding />;
}
