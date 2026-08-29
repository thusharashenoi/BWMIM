"use client";

import Link from "next/link";
import { PassbookLitePanel } from "@/components/member/passbook-lite-panel";
import { StatusBadge } from "@/components/member/workflow-primitives";
import { PageHeader, Surface } from "@/components/ui/page-header";
import { MemberIdSelect, useSelectedAccount } from "@/components/member/member-id-select";
import { useAuth } from "@/lib/auth/auth-context";
import {
  memberServices,
  serviceDescriptionKey,
  serviceTitleKey,
} from "@/lib/data/member-services";
import { useT } from "@/lib/i18n/locale-context";
import { localizeSeed } from "@/lib/i18n/seed-text";
import { formatInr } from "@/lib/utils";
import type { KycStatus, WorkflowStatus } from "@/types";

const kycTone: Record<KycStatus, string> = {
  verified: "bg-emerald-50 text-emerald-800",
  pending: "bg-amber-50 text-amber-900",
  rejected: "bg-rose-50 text-rose-800",
};

export default function MemberDashboardPage() {
  const { session } = useAuth();
  const t = useT();
  const account = useSelectedAccount();
  if (!session || !account) return null;

  const total = account.employeeShare + account.employerShare + account.pensionShare + account.interest;
  const draftClaims = session.claims.filter((claim) => claim.status === "draft");
  const actionClaims = session.claims.filter((claim) => claim.status === "action-required");
  const unresolvedGrievances = (session.grievances ?? []).filter((item) => !["resolved", "closed"].includes(item.status));
  const eligibleTransfer = (session.serviceHistory ?? []).find((item) => item.transferStatus === "eligible");
  const pendingKyc = Object.entries(session.kyc).filter(([, status]) => status !== "verified");
  const pendingTasks = [
    ...pendingKyc.map(([name, status]) => ({
      title: t("screens.dashboard.tasks.kycStatus", {
        document: name.toUpperCase(),
        status: t(`screens.kyc.${status}`),
      }),
      detail: t("screens.dashboard.tasks.reviewVerification"),
      href: "/member/profile/kyc",
    })),
    ...(session.nomination?.status !== "e-signed" ? [{
      title: session.nomination?.status === "draft"
        ? t("screens.dashboard.tasks.finishNomination")
        : t("screens.dashboard.tasks.completeNomination"),
      detail: session.nomination?.lastUpdated
        ? t("screens.dashboard.tasks.draftUpdated", { date: session.nomination.lastUpdated })
        : t("screens.dashboard.tasks.protectFamily"),
      href: "/member/nomination",
    }] : []),
    ...draftClaims.map((claim) => ({
      title: t("screens.dashboard.tasks.resumeClaim", { claim: localizeSeed(t, claim.title) }),
      detail: t("screens.dashboard.tasks.draftSaved", { date: claim.lastUpdated }),
      href: claim.type === "form-13" ? "/member/transfer" : `/member/claims/${claim.type}`,
    })),
    ...actionClaims.map((claim) => ({
      title: t("screens.dashboard.tasks.actionRequired", { id: claim.id }),
      detail: localizeSeed(t, claim.title),
      href: `/member/claims/track?claim=${claim.id}`,
    })),
    ...(eligibleTransfer ? [{
      title: t("screens.dashboard.tasks.transferService"),
      detail: t("screens.dashboard.tasks.eligibleTransfer", { employer: eligibleTransfer.establishmentName }),
      href: "/member/transfer",
    }] : []),
  ];
  const activity = [
    ...session.claims.map((item) => ({ id: `claim-${item.id}`, title: localizeSeed(t, item.title), date: item.lastUpdated, status: item.status, href: `/member/claims/track?claim=${item.id}` })),
    ...(session.grievances ?? []).map((item) => ({ id: `grievance-${item.id}`, title: localizeSeed(t, item.subject), date: item.updatedOn, status: item.status, href: `/member/grievance?case=${encodeURIComponent(item.id)}` })),
    ...(session.transfers ?? []).map((item) => ({ id: `transfer-${item.id}`, title: t("screens.dashboard.activity.transfer", { number: item.acknowledgementNumber }), date: item.lastUpdated, status: item.status, href: "/member/transfer" })),
    ...(session.certificateSurrenders ?? []).map((item) => ({ id: `certificate-${item.id}`, title: t("screens.dashboard.activity.certificateSurrender", { number: item.acknowledgementNumber }), date: item.lastUpdated, status: item.status, href: "/member/scheme-certificate" })),
  ].sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).slice(0, 5);
  const notifications = (session.alerts ?? []).filter((alert) => !alert.read).slice(0, 3);
  const latestClaim = session.claims[0];
  const latestGrievance = (session.grievances ?? [])[0];
  const latestTransfer = (session.transfers ?? [])[0];
  const activeCertificate = (session.schemeCertificates ?? [])[0];
  const shortcuts = ["passbook-lite", "passbook", "claims", "grievances"]
    .map((id) => memberServices.find((service) => service.id === id))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));
  const initials = session.name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

  return (
    <div>
      <PageHeader
        eyebrow={t("screens.dashboard.uan", { uan: session.uan })}
        title={t("member.pages.dashboardTitle", { name: session.name })}
        description={t("member.pages.dashboardDescription")}
        actions={
          <div className="flex flex-wrap gap-2">
            <Link href="/member/profile/uan-card" className="btn-primary">{t("member.uanCard")}</Link>
            <Link href="/member/profile" className="btn-ghost">{t("member.manageProfile")}</Link>
          </div>
        }
      />

      <Surface className="mb-6">
        <div className="grid gap-5 lg:grid-cols-[auto_1fr_auto] lg:items-center">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-navy-900 font-display text-xl font-semibold text-white" aria-hidden>
            {initials}
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy-950">{session.name}</h2>
            <p className="mt-1 text-sm text-navy-700">
              {t("screens.dashboard.profileSummary", {
                gender: t(`screens.profile.personal.${session.profile.gender.toLowerCase()}`),
                dob: new Date(`${session.profile.dateOfBirth}T00:00:00`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
                lastLogin: session.lastLogin,
              })}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label={t("screens.dashboard.kycStatus")}>
              {(Object.entries(session.kyc) as [string, KycStatus][]).map(([label, status]) => (
                <li key={label} className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${kycTone[status]}`}>
                  {t("screens.dashboard.kycItem", { document: label, status: t(`screens.kyc.${status}`) })}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-navy-50 px-4 py-3">
            <p className="text-xs uppercase tracking-wider text-navy-600">{t("screens.dashboard.selectedCorpus")}</p>
            <p className="font-display text-2xl font-semibold">{formatInr(total)}</p>
            <p className="mt-1 max-w-xs text-xs text-navy-600">{account.establishmentName}</p>
          </div>
        </div>
      </Surface>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <PassbookLitePanel compact />
        <Surface>
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.common.pendingTasks")}</h2>
            <span className="rounded-full bg-navy-50 px-2.5 py-1 text-xs font-semibold">{pendingTasks.length}</span>
          </div>
          <div className="mt-4"><MemberIdSelect /></div>
          {pendingTasks.length ? (
            <ul className="mt-4 grid gap-3">
              {pendingTasks.slice(0, 4).map((task) => (
                <li key={`${task.href}-${task.title}`}>
                  <Link href={task.href} className="block rounded-xl border border-navy-100 p-3 hover:bg-navy-50">
                    <strong className="text-sm">{task.title}</strong>
                    <span className="mt-1 block text-xs text-navy-600">{task.detail}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-emerald-800">{t("screens.dashboard.tasks.none")}</p>
          )}
        </Surface>
      </div>

      <section className="mt-6" aria-labelledby="service-shortcuts">
        <h2 id="service-shortcuts" className="font-display text-2xl font-semibold text-navy-950">{t("screens.dashboard.serviceShortcuts")}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {shortcuts.map((service) => (
            <Link key={service.id} href={service.href} className="rounded-2xl border border-navy-100 bg-white p-4 shadow-sm hover:shadow-lift">
              <strong>{t(serviceTitleKey(service.id))}</strong>
              <span className="mt-1 block text-sm text-navy-600">{t(serviceDescriptionKey(service.id))}</span>
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Surface>
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.dashboard.activity.title")}</h2>
            <Link href="/member/online-services" className="text-sm font-semibold">{t("screens.dashboard.activity.allServices")}</Link>
          </div>
          <ul className="mt-4 divide-y divide-navy-100">
            {activity.map((item) => (
              <li key={item.id} className="py-3 first:pt-0">
                <Link href={item.href} className="flex items-start justify-between gap-3">
                  <span>
                    <strong className="block text-sm">{item.title}</strong>
                    <span className="text-xs text-navy-600">{t("screens.dashboard.activity.updated", { date: item.date })}</span>
                  </span>
                  <StatusBadge status={item.status} />
                </Link>
              </li>
            ))}
          </ul>
        </Surface>
        <Surface>
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.dashboard.alerts.title")}</h2>
            <Link href="/member/alerts" className="text-sm font-semibold">{t("screens.dashboard.alerts.openInbox")}</Link>
          </div>
          {notifications.length ? (
            <ul className="mt-4 grid gap-3">
              {notifications.map((alert) => (
                <li key={alert.id}>
                  <Link href={alert.href ?? "/member/alerts"} className="block rounded-xl bg-navy-50 p-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-navy-600">{t("screens.dashboard.alerts.categoryPriority", { category: t(`screens.alerts.categories.${alert.category}`), priority: t(`screens.alerts.priorities.${alert.priority}`) })}</span>
                    <strong className="mt-1 block text-sm">{localizeSeed(t, alert.title)}</strong>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-navy-600">{t("screens.dashboard.alerts.caughtUp")}</p>
          )}
        </Surface>
      </div>

      <Surface className="mt-6">
        <h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.dashboard.requestStatus.title")}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatusSummary label={t("screens.dashboard.requestStatus.latestClaim")} title={latestClaim?.id ?? t("screens.dashboard.requestStatus.noClaims")} status={latestClaim?.status} href={latestClaim ? `/member/claims/track?claim=${latestClaim.id}` : "/member/claims"} />
          <StatusSummary label={t("screens.dashboard.requestStatus.openGrievance")} title={latestGrievance?.registrationNumber ?? t("screens.dashboard.requestStatus.noGrievances")} status={latestGrievance?.status} href={latestGrievance ? `/member/grievance?case=${encodeURIComponent(latestGrievance.id)}` : "/member/grievance"} note={unresolvedGrievances.length ? t("screens.dashboard.requestStatus.awaitingResolution", { count: unresolvedGrievances.length }) : undefined} />
          <StatusSummary label={t("screens.dashboard.requestStatus.latestTransfer")} title={latestTransfer?.acknowledgementNumber ?? (eligibleTransfer ? t("screens.dashboard.requestStatus.eligible") : t("screens.dashboard.requestStatus.notNeeded"))} status={latestTransfer?.status ?? (eligibleTransfer ? "action-required" : undefined)} href="/member/transfer" />
          <StatusSummary label={t("member.pages.certificateTitle")} title={activeCertificate?.certificateNumber ?? t("screens.dashboard.requestStatus.noCertificate")} status={activeCertificate?.status} href="/member/scheme-certificate" />
        </div>
      </Surface>
    </div>
  );
}

function StatusSummary({ label, title, status, href, note }: { label: string; title: string; status?: WorkflowStatus | string; href: string; note?: string }) {
  return (
    <Link href={href} className="rounded-2xl border border-navy-100 p-4 hover:bg-navy-50">
      <span className="text-xs font-semibold uppercase tracking-wider text-navy-600">{label}</span>
      <strong className="mt-2 block break-words text-sm">{title}</strong>
      {status ? <span className="mt-3 block"><StatusBadge status={status} /></span> : null}
      {note ? <span className="mt-2 block text-xs text-navy-600">{note}</span> : null}
    </Link>
  );
}
