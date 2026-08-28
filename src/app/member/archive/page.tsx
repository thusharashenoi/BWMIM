"use client";

import Link from "next/link";
import { MemberIdSelect, useSelectedAccount } from "@/components/member/member-id-select";
import { AlertBanner } from "@/components/ui/alert";
import { PageHeader, Surface } from "@/components/ui/page-header";
import { mockPassbooks } from "@/lib/data/mock-member";

export default function ArchivePage() {
  const account = useSelectedAccount();
  const oldest = account ? mockPassbooks[account.memberId]?.[0] : null;

  return (
    <div>
      <PageHeader
        title="Archive & old data"
        description="This action stays in the member header so it cannot disappear after navigation."
      />
      <AlertBanner tone="info" title="Always available" className="mb-6">
        Use this desk for pre-transfer ledgers and closed member IDs. It remains in the top bar on every member screen.
      </AlertBanner>
      <Surface>
        <MemberIdSelect />
        <p className="mt-4 text-sm text-navy-700">
          Oldest available wage month on this ID:{" "}
          <strong>{oldest ? oldest.wageMonth : "No archived rows"}</strong>
        </p>
        <Link href="/member/passbook" className="btn-primary mt-6">
          Open full passbook
        </Link>
      </Surface>
    </div>
  );
}
