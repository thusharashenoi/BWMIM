"use client";

import Link from "next/link";
import { AlertBanner } from "@/components/ui/alert";
import { PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { formatInr } from "@/lib/utils";

export default function TrackClaimsPage() {
  const { session } = useAuth();
  if (!session) return null;

  return (
    <div>
      <PageHeader title="Track claims" description="Statuses update in this session. Going home will not drop your login." />
      {session.claims[0]?.status === "submitted" ? (
        <AlertBanner tone="success" title="Claim received" className="mb-6">
          {session.claims[0].id} is under the online queue. Typical settlement is 3–7 working days when KYC is verified.
        </AlertBanner>
      ) : null}
      <Surface>
        <div className="space-y-4">
          {session.claims.map((claim) => (
            <article key={claim.id} className="rounded-2xl border border-navy-100 px-4 py-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold">{claim.id}</p>
                <span className="text-sm capitalize text-navy-700">{claim.status}</span>
              </div>
              <p className="mt-1 text-sm">
                {claim.title} · {formatInr(claim.amount)}
              </p>
              <p className="text-xs text-navy-600">Submitted {claim.submittedOn}</p>
            </article>
          ))}
        </div>
        <Link href="/member/claims" className="btn-ghost mt-6">
          File another claim
        </Link>
      </Surface>
    </div>
  );
}
