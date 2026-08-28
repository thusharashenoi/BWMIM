"use client";

import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";

const cards = [
  { href: "/member/profile/personal", title: "Personal details", body: "Name, gender, date of birth, parent name" },
  { href: "/member/profile/contact", title: "Contact details", body: "Mobile, email and address" },
  { href: "/member/profile/kyc", title: "KYC documents", body: "Aadhaar and PAN seeding status" },
  { href: "/member/profile/bank", title: "Bank details", body: "Account number and IFSC" },
  { href: "/member/profile/member-id", title: "Member IDs", body: "Select or review linked establishments" },
];

export default function ProfileHubPage() {
  const { session } = useAuth();
  if (!session) return null;

  return (
    <div>
      <PageHeader
        title="Profile"
        description="Each card opens its own editor. Editing name or bank no longer dumps you on the member ID page."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {cards.map((card) => (
          <Link key={card.href} href={card.href} className="rounded-3xl border border-navy-100 bg-white p-5 shadow-card hover:shadow-lift">
            <h2 className="font-semibold text-navy-950">{card.title}</h2>
            <p className="mt-2 text-sm text-navy-700">{card.body}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
