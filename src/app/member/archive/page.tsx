"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { EmptyState } from "@/components/member/workflow-primitives";
import { AlertBanner } from "@/components/ui/alert";
import { PageHeader, Surface } from "@/components/ui/page-header";
import { archivedLedgers } from "@/lib/data/mock-member";
import { CALENDAR_MONTHS } from "@/lib/months";
import { passbookTotals, sortPassbookEntries } from "@/lib/passbook";
import { useT } from "@/lib/i18n/locale-context";
import { localizeSeed } from "@/lib/i18n/seed-text";
import { formatInrExact } from "@/lib/utils";

export default function ArchivePage() {
  const t = useT();
  const [selectedId, setSelectedId] = useState(archivedLedgers[0]?.memberId ?? "");
  const selected = archivedLedgers.find((ledger) => ledger.memberId === selectedId) ?? archivedLedgers[0];
  const rows = useMemo(() => sortPassbookEntries(selected?.entries ?? []), [selected]);
  const totals = passbookTotals(rows);

  return (
    <div>
      <PageHeader
        title={t("member.archive")}
        description={t("screens.archive.description")}
        actions={
          <div className="flex flex-wrap gap-2">
            <Link href="/member/passbook/lite" className="btn-ghost">{t("member.passbookLite")}</Link>
            <Link href="/member/passbook" className="btn-primary">{t("screens.archive.fullPassbook")}</Link>
          </div>
        }
      />
      <AlertBanner tone="info" title={t("screens.archive.banner.title")} className="mb-6">
        {t("screens.archive.banner.body")}
      </AlertBanner>

      <div className="grid gap-6 lg:grid-cols-[minmax(16rem,0.85fr)_minmax(0,1.15fr)]">
        <Surface>
          <h2 className="font-semibold text-navy-950">{t("screens.archive.accounts")}</h2>
          <div className="mt-4 grid gap-3">
            {archivedLedgers.map((ledger) => (
              <button
                key={ledger.memberId}
                type="button"
                aria-pressed={selected?.memberId === ledger.memberId}
                onClick={() => setSelectedId(ledger.memberId)}
                className={`rounded-2xl border p-4 text-left ${selected?.memberId === ledger.memberId ? "border-navy-700 bg-navy-50" : "border-navy-100 hover:bg-navy-50"}`}
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-600">
                  {ledger.source === "legacy-pre-uan" ? t("screens.archive.preUanLegacy") : t("screens.archive.closedMemberId")}
                </p>
                <p className="mt-1 font-semibold">{ledger.establishmentName}</p>
                <p className="mt-1 break-all font-mono text-xs text-navy-700">{ledger.memberId}</p>
                <p className="mt-2 text-xs text-navy-600">{ledger.period}</p>
              </button>
            ))}
          </div>
        </Surface>

        {selected ? (
          <Surface>
            <h2 className="font-display text-xl font-semibold text-navy-950">{selected.establishmentName}</h2>
            <p className="mt-2 text-sm text-navy-700">{localizeSeed(t, selected.reason)}</p>
            {rows.length ? (
              <div className="mt-5 overflow-x-auto">
                <table className="min-w-full text-left text-sm">
                  <caption className="sr-only">{t("screens.archive.tableCaption", { employer: selected.establishmentName })}</caption>
                  <thead>
                    <tr className="border-b border-navy-100 text-xs uppercase tracking-wider text-navy-600">
                      <th scope="col" className="py-2 pr-4">{t("screens.passbook.table.wageMonth")}</th>
                      <th scope="col" className="py-2 pr-4 text-right">{t("screens.passbook.table.employee")}</th>
                      <th scope="col" className="py-2 pr-4 text-right">{t("screens.common.employer")}</th>
                      <th scope="col" className="py-2 text-right">{t("screens.passbook.table.pension")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => (
                      <tr key={`${row.year}-${row.month}`} className="border-b border-navy-50">
                        <th scope="row" className="whitespace-nowrap py-2 pr-4 font-medium">
                          {t(`screens.passbook.months.${CALENDAR_MONTHS[row.month - 1].en.toLowerCase()}`)} {row.year}
                        </th>
                        <td className="py-2 pr-4 text-right tabular-nums">{formatInrExact(row.employeeShare)}</td>
                        <td className="py-2 pr-4 text-right tabular-nums">{formatInrExact(row.employerShare)}</td>
                        <td className="py-2 text-right tabular-nums">{formatInrExact(row.pensionShare)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="font-semibold">
                      <th scope="row" className="pt-3 pr-4">{t("screens.common.total")}</th>
                      <td className="pt-3 pr-4 text-right tabular-nums">{formatInrExact(totals.employeeShare)}</td>
                      <td className="pt-3 pr-4 text-right tabular-nums">{formatInrExact(totals.employerShare)}</td>
                      <td className="pt-3 text-right tabular-nums">{formatInrExact(totals.pensionShare)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            ) : (
              <div className="mt-5"><EmptyState title={t("screens.archive.noRows")} body={t("screens.archive.noRowsBody")} /></div>
            )}
          </Surface>
        ) : null}
      </div>
    </div>
  );
}
