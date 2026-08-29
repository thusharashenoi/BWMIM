"use client";

import Link from "next/link";
import { StatusBadge } from "@/components/member/workflow-primitives";
import { Breadcrumbs, PageHeader } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";

function serviceDuration(months: number) {
  const years = Math.floor(months / 12);
  const remainder = months % 12;
  return [years ? `${years} year${years === 1 ? "" : "s"}` : "", remainder ? `${remainder} month${remainder === 1 ? "" : "s"}` : ""]
    .filter(Boolean).join(" ");
}

export default function ServiceHistoryPage() {
  const { session } = useAuth();
  const t = useT();
  if (!session) return null;
  const history = session.serviceHistory ?? [];
  const totalMonths = history.reduce((sum, record) => sum + record.pensionableServiceMonths, 0);

  return (
    <div>
      <Breadcrumbs items={[{ href: "/member/online-services", label: "Online Services" }, { label: "Service history" }]} />
      <PageHeader
        title={t("member.pages.serviceHistoryTitle")}
        description="Employment linked to your UAN, including pensionable service and transfer status."
        actions={<Link href="/member/transfer" className="btn-primary">Start a transfer</Link>}
      />
      <div className="mb-6 rounded-3xl bg-navy-950 p-6 text-white">
        <p className="text-sm text-white/70">Total pensionable service shown</p>
        <p className="mt-1 font-display text-3xl font-semibold">{serviceDuration(totalMonths)}</p>
        <p className="mt-2 text-xs text-white/65">Periods may be consolidated after pending transfers are approved.</p>
      </div>
      <ol className="relative ml-3 border-l-2 border-navy-200">
        {history.map((record) => (
          <li key={record.memberId} className="relative mb-5 ml-6 rounded-3xl border border-navy-100 bg-white p-5 shadow-card">
            <span className="absolute -left-[1.95rem] top-6 h-3 w-3 rounded-full bg-saffron ring-4 ring-navy-50" />
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-600">{record.establishmentCode}</p>
                <h2 className="mt-1 font-display text-xl font-semibold text-navy-950">{record.establishmentName}</h2>
                <p className="mt-1 break-all text-sm text-navy-700">{record.memberId}</p>
              </div>
              <StatusBadge status={record.transferStatus === "transferred" ? "completed" : record.transferStatus} />
            </div>
            <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-3">
              <div><dt className="text-navy-600">Joined</dt><dd className="font-semibold">{record.dateOfJoining}</dd></div>
              <div><dt className="text-navy-600">Exit</dt><dd className="font-semibold">{record.dateOfExit ?? "Currently employed"}</dd></div>
              <div><dt className="text-navy-600">Pensionable service</dt><dd className="font-semibold">{serviceDuration(record.pensionableServiceMonths)}</dd></div>
            </dl>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href={`/member/passbook?memberId=${record.memberId}`} className="btn-ghost">View passbook</Link>
              {record.transferStatus === "eligible" ? <Link href={`/member/transfer?source=${record.memberId}`} className="btn-primary">Transfer this service</Link> : null}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
