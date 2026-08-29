"use client";

import Link from "next/link";
import { useState } from "react";
import { DocumentMetadataSelector, MockOtp, StatusBadge, StepIndicator } from "@/components/member/workflow-primitives";
import { AlertBanner } from "@/components/ui/alert";
import { Breadcrumbs, PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";
import type { CertificateSurrenderRecord, DocumentMetadata } from "@/types";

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
  const steps = [
    t("screens.certificate.steps.select"),
    t("screens.certificate.steps.employment"),
    t("screens.certificate.steps.review"),
    t("screens.certificate.steps.acknowledgement"),
  ];
  const eventCopy = (title: string, description: string) => {
    const eventCode = title === "Surrender request submitted" ? "submitted" : title === "Verification started" ? "verification" : title;
    const titleKey = `screens.certificate.events.${eventCode}.title`;
    const descriptionKey = `screens.certificate.events.${eventCode}.description`;
    const translatedTitle = t(titleKey);
    const translatedDescription = t(descriptionKey);
    return {
      title: translatedTitle === titleKey ? title : translatedTitle,
      description: translatedDescription === descriptionKey ? description : translatedDescription,
    };
  };
  if (!session) return null;

  const certificates = session.schemeCertificates ?? [];
  const selected = certificates.find((item) => item.id === certificateId);
  const currentAccounts = session.accounts.filter((item) => item.isCurrent);

  const next = () => {
    if (step === 0 && !certificateId) return setError(t("screens.certificate.errors.selectCertificate"));
    if (step === 1 && !destination) return setError(t("screens.certificate.errors.selectMemberId"));
    setError("");
    setStep((value) => Math.min(value + 1, 2));
  };

  const submit = () => {
    if (!accepted) return setError(t("screens.certificate.errors.acceptDeclaration"));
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
        { id: `se-${stamp}`, date, title: "submitted", description: "submitted", status: "submitted" },
        { id: `se-${stamp + 1}`, date, title: "verification", description: "verification", status: "under-review" },
      ],
    };
    submitCertificateSurrender(record);
    setSubmitted(record);
    setStep(3);
  };

  return (
    <div>
      <Breadcrumbs items={[{ href: "/member/online-services", label: t("member.onlineServices") }, { label: t("member.pages.certificateTitle") }]} />
      <PageHeader title={t("member.pages.certificateTitle")} description={t("screens.certificate.description")} />
      <AlertBanner tone="info" title={t("screens.certificate.whatSurrenderDoes")} className="mb-6">{t("screens.certificate.whatSurrenderDoesBody")}</AlertBanner>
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
              <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs uppercase tracking-wider text-navy-600">{t("screens.certificate.epsCertificate")}</p><h2 className="mt-1 font-semibold text-navy-950">{certificate.certificateNumber}</h2></div><StatusBadge status={certificate.status === "active" ? "approved" : "under-review"} /></div>
              <p className="mt-3 text-sm text-navy-700">{t("screens.certificate.issuedService", { date: certificate.issuedOn, months: certificate.pensionableServiceMonths })}</p>
            </button>
          ))}
          {error ? <p role="alert" className="text-sm text-rose-700">{error}</p> : null}
          <button type="button" className="btn-primary w-fit" onClick={next}>{t("common.continue")}</button>
        </div>
      ) : null}

      {step === 1 ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.certificate.currentPensionContext")}</h2>
          <label className="mt-5 block"><span className="label">{t("screens.certificate.addServiceToMemberId")}</span><select className="input" value={destination} onChange={(event) => setDestination(event.target.value)}><option value="">{t("screens.certificate.selectCurrentEmployment")}</option>{currentAccounts.map((account) => <option key={account.memberId} value={account.memberId}>{account.establishmentName} — {account.memberId}</option>)}</select></label>
          <div className="mt-5 rounded-2xl bg-navy-50 p-4 text-sm text-navy-700">{t("screens.certificate.checklist")}</div>
          <div className="mt-5"><DocumentMetadataSelector category="supporting-employment-optional" onAdd={(document) => setDocuments((items) => [...items, document])} /></div>
          {documents.map((document) => <p key={document.id} className="mt-2 text-sm text-navy-700">{t("screens.certificate.documentAdded", { name: document.name, size: Math.ceil(document.size / 1024) })}</p>)}
          {error ? <p role="alert" className="mt-3 text-sm text-rose-700">{error}</p> : null}
          <div className="mt-6 flex gap-2"><button type="button" className="btn-ghost" onClick={() => setStep(0)}>{t("screens.common.back")}</button><button type="button" className="btn-primary" onClick={next}>{t("common.continue")}</button></div>
        </Surface>
      ) : null}

      {step === 2 ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.certificate.reviewTitle")}</h2>
          <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2"><div><dt className="text-navy-600">{t("screens.certificate.certificate")}</dt><dd className="font-semibold">{selected?.certificateNumber}</dd></div><div><dt className="text-navy-600">{t("screens.certificate.certifiedService")}</dt><dd className="font-semibold">{t("screens.certificate.months", { count: selected?.pensionableServiceMonths ?? 0 })}</dd></div><div><dt className="text-navy-600">{t("screens.certificate.destinationMemberId")}</dt><dd className="break-all font-semibold">{destination}</dd></div><div><dt className="text-navy-600">{t("screens.certificate.supportingDocuments")}</dt><dd className="font-semibold">{documents.length || t("screens.certificate.none")}</dd></div></dl>
          <label className="mt-5 flex items-start gap-3 rounded-2xl border border-navy-100 p-4 text-sm"><input type="checkbox" className="mt-1" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} /><span>{t("screens.certificate.declaration")}</span></label>
          {error ? <p role="alert" className="mt-3 text-sm text-rose-700">{error}</p> : null}
          <div className="my-5"><MockOtp onVerified={submit} /></div>
          <button type="button" className="btn-ghost" onClick={() => setStep(1)}>{t("screens.common.back")}</button>
        </Surface>
      ) : null}

      {step === 3 && submitted ? (
        <Surface>
          <StatusBadge status={submitted.status} />
          <h2 className="mt-4 font-display text-2xl font-semibold text-navy-950">{t("screens.certificate.receivedTitle")}</h2>
          <p className="mt-2 text-navy-700">{t("screens.certificate.acknowledgement", { number: submitted.acknowledgementNumber })}</p>
          <p className="mt-1 text-sm text-navy-600">{t("screens.certificate.receivedBody", { date: submitted.submittedOn })}</p>
          <div className="mt-6 flex flex-wrap gap-2"><button type="button" className="btn-primary" onClick={() => window.print()}>{t("screens.certificate.printAcknowledgement")}</button><Link href="/member/online-services" className="btn-ghost">{t("screens.certificate.backToServices")}</Link></div>
        </Surface>
      ) : null}

      {(session.certificateSurrenders ?? []).length > 0 && step !== 3 ? (
        <Surface className="mt-8">
          <h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.certificate.statusTitle")}</h2>
          <div className="mt-4 grid gap-4">
            {(session.certificateSurrenders ?? []).map((record) => (
              <div key={record.id} className="rounded-2xl bg-navy-50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div><p className="font-semibold">{record.acknowledgementNumber}</p><p className="text-sm text-navy-600">{t("screens.certificate.submittedOn", { date: record.submittedOn })}</p></div>
                  <StatusBadge status={record.status} />
                </div>
                <ol className="mt-4 grid gap-2">
                  {record.events.map((event) => <li key={event.id} className="border-l-2 border-navy-200 pl-3 text-sm"><strong>{eventCopy(event.title, event.description).title}</strong><span className="block text-navy-600">{event.date} · {eventCopy(event.title, event.description).description}</span></li>)}
                </ol>
              </div>
            ))}
          </div>
        </Surface>
      ) : null}
    </div>
  );
}
