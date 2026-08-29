"use client";

import Link from "next/link";
import { useState } from "react";
import { DocumentMetadataSelector, MockOtp, StatusBadge, StepIndicator } from "@/components/member/workflow-primitives";
import { AlertBanner } from "@/components/ui/alert";
import { Breadcrumbs, PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";
import type { CertificateSurrenderRecord, DocumentMetadata } from "@/types";

const steps = ["Select certificate", "Employment & documents", "Review & OTP", "Acknowledgement"];

export default function SchemeCertificatePage() {
  const { session, submitCertificateSurrender } = useAuth();
  const t = useT();
  const [step, setStep] = useState(0);
  const [certificateId, setCertificateId] = useState("");
  const [destination, setDestination] = useState("");
  const [documents, setDocuments] = useState<DocumentMetadata[]>([]);
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState<CertificateSurrenderRecord | null>(null);
  if (!session) return null;

  const certificates = session.schemeCertificates ?? [];
  const selected = certificates.find((item) => item.id === certificateId);
  const currentAccounts = session.accounts.filter((item) => item.isCurrent);

  const next = () => {
    if (step === 0 && !certificateId) return setError("Select an active scheme certificate.");
    if (step === 1 && !destination) return setError("Select the current member ID.");
    setError("");
    setStep((value) => Math.min(value + 1, 2));
  };

  const submit = () => {
    if (!accepted) return setError("Accept the declaration before OTP verification.");
    const stamp = Date.now();
    const date = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    const record: CertificateSurrenderRecord = {
      id: `CSR-${String(stamp).slice(-8)}`,
      acknowledgementNumber: `ACK-CSR-${String(stamp).slice(-10)}`,
      certificateId,
      destinationMemberId: destination,
      status: "under-review",
      submittedOn: date,
      lastUpdated: date,
      documents,
      events: [
        { id: `se-${stamp}`, date, title: "Surrender request submitted", description: "Certificate and employment details received.", status: "submitted" },
        { id: `se-${stamp + 1}`, date, title: "Verification started", description: "Pensionable service is being linked to current employment.", status: "under-review" },
      ],
    };
    submitCertificateSurrender(record);
    setSubmitted(record);
    setStep(3);
  };

  return (
    <div>
      <Breadcrumbs items={[{ href: "/member/online-services", label: "Online Services" }, { label: "Scheme certificate" }]} />
      <PageHeader title={t("member.pages.certificateTitle")} description="View EPS certificate inventory and surrender an active certificate to add past pensionable service to current employment." />
      <AlertBanner tone="info" title="What surrender does" className="mb-6">Surrendering does not make a cash payment. It links certified EPS service to your current member ID for future pension eligibility.</AlertBanner>
      <StepIndicator steps={steps} current={step} />

      {step === 0 ? (
        <div className="grid gap-4">
          {certificates.map((certificate) => (
            <button
              type="button"
              key={certificate.id}
              disabled={certificate.status !== "active"}
              onClick={() => { setCertificateId(certificate.id); setError(""); }}
              className={`rounded-3xl border bg-white p-5 text-left shadow-card ${certificateId === certificate.id ? "border-navy-700 ring-2 ring-navy-100" : "border-navy-100"}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs uppercase tracking-wider text-navy-600">EPS scheme certificate</p><h2 className="mt-1 font-semibold text-navy-950">{certificate.certificateNumber}</h2></div><StatusBadge status={certificate.status === "active" ? "approved" : "under-review"} /></div>
              <p className="mt-3 text-sm text-navy-700">Issued {certificate.issuedOn} · {certificate.pensionableServiceMonths} months pensionable service</p>
            </button>
          ))}
          {error ? <p role="alert" className="text-sm text-rose-700">{error}</p> : null}
          <button type="button" className="btn-primary w-fit" onClick={next}>Continue</button>
        </div>
      ) : null}

      {step === 1 ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold text-navy-950">Current pension context</h2>
          <label className="mt-5 block"><span className="label">Add service to current member ID</span><select className="input" value={destination} onChange={(event) => setDestination(event.target.value)}><option value="">Select current employment</option>{currentAccounts.map((account) => <option key={account.memberId} value={account.memberId}>{account.establishmentName} — {account.memberId}</option>)}</select></label>
          <div className="mt-5 rounded-2xl bg-navy-50 p-4 text-sm text-navy-700"><strong>Checklist:</strong> scheme certificate details, current employment, Aadhaar-linked mobile and optional supporting letter. The original certificate may be requested during verification.</div>
          <div className="mt-5"><DocumentMetadataSelector category="Supporting employment document (optional)" onAdd={(document) => setDocuments((items) => [...items, document])} /></div>
          {documents.map((document) => <p key={document.id} className="mt-2 text-sm text-navy-700">Added: {document.name} ({Math.ceil(document.size / 1024)} KB)</p>)}
          {error ? <p role="alert" className="mt-3 text-sm text-rose-700">{error}</p> : null}
          <div className="mt-6 flex gap-2"><button type="button" className="btn-ghost" onClick={() => setStep(0)}>Back</button><button type="button" className="btn-primary" onClick={next}>Continue</button></div>
        </Surface>
      ) : null}

      {step === 2 ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold text-navy-950">Review surrender request</h2>
          <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2"><div><dt className="text-navy-600">Certificate</dt><dd className="font-semibold">{selected?.certificateNumber}</dd></div><div><dt className="text-navy-600">Certified service</dt><dd className="font-semibold">{selected?.pensionableServiceMonths} months</dd></div><div><dt className="text-navy-600">Destination member ID</dt><dd className="break-all font-semibold">{destination}</dd></div><div><dt className="text-navy-600">Supporting documents</dt><dd className="font-semibold">{documents.length || "None"}</dd></div></dl>
          <label className="mt-5 flex items-start gap-3 rounded-2xl border border-navy-100 p-4 text-sm"><input type="checkbox" className="mt-1" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} /><span>I request EPFO to surrender this certificate and link its pensionable service to the selected employment.</span></label>
          {error ? <p role="alert" className="mt-3 text-sm text-rose-700">{error}</p> : null}
          <div className="my-5"><MockOtp onVerified={submit} /></div>
          <button type="button" className="btn-ghost" onClick={() => setStep(1)}>Back</button>
        </Surface>
      ) : null}

      {step === 3 && submitted ? (
        <Surface>
          <StatusBadge status={submitted.status} />
          <h2 className="mt-4 font-display text-2xl font-semibold text-navy-950">Surrender request received</h2>
          <p className="mt-2 text-navy-700">Acknowledgement: <strong>{submitted.acknowledgementNumber}</strong></p>
          <p className="mt-1 text-sm text-navy-600">Submitted {submitted.submittedOn}. Certificate verification is now in progress.</p>
          <div className="mt-6 flex flex-wrap gap-2"><button type="button" className="btn-primary" onClick={() => window.print()}>Print acknowledgement</button><Link href="/member/online-services" className="btn-ghost">Back to services</Link></div>
        </Surface>
      ) : null}

      {(session.certificateSurrenders ?? []).length > 0 && step !== 3 ? (
        <Surface className="mt-8">
          <h2 className="font-display text-xl font-semibold text-navy-950">Surrender status</h2>
          <div className="mt-4 grid gap-4">
            {(session.certificateSurrenders ?? []).map((record) => (
              <div key={record.id} className="rounded-2xl bg-navy-50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div><p className="font-semibold">{record.acknowledgementNumber}</p><p className="text-sm text-navy-600">Submitted {record.submittedOn}</p></div>
                  <StatusBadge status={record.status} />
                </div>
                <ol className="mt-4 grid gap-2">
                  {record.events.map((event) => <li key={event.id} className="border-l-2 border-navy-200 pl-3 text-sm"><strong>{event.title}</strong><span className="block text-navy-600">{event.date} · {event.description}</span></li>)}
                </ol>
              </div>
            ))}
          </div>
        </Surface>
      ) : null}
    </div>
  );
}
