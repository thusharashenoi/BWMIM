"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MockOtp, StatusBadge, StepIndicator } from "@/components/member/workflow-primitives";
import { AlertBanner } from "@/components/ui/alert";
import { Breadcrumbs, PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";
import type { TransferRecord } from "@/types";

const steps = ["Select accounts", "Verify details", "Review & OTP", "Acknowledgement"];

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
      setError("Select different previous and current member IDs.");
      return;
    }
    setError("");
    setStep((value) => Math.min(value + 1, 2));
  };

  const submit = () => {
    if (!accepted) {
      setError("Accept the declaration before OTP verification.");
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
        { id: `te-${stamp}`, date, title: "Transfer request submitted", description: "Form 13 request received for verification.", status: "submitted" },
        { id: `te-${stamp + 1}`, date, title: "Under review", description: "Service and employer details are being verified.", status: "under-review" },
      ],
    };
    submitTransfer(record);
    setSubmitted(record);
    setStep(3);
  };

  if (activeTransfer && !submitted && step === 0) {
    return (
      <div>
        <Breadcrumbs items={[{ href: "/member/online-services", label: "Online Services" }, { label: "Transfer PF account" }]} />
        <PageHeader title={t("member.pages.transferTitle")} description="A transfer request is already active for this session." />
        <Surface>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div><p className="font-semibold text-navy-950">{activeTransfer.acknowledgementNumber}</p><p className="text-sm text-navy-700">Submitted {activeTransfer.submittedOn}</p></div>
            <StatusBadge status={activeTransfer.status} />
          </div>
          <p className="mt-4 text-sm text-navy-700">From {activeTransfer.sourceMemberId} to {activeTransfer.destinationMemberId}</p>
          <ol className="mt-4 grid gap-2">
            {activeTransfer.events.map((event) => (
              <li key={event.id} className="border-l-2 border-navy-200 pl-3 text-sm">
                <strong>{event.title}</strong>
                <span className="block text-navy-600">{event.date} · {event.description}</span>
              </li>
            ))}
          </ol>
          <Link href="/member/service-history" className="btn-ghost mt-5">View service history</Link>
        </Surface>
      </div>
    );
  }

  return (
    <div>
      <Breadcrumbs items={[{ href: "/member/online-services", label: "Online Services" }, { label: "Transfer PF account" }]} />
      <PageHeader title={t("member.pages.transferTitle")} description="Move your previous PF service and balance to the current member ID using a mock Form 13 request." />
      <AlertBanner tone="info" title="Before you continue" className="mb-6">Name, date of birth and Aadhaar should match across both employments. This prototype stores no real submission.</AlertBanner>
      <StepIndicator steps={steps} current={step} />

      {step === 0 ? (
        <Surface>
          <div className="grid gap-5 md:grid-cols-2">
            <label><span className="label">Previous member ID</span><select className="input" value={source} onChange={(event) => setSource(event.target.value)}><option value="">Select previous employment</option>{previousAccounts.map((account) => <option key={account.memberId} value={account.memberId}>{account.establishmentName} — {account.memberId}</option>)}</select></label>
            <label><span className="label">Current member ID</span><select className="input" value={destination} onChange={(event) => setDestination(event.target.value)}><option value="">Select current employment</option>{currentAccounts.map((account) => <option key={account.memberId} value={account.memberId}>{account.establishmentName} — {account.memberId}</option>)}</select></label>
          </div>
          {error ? <p role="alert" className="mt-3 text-sm text-rose-700">{error}</p> : null}
          <button type="button" className="btn-primary mt-6" onClick={next}>Continue</button>
        </Surface>
      ) : null}

      {step === 1 ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold text-navy-950">Verify employment and personal details</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {[sourceAccount, destinationAccount].map((account) => account ? <div key={account.memberId} className="rounded-2xl bg-navy-50 p-4"><p className="font-semibold">{account.establishmentName}</p><p className="mt-1 break-all text-sm text-navy-700">{account.memberId}</p><p className="mt-2 text-sm">Joined {account.dateOfJoining}{account.dateOfExit ? ` · Exited ${account.dateOfExit}` : " · Active"}</p></div> : null)}
          </div>
          <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-3"><div><dt className="text-navy-600">Member name</dt><dd className="font-semibold">{session.profile.name}</dd></div><div><dt className="text-navy-600">Date of birth</dt><dd className="font-semibold">{session.profile.dateOfBirth}</dd></div><div><dt className="text-navy-600">Aadhaar</dt><dd className="font-semibold">{session.profile.aadhaar}</dd></div></dl>
          <label className="mt-5 block"><span className="label">Attestation</span><select className="input max-w-md" value={attestation} onChange={(event) => setAttestation(event.target.value as TransferRecord["attestation"])}><option value="present-employer">Present employer</option><option value="previous-employer">Previous employer</option></select></label>
          <div className="mt-6 flex gap-2"><button type="button" className="btn-ghost" onClick={() => setStep(0)}>Back</button><button type="button" className="btn-primary" onClick={next}>Details are correct</button></div>
        </Surface>
      ) : null}

      {step === 2 ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold text-navy-950">Review and authorize</h2>
          <p className="mt-3 text-sm text-navy-700">Transfer from <strong>{sourceAccount?.establishmentName}</strong> to <strong>{destinationAccount?.establishmentName}</strong>. Attestation: {attestation.replace("-", " ")}.</p>
          <label className="mt-5 flex items-start gap-3 rounded-2xl border border-navy-100 p-4 text-sm"><input type="checkbox" className="mt-1" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} /><span>I declare that the employment and personal details shown above are correct and authorize this transfer request.</span></label>
          {error ? <p role="alert" className="mt-3 text-sm text-rose-700">{error}</p> : null}
          <div className="my-5"><MockOtp onVerified={submit} /></div>
          <button type="button" className="btn-ghost" onClick={() => setStep(1)}>Back</button>
        </Surface>
      ) : null}

      {step === 3 && submitted ? (
        <Surface>
          <StatusBadge status={submitted.status} />
          <h2 className="mt-4 font-display text-2xl font-semibold text-navy-950">Transfer request received</h2>
          <p className="mt-2 text-navy-700">Acknowledgement: <strong>{submitted.acknowledgementNumber}</strong></p>
          <p className="mt-1 text-sm text-navy-600">Submitted {submitted.submittedOn}. Keep this number to track the request.</p>
          <div className="mt-6 flex flex-wrap gap-2"><Link href="/member/service-history" className="btn-primary">View service history</Link><Link href="/member/online-services" className="btn-ghost">Back to services</Link></div>
        </Surface>
      ) : null}
    </div>
  );
}
