"use client";

import Link from "next/link";
import { StatusBadge } from "@/components/member/workflow-primitives";
import { Breadcrumbs, PageHeader } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";

export default function ServiceHistoryPage() {
  const { session } = useAuth();
  const t = useT();
  if (!session) return null;
  const serviceDuration = (months: number) => {
    const years = Math.floor(months / 12);
    const remainder = months % 12;
    if (years && remainder) {
      const key = years === 1
        ? (remainder === 1 ? "yearMonth" : "yearMonths")
        : (remainder === 1 ? "yearsMonth" : "yearsMonths");
      return t(`screens.serviceHistory.duration.${key}`, { years, months: remainder });
    }
    return years
      ? t(years === 1 ? "screens.serviceHistory.duration.years" : "screens.serviceHistory.duration.yearsPlural", { count: years })
      : t(remainder === 1 ? "screens.serviceHistory.duration.months" : "screens.serviceHistory.duration.monthsPlural", { count: remainder });
  };
  const history = session.serviceHistory ?? [];
  const totalMonths = history.reduce((sum, record) => sum + record.pensionableServiceMonths, 0);

  return (
    <div>
      <Breadcrumbs items={[{ href: "/member/online-services", label: t("member.onlineServices") }, { label: t("member.pages.serviceHistoryTitle") }]} />
      <PageHeader
        title={t("member.pages.serviceHistoryTitle")}
        description={t("screens.serviceHistory.description")}
        actions={<Link href="/member/transfer" className="btn-primary">{t("screens.serviceHistory.startTransfer")}</Link>}
      />
      <div className="mb-6 rounded-3xl bg-navy-950 p-6 text-white">
        <p className="text-sm text-white/70">{t("screens.serviceHistory.totalService")}</p>
        <p className="mt-1 font-display text-3xl font-semibold">{serviceDuration(totalMonths)}</p>
        <p className="mt-2 text-xs text-white/65">{t("screens.serviceHistory.consolidationNote")}</p>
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
              <div><dt className="text-navy-600">{t("screens.serviceHistory.joined")}</dt><dd className="font-semibold">{record.dateOfJoining}</dd></div>
              <div><dt className="text-navy-600">{t("screens.serviceHistory.exit")}</dt><dd className="font-semibold">{record.dateOfExit ?? t("screens.serviceHistory.currentlyEmployed")}</dd></div>
              <div><dt className="text-navy-600">{t("screens.serviceHistory.pensionableService")}</dt><dd className="font-semibold">{serviceDuration(record.pensionableServiceMonths)}</dd></div>
            </dl>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href={`/member/passbook?memberId=${record.memberId}`} className="btn-ghost">{t("screens.serviceHistory.viewPassbook")}</Link>
              {record.transferStatus === "eligible" ? <Link href={`/member/transfer?source=${record.memberId}`} className="btn-primary">{t("screens.serviceHistory.transferService")}</Link> : null}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
