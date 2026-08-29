"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MockOtp, StatusBadge, StepIndicator } from "@/components/member/workflow-primitives";
import { AlertBanner } from "@/components/ui/alert";
import { Breadcrumbs, PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";
import type { TransferRecord } from "@/types";

export default function TransferPage() {
  const { session, submitTransfer } = useAuth();
  const t = useT();
  const [step, setStep] = useState(0);
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [attestation, setAttestation] = useState<TransferRecord["attestation"]>("present-employer");
  const [accepted, setAccepted] = useState(false);
  const [submitted, setSubmitted] = useState<TransferRecord | null>(null);
  const [error, setError] = useState("");
  const steps = [
    t("screens.transfer.steps.select"),
    t("screens.transfer.steps.verify"),
    t("screens.transfer.steps.review"),
    t("screens.transfer.steps.acknowledgement"),
  ];
  const eventCopy = (title: string, description: string) => {
    const eventCode = title === "Transfer request submitted" ? "submitted" : title === "Under review" ? "underReview" : title;
    const titleKey = `screens.transfer.events.${eventCode}.title`;
    const descriptionKey = `screens.transfer.events.${eventCode}.description`;
    const translatedTitle = t(titleKey);
    const translatedDescription = t(descriptionKey);
    return {
      title: translatedTitle === titleKey ? title : translatedTitle,
      description: translatedDescription === descriptionKey ? description : translatedDescription,
    };
  };

  useEffect(() => {
    if (!session) return;
    const requestedSource = new URLSearchParams(window.location.search).get("source");
    if (requestedSource && session.accounts.some((account) => !account.isCurrent && account.memberId === requestedSource)) {
      setSource(requestedSource);
    }
  }, [session]);

  if (!session) return null;

  const previousAccounts = session.accounts.filter((account) => !account.isCurrent);
  const currentAccounts = session.accounts.filter((account) => account.isCurrent);
  const sourceAccount = session.accounts.find((account) => account.memberId === source);
  const destinationAccount = session.accounts.find((account) => account.memberId === destination);
  const activeTransfer = (session.transfers ?? []).find((item) => item.status !== "completed" && item.status !== "cancelled");

  const next = () => {
    if (step === 0 && (!source || !destination || source === destination)) {
      setError(t("screens.transfer.errors.differentAccounts"));
      return;
    }
    setError("");
    setStep((value) => Math.min(value + 1, 2));
  };

  const submit = () => {
    if (!accepted) {
      setError(t("screens.transfer.errors.acceptDeclaration"));
      return;
    }
    const stamp = Date.now();
    const date = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    const record: TransferRecord = {
      id: `TRF-${String(stamp).slice(-8)}`,
      acknowledgementNumber: `ACK-TRF-${String(stamp).slice(-10)}`,
      sourceMemberId: source,
      destinationMemberId: destination,
      variant: "form-13",
      attestation,
      status: "under-review",
      submittedOn: date,
      lastUpdated: date,
      declarationAccepted: true,
      events: [
        { id: `te-${stamp}`, date, title: "submitted", description: "submitted", status: "submitted" },
        { id: `te-${stamp + 1}`, date, title: "underReview", description: "underReview", status: "under-review" },
      ],
    };
    submitTransfer(record);
    setSubmitted(record);
    setStep(3);
  };

  if (activeTransfer && !submitted && step === 0) {
    return (
      <div>
        <Breadcrumbs items={[{ href: "/member/online-services", label: t("member.onlineServices") }, { label: t("member.pages.transferTitle") }]} />
        <PageHeader title={t("member.pages.transferTitle")} description={t("screens.transfer.activeDescription")} />
        <Surface>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div><p className="font-semibold text-navy-950">{activeTransfer.acknowledgementNumber}</p><p className="text-sm text-navy-700">{t("screens.transfer.submittedOn", { date: activeTransfer.submittedOn })}</p></div>
            <StatusBadge status={activeTransfer.status} />
          </div>
          <p className="mt-4 text-sm text-navy-700">{t("screens.transfer.fromTo", { source: activeTransfer.sourceMemberId, destination: activeTransfer.destinationMemberId })}</p>
          <ol className="mt-4 grid gap-2">
            {activeTransfer.events.map((event) => (
              <li key={event.id} className="border-l-2 border-navy-200 pl-3 text-sm">
                <strong>{eventCopy(event.title, event.description).title}</strong>
                <span className="block text-navy-600">{event.date} · {eventCopy(event.title, event.description).description}</span>
              </li>
            ))}
          </ol>
          <Link href="/member/service-history" className="btn-ghost mt-5">{t("screens.transfer.viewServiceHistory")}</Link>
        </Surface>
      </div>
    );
  }

  return (
    <div>
      <Breadcrumbs items={[{ href: "/member/online-services", label: t("member.onlineServices") }, { label: t("member.pages.transferTitle") }]} />
      <PageHeader title={t("member.pages.transferTitle")} description={t("screens.transfer.description")} />
      <AlertBanner tone="info" title={t("screens.transfer.beforeContinue")} className="mb-6">{t("screens.transfer.beforeContinueBody")}</AlertBanner>
      <StepIndicator steps={steps} current={step} />

      {step === 0 ? (
        <Surface>
          <div className="grid gap-5 md:grid-cols-2">
            <label><span className="label">{t("screens.transfer.previousMemberId")}</span><select className="input" value={source} onChange={(event) => setSource(event.target.value)}><option value="">{t("screens.transfer.selectPreviousEmployment")}</option>{previousAccounts.map((account) => <option key={account.memberId} value={account.memberId}>{account.establishmentName} — {account.memberId}</option>)}</select></label>
            <label><span className="label">{t("screens.transfer.currentMemberId")}</span><select className="input" value={destination} onChange={(event) => setDestination(event.target.value)}><option value="">{t("screens.transfer.selectCurrentEmployment")}</option>{currentAccounts.map((account) => <option key={account.memberId} value={account.memberId}>{account.establishmentName} — {account.memberId}</option>)}</select></label>
          </div>
          {error ? <p role="alert" className="mt-3 text-sm text-rose-700">{error}</p> : null}
          <button type="button" className="btn-primary mt-6" onClick={next}>{t("common.continue")}</button>
        </Surface>
      ) : null}

      {step === 1 ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.transfer.verifyTitle")}</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {[sourceAccount, destinationAccount].map((account) => account ? <div key={account.memberId} className="rounded-2xl bg-navy-50 p-4"><p className="font-semibold">{account.establishmentName}</p><p className="mt-1 break-all text-sm text-navy-700">{account.memberId}</p><p className="mt-2 text-sm">{account.dateOfExit ? t("screens.transfer.joinedExited", { joined: account.dateOfJoining, exited: account.dateOfExit }) : t("screens.transfer.joinedActive", { joined: account.dateOfJoining })}</p></div> : null)}
          </div>
          <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-3"><div><dt className="text-navy-600">{t("screens.transfer.memberName")}</dt><dd className="font-semibold">{session.profile.name}</dd></div><div><dt className="text-navy-600">{t("screens.common.dob")}</dt><dd className="font-semibold">{session.profile.dateOfBirth}</dd></div><div><dt className="text-navy-600">{t("screens.transfer.aadhaar")}</dt><dd className="font-semibold">{session.profile.aadhaar}</dd></div></dl>
          <label className="mt-5 block"><span className="label">{t("screens.transfer.attestation")}</span><select className="input max-w-md" value={attestation} onChange={(event) => setAttestation(event.target.value as TransferRecord["attestation"])}><option value="present-employer">{t("screens.transfer.presentEmployer")}</option><option value="previous-employer">{t("screens.transfer.previousEmployer")}</option></select></label>
          <div className="mt-6 flex gap-2"><button type="button" className="btn-ghost" onClick={() => setStep(0)}>{t("screens.common.back")}</button><button type="button" className="btn-primary" onClick={next}>{t("screens.transfer.detailsCorrect")}</button></div>
        </Surface>
      ) : null}

      {step === 2 ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.transfer.reviewTitle")}</h2>
          <p className="mt-3 text-sm text-navy-700">{t("screens.transfer.reviewSummary", { source: sourceAccount?.establishmentName ?? "", destination: destinationAccount?.establishmentName ?? "", attestation: t(`screens.transfer.attestationOptions.${attestation}`) })}</p>
          <label className="mt-5 flex items-start gap-3 rounded-2xl border border-navy-100 p-4 text-sm"><input type="checkbox" className="mt-1" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} /><span>{t("screens.transfer.declaration")}</span></label>
          {error ? <p role="alert" className="mt-3 text-sm text-rose-700">{error}</p> : null}
          <div className="my-5"><MockOtp onVerified={submit} /></div>
          <button type="button" className="btn-ghost" onClick={() => setStep(1)}>{t("screens.common.back")}</button>
        </Surface>
      ) : null}

      {step === 3 && submitted ? (
        <Surface>
          <StatusBadge status={submitted.status} />
          <h2 className="mt-4 font-display text-2xl font-semibold text-navy-950">{t("screens.transfer.receivedTitle")}</h2>
          <p className="mt-2 text-navy-700">{t("screens.transfer.acknowledgement", { number: submitted.acknowledgementNumber })}</p>
          <p className="mt-1 text-sm text-navy-600">{t("screens.transfer.receivedBody", { date: submitted.submittedOn })}</p>
          <div className="mt-6 flex flex-wrap gap-2"><Link href="/member/service-history" className="btn-primary">{t("screens.transfer.viewServiceHistory")}</Link><Link href="/member/online-services" className="btn-ghost">{t("screens.transfer.backToServices")}</Link></div>
        </Surface>
      ) : null}
    </div>
  );
}
