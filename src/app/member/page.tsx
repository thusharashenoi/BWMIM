"use client";

import Link from "next/link";
import { StatusBadge } from "@/components/member/workflow-primitives";
import { PageHeader, Surface } from "@/components/ui/page-header";
import { MemberIdSelect, useSelectedAccount } from "@/components/member/member-id-select";
import { useAuth } from "@/lib/auth/auth-context";
import { memberServices } from "@/lib/data/member-services";
import { useT } from "@/lib/i18n/locale-context";
import { formatInr } from "@/lib/utils";
import type { WorkflowStatus } from "@/types";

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
      title: `${name.toUpperCase()} KYC is ${status}`,
      detail: "Review or update your profile verification.",
      href: "/member/profile/kyc",
    })),
    ...(session.nomination?.status !== "e-signed" ? [{
      title: session.nomination?.status === "draft" ? "Finish e-Nomination e-sign" : "Complete e-Nomination",
      detail: session.nomination?.lastUpdated ? `Draft updated ${session.nomination.lastUpdated}` : "Protect your family benefit instructions.",
      href: "/member/nomination",
    }] : []),
    ...draftClaims.map((claim) => ({
      title: `Resume ${claim.title}`,
      detail: `Draft saved ${claim.lastUpdated}`,
      href: claim.type === "form-13" ? "/member/transfer" : `/member/claims/${claim.type}`,
    })),
    ...actionClaims.map((claim) => ({
      title: `Action required on ${claim.id}`,
      detail: claim.title,
      href: `/member/claims/track?claim=${claim.id}`,
    })),
    ...(eligibleTransfer ? [{
      title: "Transfer previous service",
      detail: `${eligibleTransfer.establishmentName} is eligible for transfer.`,
      href: "/member/transfer",
    }] : []),
  ];
  const activity = [
    ...session.claims.map((item) => ({ id: `claim-${item.id}`, title: item.title, date: item.lastUpdated, status: item.status, href: `/member/claims/track?claim=${item.id}` })),
    ...(session.grievances ?? []).map((item) => ({ id: `grievance-${item.id}`, title: item.subject, date: item.updatedOn, status: item.status, href: `/member/grievance?case=${encodeURIComponent(item.id)}` })),
    ...(session.transfers ?? []).map((item) => ({ id: `transfer-${item.id}`, title: `Transfer ${item.acknowledgementNumber}`, date: item.lastUpdated, status: item.status, href: "/member/transfer" })),
    ...(session.certificateSurrenders ?? []).map((item) => ({ id: `certificate-${item.id}`, title: `Certificate surrender ${item.acknowledgementNumber}`, date: item.lastUpdated, status: item.status, href: "/member/scheme-certificate" })),
  ].sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).slice(0, 5);
  const notifications = (session.alerts ?? []).filter((alert) => !alert.read).slice(0, 3);
  const latestClaim = session.claims[0];
  const latestGrievance = (session.grievances ?? [])[0];
  const latestTransfer = (session.transfers ?? [])[0];
  const activeCertificate = (session.schemeCertificates ?? [])[0];
  const shortcuts = ["passbook", "claims", "transfer", "grievances"]
    .map((id) => memberServices.find((service) => service.id === id))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));

  return (
    <div>
      <PageHeader
        eyebrow={`UAN ${session.uan}`}
        title={t("member.pages.dashboardTitle", { name: session.name })}
        description={t("member.pages.dashboardDescription")}
      />

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Surface>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><p className="text-xs font-semibold uppercase tracking-wider text-navy-600">Account snapshot</p><h2 className="mt-1 font-display text-2xl font-semibold text-navy-950">{formatInr(total)}</h2></div>
            <Link href="/member/passbook" className="btn-ghost">View passbook</Link>
          </div>
          <div className="mt-5"><MemberIdSelect /></div>
          <p className="mt-3 text-sm text-navy-700">
            {account.establishmentName} · Joined {account.dateOfJoining}
            {account.dateOfExit ? ` · Exited ${account.dateOfExit}` : " · In service"}
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Balance label="Employee share" value={account.employeeShare} />
            <Balance label="Employer share" value={account.employerShare} />
            <Balance label="Pension share" value={account.pensionShare} />
            <Balance label="Interest" value={account.interest} />
          </div>
        </Surface>

        <Surface>
          <div className="flex items-center justify-between gap-3"><h2 className="font-display text-xl font-semibold text-navy-950">Pending tasks</h2><span className="rounded-full bg-navy-50 px-2.5 py-1 text-xs font-semibold">{pendingTasks.length}</span></div>
          {pendingTasks.length ? <ul className="mt-4 grid gap-3">{pendingTasks.slice(0, 4).map((task) => (
            <li key={`${task.href}-${task.title}`}><Link href={task.href} className="block rounded-xl border border-navy-100 p-3 hover:bg-navy-50"><strong className="text-sm">{task.title}</strong><span className="mt-1 block text-xs text-navy-600">{task.detail}</span></Link></li>
          ))}</ul> : <p className="mt-4 text-sm text-emerald-800">You have no pending account actions.</p>}
        </Surface>
      </div>

      <section className="mt-6" aria-labelledby="service-shortcuts"><h2 id="service-shortcuts" className="font-display text-2xl font-semibold text-navy-950">Service shortcuts</h2><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{shortcuts.map((service) => (
        <Link key={service.id} href={service.href} className="rounded-2xl border border-navy-100 bg-white p-4 shadow-sm hover:shadow-lift"><strong>{service.title}</strong><span className="mt-1 block text-sm text-navy-600">{service.description}</span></Link>
      ))}</div></section>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Surface>
          <div className="flex items-center justify-between gap-3"><h2 className="font-display text-xl font-semibold text-navy-950">Recent workflow activity</h2><Link href="/member/online-services" className="text-sm font-semibold">All services</Link></div>
          <ul className="mt-4 divide-y divide-navy-100">{activity.map((item) => <li key={item.id} className="py-3 first:pt-0"><Link href={item.href} className="flex items-start justify-between gap-3"><span><strong className="block text-sm">{item.title}</strong><span className="text-xs text-navy-600">Updated {item.date}</span></span><StatusBadge status={item.status} /></Link></li>)}</ul>
        </Surface>
        <Surface>
          <div className="flex items-center justify-between gap-3"><h2 className="font-display text-xl font-semibold text-navy-950">Personalized alerts</h2><Link href="/member/alerts" className="text-sm font-semibold">Open inbox</Link></div>
          {notifications.length ? <ul className="mt-4 grid gap-3">{notifications.map((alert) => <li key={alert.id}><Link href={alert.href ?? "/member/alerts"} className="block rounded-xl bg-navy-50 p-3"><span className="text-xs font-semibold uppercase tracking-wider text-navy-600">{alert.category} · {alert.priority}</span><strong className="mt-1 block text-sm">{alert.title}</strong></Link></li>)}</ul> : <p className="mt-4 text-sm text-navy-600">You are all caught up.</p>}
        </Surface>
      </div>

      <Surface className="mt-6">
        <h2 className="font-display text-xl font-semibold text-navy-950">Request status</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatusSummary label="Latest claim" title={latestClaim?.id ?? "No claims"} status={latestClaim?.status} href={latestClaim ? `/member/claims/track?claim=${latestClaim.id}` : "/member/claims"} />
          <StatusSummary label="Open grievance" title={latestGrievance?.registrationNumber ?? "No grievances"} status={latestGrievance?.status} href={latestGrievance ? `/member/grievance?case=${encodeURIComponent(latestGrievance.id)}` : "/member/grievance"} note={unresolvedGrievances.length ? `${unresolvedGrievances.length} awaiting resolution` : undefined} />
          <StatusSummary label="Latest transfer" title={latestTransfer?.acknowledgementNumber ?? (eligibleTransfer ? "Eligible to transfer" : "No transfer needed")} status={latestTransfer?.status ?? (eligibleTransfer ? "action-required" : undefined)} href="/member/transfer" />
          <StatusSummary label="Scheme certificate" title={activeCertificate?.certificateNumber ?? "No certificate"} status={activeCertificate?.status} href="/member/scheme-certificate" />
        </div>
      </Surface>
    </div>
  );
}

function Balance({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl bg-navy-50 px-4 py-3">
      <p className="text-xs uppercase tracking-wider text-navy-600">{label}</p>
      <p className="font-display text-xl font-semibold">{formatInr(value)}</p>
    </div>
  );
}

function StatusSummary({ label, title, status, href, note }: { label: string; title: string; status?: WorkflowStatus | string; href: string; note?: string }) {
  return <Link href={href} className="rounded-2xl border border-navy-100 p-4 hover:bg-navy-50"><span className="text-xs font-semibold uppercase tracking-wider text-navy-600">{label}</span><strong className="mt-2 block break-words text-sm">{title}</strong>{status ? <span className="mt-3 block"><StatusBadge status={status} /></span> : null}{note ? <span className="mt-2 block text-xs text-navy-600">{note}</span> : null}</Link>;
}
