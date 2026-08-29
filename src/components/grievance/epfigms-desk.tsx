"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AlertBanner } from "@/components/ui/alert";
import { Surface } from "@/components/ui/page-header";
import {
  DocumentMetadataSelector,
  EmptyState,
  MockOtp,
  StatusBadge,
  StepIndicator,
} from "@/components/member/workflow-primitives";
import { useAuth } from "@/lib/auth/auth-context";
import { cn } from "@/lib/utils";
import type { DocumentMetadata, GrievanceRecord } from "@/types";

const categories: Record<string, string[]> = {
  "PF contribution & passbook": [
    "Contribution not reflected",
    "Incorrect contribution amount",
    "Passbook balance mismatch",
    "Interest not credited",
    "Employer default",
  ],
  "Final settlement / withdrawal": [
    "Claim settlement delayed",
    "Claim rejected",
    "Incorrect settlement amount",
    "Payment not received",
    "Form 19 / Form 10C issue",
  ],
  "PF advance": ["Form 31 delayed", "Advance rejected", "Eligible amount issue", "Purpose / document issue"],
  "Transfer of PF account": [
    "Transfer request delayed",
    "Transfer status not updated",
    "Previous service not linked",
    "Annexure K required",
  ],
  "Member profile & KYC": [
    "Name / date of birth correction",
    "Aadhaar linking",
    "PAN verification",
    "Bank KYC",
    "Mobile / email update",
  ],
  "Pension & EPS": [
    "Pension claim delayed",
    "Scheme certificate",
    "PPO issue",
    "Pension amount / arrears",
    "Digital life certificate",
  ],
  "Employer & service history": [
    "Date of joining / exit",
    "Member ID not linked",
    "Establishment not traceable",
    "Service history mismatch",
  ],
  "Death claim & nomination": [
    "Death claim delayed",
    "Nomination issue",
    "Legal heir / beneficiary issue",
    "EDLI benefit",
  ],
  "Technical / portal issue": ["Login / OTP issue", "Online service unavailable", "Incorrect portal data", "Other technical issue"],
};

const steps = ["Grievance", "Documents", "Review", "Verify"];
const pendingStatuses = new Set(["registered", "under-examination"]);

function officeFor(memberId: string) {
  if (memberId.startsWith("MH")) return "Regional Office, Bandra";
  if (memberId.startsWith("DL")) return "Regional Office, Delhi South";
  return "Concerned EPFO Regional Office";
}

function today() {
  return new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function metadataFromFiles(files: FileList | null, category: string): DocumentMetadata[] {
  return Array.from(files ?? []).map((file, index) => ({
    id: `doc-${Date.now()}-${index}`,
    name: file.name,
    category,
    size: file.size,
    mimeType: file.type || "application/octet-stream",
    addedOn: new Date().toISOString(),
  }));
}

export function EpfigmsDesk() {
  const {
    session,
    submitGrievance,
    sendGrievanceReminder,
    addGrievanceDocuments,
    submitGrievanceFeedback,
  } = useAuth();
  const [view, setView] = useState<"history" | "new" | "detail">("history");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [step, setStep] = useState(0);
  const [memberId, setMemberId] = useState(session?.selectedMemberId ?? "");
  const [category, setCategory] = useState(Object.keys(categories)[0]);
  const [subcategory, setSubcategory] = useState(categories[Object.keys(categories)[0]][0]);
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [relatedType, setRelatedType] = useState<GrievanceRecord["relatedType"] | "">("");
  const [relatedReference, setRelatedReference] = useState("");
  const [documents, setDocuments] = useState<DocumentMetadata[]>([]);
  const [declaration, setDeclaration] = useState(false);
  const [receipt, setReceipt] = useState<GrievanceRecord | null>(null);
  const [reminderRemarks, setReminderRemarks] = useState("");
  const [additionalDocs, setAdditionalDocs] = useState<DocumentMetadata[]>([]);
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!session) return;
    setMemberId((current) =>
      session.accounts.some((account) => account.memberId === current) ? current : session.selectedMemberId,
    );
    const requestedCase = new URLSearchParams(window.location.search).get("case");
    if (requestedCase && (session.grievances ?? []).some((item) => item.id === requestedCase)) {
      setSelectedId(requestedCase);
      setView("detail");
    }
  }, [session]);

  const grievances = session?.grievances ?? [];
  const selected = grievances.find((item) => item.id === selectedId) ?? receipt;
  const account = session?.accounts.find((item) => item.memberId === memberId);
  const relatedOptions = useMemo(() => {
    if (!session || !relatedType) return [];
    if (relatedType === "claim") return session.claims.map((item) => item.acknowledgementNumber ?? item.id);
    if (relatedType === "transfer") return (session.transfers ?? []).map((item) => item.acknowledgementNumber);
    if (relatedType === "certificate") return (session.schemeCertificates ?? []).map((item) => item.certificateNumber);
    return [];
  }, [relatedType, session]);
  const filtered = grievances.filter((item) => {
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    const haystack = `${item.registrationNumber} ${item.subject} ${item.category} ${item.office}`.toLowerCase();
    return matchesStatus && haystack.includes(query.trim().toLowerCase());
  });

  if (!session) {
    return (
      <div className="space-y-5">
        <AlertBanner tone="info" title="Sign in for the complete grievance service">
          Registration, status history, reminders, supporting documents, and closure feedback are available in your
          secure member workspace.{" "}
          <Link href="/login?next=/miscellaneous/grievance" className="font-semibold underline">
            Sign in with your UAN
          </Link>
          .
        </AlertBanner>
        <Surface>
          <h2 className="font-display text-2xl font-semibold text-navy-950">About EPFiGMS</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-navy-800/85">
            EPFiGMS routes PF member and pensioner complaints to the concerned EPFO office. A signed-in member can
            lodge and track a complaint without entering profile information again.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              ["Register", "Describe the issue and add document metadata."],
              ["Track", "See every status update on a single timeline."],
              ["Follow up", "Send eligible reminders and provide closure feedback."],
            ].map(([title, body]) => (
              <div key={title} className="rounded-2xl bg-navy-50 p-4">
                <h3 className="font-semibold text-navy-950">{title}</h3>
                <p className="mt-1 text-sm text-navy-700">{body}</p>
              </div>
            ))}
          </div>
          <Link href="/login?next=/miscellaneous/grievance" className="btn-primary mt-6">
            Continue to sign in
          </Link>
        </Surface>
      </div>
    );
  }

  const resetForm = () => {
    setStep(0);
    setMemberId(session.selectedMemberId);
    setCategory(Object.keys(categories)[0]);
    setSubcategory(categories[Object.keys(categories)[0]][0]);
    setSubject("");
    setDescription("");
    setRelatedType("");
    setRelatedReference("");
    setDocuments([]);
    setDeclaration(false);
    setReceipt(null);
  };

  const openDetail = (id: string) => {
    setSelectedId(id);
    setAdditionalDocs([]);
    setReminderRemarks("");
    setView("detail");
  };

  const submit = () => {
    const stamp = Date.now();
    const date = today();
    const serial = String(stamp).slice(-6);
    const grievance: GrievanceRecord = {
      id: `grv-${stamp}`,
      registrationNumber: `EPFIGMS/${new Date().getFullYear()}/${serial}`,
      acknowledgementNumber: `ACK-GRV-${String(new Date().getFullYear()).slice(-2)}${serial}`,
      memberId,
      category,
      subcategory,
      subject,
      description,
      office: officeFor(memberId),
      status: "registered",
      createdOn: date,
      updatedOn: date,
      relatedType: relatedType || undefined,
      relatedReference: relatedReference || undefined,
      documents,
      reminderCount: 0,
      events: [
        {
          id: `event-${stamp}`,
          date,
          title: "Grievance registered",
          description: "OTP verified. Registration and acknowledgement generated.",
          status: "submitted",
        },
        {
          id: `event-${stamp}-route`,
          date,
          title: "Automatically routed",
          description: `Assigned to ${officeFor(memberId)} using the linked member ID.`,
          status: "under-review",
        },
      ],
    };
    submitGrievance(grievance);
    setReceipt(grievance);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Grievance workspace views">
        <button
          type="button"
          className={cn(view === "history" ? "btn-primary" : "btn-ghost")}
          onClick={() => setView("history")}
        >
          My grievances
        </button>
        <button
          type="button"
          className={cn(view === "new" ? "btn-primary" : "btn-ghost")}
          onClick={() => {
            resetForm();
            setView("new");
          }}
        >
          Register grievance
        </button>
      </div>

      {view === "history" ? (
        <Surface>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold text-navy-950">Grievance history</h2>
              <p className="mt-1 text-sm text-navy-700">{grievances.length} grievance record{grievances.length === 1 ? "" : "s"}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <label>
                <span className="label">Search grievances</span>
                <input
                  type="search"
                  className="input"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Registration, subject, office"
                />
              </label>
              <label>
                <span className="label">Filter by status</span>
                <select className="input" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                  <option value="all">All statuses</option>
                  <option value="registered">Registered</option>
                  <option value="under-examination">Under examination</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>
              </label>
            </div>
          </div>
          {filtered.length ? (
            <ul className="mt-6 divide-y divide-navy-100">
              {filtered.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => openDetail(item.id)}
                    className="grid w-full gap-3 py-5 text-left hover:bg-navy-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-navy-600 sm:grid-cols-[1fr_auto]"
                    aria-label={`Open grievance ${item.registrationNumber}`}
                  >
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-wide text-navy-600">
                        {item.registrationNumber} · {item.createdOn}
                      </span>
                      <span className="mt-1 block font-semibold text-navy-950">{item.subject}</span>
                      <span className="mt-1 block text-sm text-navy-700">{item.category} · {item.office}</span>
                    </span>
                    <span className="self-start"><StatusBadge status={item.status} /></span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-6">
              <EmptyState title="No grievances found" body="Try another search or register a new grievance." />
            </div>
          )}
        </Surface>
      ) : null}

      {view === "new" ? (
        <Surface>
          <h2 className="font-display text-2xl font-semibold text-navy-950">Register a grievance</h2>
          <p className="mt-1 text-sm text-navy-700">Your verified member details are filled from this UAN session.</p>
          {receipt ? (
            <div className="mt-6">
              <AlertBanner tone="success" title="Grievance registered">
                Registration <strong>{receipt.registrationNumber}</strong> and acknowledgement{" "}
                <strong>{receipt.acknowledgementNumber}</strong> were generated. It was routed to {receipt.office}.
              </AlertBanner>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" className="btn-primary" onClick={() => openDetail(receipt.id)}>View acknowledgement</button>
                <button type="button" className="btn-ghost" onClick={() => { resetForm(); setView("new"); }}>Register another</button>
              </div>
            </div>
          ) : (
            <form
              className="mt-6"
              onSubmit={(event) => {
                event.preventDefault();
                if (step < 3) setStep(step + 1);
              }}
            >
              <StepIndicator steps={steps} current={step} />
              {step === 0 ? (
                <div className="grid gap-5">
                  <div className="grid gap-4 rounded-2xl bg-navy-50 p-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
                    <div><span className="block text-navy-600">UAN</span><strong>{session.uan}</strong></div>
                    <div><span className="block text-navy-600">Member name</span><strong>{session.profile.name}</strong></div>
                    <div><span className="block text-navy-600">Mobile</span><strong>{session.profile.mobile}</strong></div>
                    <div><span className="block text-navy-600">Email</span><strong className="break-all">{session.profile.email}</strong></div>
                  </div>
                  <label>
                    <span className="label">Linked member ID</span>
                    <select className="input" value={memberId} onChange={(event) => setMemberId(event.target.value)} required>
                      {session.accounts.map((item) => (
                        <option key={item.memberId} value={item.memberId}>
                          {item.memberId} — {item.establishmentName}{item.isCurrent ? " (current)" : ""}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
                    <strong>Auto-routed office:</strong> {officeFor(memberId)}
                    {account ? ` · ${account.establishmentName}` : ""}
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <label>
                      <span className="label">Category</span>
                      <select
                        className="input"
                        value={category}
                        onChange={(event) => {
                          setCategory(event.target.value);
                          setSubcategory(categories[event.target.value][0]);
                        }}
                      >
                        {Object.keys(categories).map((item) => <option key={item}>{item}</option>)}
                      </select>
                    </label>
                    <label>
                      <span className="label">Subcategory</span>
                      <select className="input" value={subcategory} onChange={(event) => setSubcategory(event.target.value)}>
                        {categories[category].map((item) => <option key={item}>{item}</option>)}
                      </select>
                    </label>
                  </div>
                  <label>
                    <span className="label">Subject</span>
                    <input className="input" value={subject} onChange={(event) => setSubject(event.target.value)} maxLength={120} required />
                  </label>
                  <label>
                    <span className="label">Describe your grievance</span>
                    <textarea className="input min-h-32" value={description} onChange={(event) => setDescription(event.target.value)} minLength={20} maxLength={2000} required />
                    <span className="mt-1 block text-xs text-navy-600">{description.length}/2000 characters</span>
                  </label>
                  <div className="grid gap-4 md:grid-cols-2">
                    <label>
                      <span className="label">Related application (optional)</span>
                      <select
                        className="input"
                        value={relatedType}
                        onChange={(event) => {
                          setRelatedType(event.target.value as typeof relatedType);
                          setRelatedReference("");
                        }}
                      >
                        <option value="">None</option>
                        <option value="claim">Claim</option>
                        <option value="transfer">Transfer</option>
                        <option value="certificate">Scheme certificate</option>
                        <option value="other">Other reference</option>
                      </select>
                    </label>
                    {relatedType ? (
                      <label>
                        <span className="label">Reference number</span>
                        {relatedType !== "other" && relatedOptions.length ? (
                          <select className="input" value={relatedReference} onChange={(event) => setRelatedReference(event.target.value)}>
                            <option value="">Select a reference</option>
                            {relatedOptions.map((item) => <option key={item}>{item}</option>)}
                          </select>
                        ) : (
                          <input className="input" value={relatedReference} onChange={(event) => setRelatedReference(event.target.value)} />
                        )}
                      </label>
                    ) : null}
                  </div>
                </div>
              ) : null}

              {step === 1 ? (
                <div>
                  <h3 className="font-semibold text-navy-950">Supporting documents (optional)</h3>
                  <p className="mt-1 text-sm text-navy-700">Add more than one file. This prototype stores metadata only, never file contents.</p>
                  <div className="mt-4">
                    <label className="block rounded-2xl border border-dashed border-navy-300 bg-navy-50 p-4">
                      <span className="label">Choose supporting documents</span>
                      <input
                        type="file"
                        multiple
                        className="block w-full text-sm"
                        onChange={(event) => {
                          setDocuments((current) => [...current, ...metadataFromFiles(event.target.files, "Grievance support")]);
                          event.target.value = "";
                        }}
                      />
                    </label>
                  </div>
                  <DocumentList documents={documents} onRemove={(id) => setDocuments((items) => items.filter((item) => item.id !== id))} />
                </div>
              ) : null}

              {step === 2 ? (
                <div className="space-y-5">
                  <dl className="grid gap-4 rounded-2xl bg-navy-50 p-5 sm:grid-cols-2">
                    <ReviewItem label="Member ID" value={memberId} />
                    <ReviewItem label="Routed office" value={officeFor(memberId)} />
                    <ReviewItem label="Category" value={`${category} — ${subcategory}`} />
                    <ReviewItem label="Subject" value={subject} />
                    <ReviewItem label="Related reference" value={relatedReference || "None"} />
                    <ReviewItem label="Documents" value={`${documents.length} attached`} />
                    <div className="sm:col-span-2"><ReviewItem label="Description" value={description} /></div>
                  </dl>
                  <label className="flex items-start gap-3 rounded-xl border border-navy-200 p-4">
                    <input type="checkbox" className="mt-1 size-4" checked={declaration} onChange={(event) => setDeclaration(event.target.checked)} required />
                    <span className="text-sm text-navy-800">I declare that the information is true and authorize EPFO to use it for grievance redressal.</span>
                  </label>
                </div>
              ) : null}

              {step === 3 ? (
                <div>
                  <h3 className="mb-4 font-semibold text-navy-950">Verify and submit</h3>
                  <MockOtp onVerified={submit} />
                </div>
              ) : null}

              <div className="mt-7 flex flex-wrap gap-2">
                {step > 0 ? <button type="button" className="btn-ghost" onClick={() => setStep(step - 1)}>Back</button> : null}
                {step < 3 ? <button type="submit" className="btn-primary">{step === 2 ? "Continue to OTP" : "Continue"}</button> : null}
              </div>
            </form>
          )}
        </Surface>
      ) : null}

      {view === "detail" && selected ? (
        <GrievanceDetail
          grievance={selected}
          reminderRemarks={reminderRemarks}
          setReminderRemarks={setReminderRemarks}
          additionalDocs={additionalDocs}
          setAdditionalDocs={setAdditionalDocs}
          rating={rating}
          setRating={setRating}
          feedback={feedback}
          setFeedback={setFeedback}
          onBack={() => setView("history")}
          onReminder={() => {
            sendGrievanceReminder(selected.id, reminderRemarks);
            setReminderRemarks("");
          }}
          onUpload={() => {
            addGrievanceDocuments(selected.id, additionalDocs);
            setAdditionalDocs([]);
          }}
          onFeedback={() => {
            submitGrievanceFeedback(selected.id, rating, feedback);
            setFeedback("");
          }}
        />
      ) : null}
    </div>
  );
}

function ReviewItem({ label, value }: { label: string; value: string }) {
  return <div><dt className="text-xs font-semibold uppercase tracking-wide text-navy-600">{label}</dt><dd className="mt-1 text-sm font-medium text-navy-950">{value}</dd></div>;
}

function DocumentList({ documents, onRemove }: { documents: DocumentMetadata[]; onRemove?: (id: string) => void }) {
  if (!documents.length) return <p className="mt-4 text-sm text-navy-600">No documents added.</p>;
  return (
    <ul className="mt-4 space-y-2">
      {documents.map((document) => (
        <li key={document.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-navy-100 p-3 text-sm">
          <span><strong>{document.name}</strong><span className="ml-2 text-navy-600">{Math.max(1, Math.round(document.size / 1024))} KB · metadata only</span></span>
          {onRemove ? <button type="button" className="font-semibold text-rose-700 underline" onClick={() => onRemove(document.id)}>Remove</button> : null}
        </li>
      ))}
    </ul>
  );
}

type DetailProps = {
  grievance: GrievanceRecord;
  reminderRemarks: string;
  setReminderRemarks: (value: string) => void;
  additionalDocs: DocumentMetadata[];
  setAdditionalDocs: React.Dispatch<React.SetStateAction<DocumentMetadata[]>>;
  rating: number;
  setRating: (value: number) => void;
  feedback: string;
  setFeedback: (value: string) => void;
  onBack: () => void;
  onReminder: () => void;
  onUpload: () => void;
  onFeedback: () => void;
};

function GrievanceDetail(props: DetailProps) {
  const { grievance } = props;
  const canRemind = pendingStatuses.has(grievance.status);
  const canFeedback = grievance.status === "resolved" && !grievance.feedback;
  return (
    <div className="space-y-6">
      <button type="button" className="btn-ghost" onClick={props.onBack}>← Back to history</button>
      <Surface>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-navy-600">{grievance.registrationNumber}</p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-navy-950">{grievance.subject}</h2>
            <p className="mt-2 text-sm text-navy-700">{grievance.category} · {grievance.subcategory}</p>
          </div>
          <StatusBadge status={grievance.status} />
        </div>
        <dl className="mt-6 grid gap-4 rounded-2xl bg-navy-50 p-5 sm:grid-cols-2 lg:grid-cols-4">
          <ReviewItem label="Acknowledgement" value={grievance.acknowledgementNumber ?? "—"} />
          <ReviewItem label="Member ID" value={grievance.memberId} />
          <ReviewItem label="Assigned office" value={grievance.office} />
          <ReviewItem label="Last updated" value={grievance.updatedOn} />
          {grievance.relatedReference ? <ReviewItem label="Related reference" value={grievance.relatedReference} /> : null}
        </dl>
        <p className="mt-5 whitespace-pre-wrap text-sm leading-relaxed text-navy-800">{grievance.description}</p>
      </Surface>

      <Surface>
        <h3 className="font-display text-xl font-semibold text-navy-950">Status timeline</h3>
        <ol className="mt-5 border-l-2 border-navy-200 pl-6">
          {grievance.events.map((event) => (
            <li key={event.id} className="relative pb-6 last:pb-0">
              <span className="absolute -left-[1.94rem] top-1 size-3 rounded-full bg-navy-700 ring-4 ring-white" aria-hidden="true" />
              <time className="text-xs font-semibold text-navy-600">{event.date}</time>
              <h4 className="font-semibold text-navy-950">{event.title}</h4>
              <p className="mt-1 text-sm text-navy-700">{event.description}</p>
            </li>
          ))}
        </ol>
      </Surface>

      <div className="grid gap-6 lg:grid-cols-2">
        <Surface>
          <h3 className="font-semibold text-navy-950">Send reminder</h3>
          {canRemind ? (
            <>
              <p className="mt-1 text-sm text-navy-700">This pending case is eligible for a follow-up reminder.</p>
              <label className="mt-4 block">
                <span className="label">Remarks (optional)</span>
                <textarea className="input min-h-24" value={props.reminderRemarks} onChange={(event) => props.setReminderRemarks(event.target.value)} />
              </label>
              <button type="button" className="btn-primary mt-3" onClick={props.onReminder}>Send reminder</button>
              <p className="mt-2 text-xs text-navy-600">{grievance.reminderCount ?? 0} reminder(s) sent</p>
            </>
          ) : <p className="mt-2 text-sm text-navy-700">Reminders are available only while a grievance is pending.</p>}
        </Surface>

        <Surface>
          <h3 className="font-semibold text-navy-950">Additional documents</h3>
          <p className="mt-1 text-sm text-navy-700">Only file name, type, and size are stored.</p>
          <div className="mt-4">
            <DocumentMetadataSelector
              category="additional grievance document"
              onAdd={(document) => props.setAdditionalDocs((items) => [...items, document])}
            />
          </div>
          <DocumentList documents={props.additionalDocs} onRemove={(id) => props.setAdditionalDocs((items) => items.filter((item) => item.id !== id))} />
          <button type="button" className="btn-primary mt-4" disabled={!props.additionalDocs.length} onClick={props.onUpload}>Upload metadata</button>
          {grievance.documents.length ? <p className="mt-3 text-xs text-navy-600">{grievance.documents.length} document(s) stored on this case.</p> : null}
        </Surface>
      </div>

      {canFeedback ? (
        <Surface>
          <h3 className="font-display text-xl font-semibold text-navy-950">Closure feedback</h3>
          <p className="mt-1 text-sm text-navy-700">Rate the resolution. Submitting feedback closes this grievance.</p>
          <form className="mt-5 grid max-w-xl gap-4" onSubmit={(event) => { event.preventDefault(); props.onFeedback(); }}>
            <fieldset>
              <legend className="label">Rating</legend>
              <div className="flex flex-wrap gap-3">
                {[1, 2, 3, 4, 5].map((value) => (
                  <label key={value} className="flex items-center gap-1 rounded-full border border-navy-200 px-3 py-2">
                    <input type="radio" name="rating" checked={props.rating === value} onChange={() => props.setRating(value)} />
                    <span>{value} star{value === 1 ? "" : "s"}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label>
              <span className="label">Comments</span>
              <textarea className="input min-h-24" value={props.feedback} onChange={(event) => props.setFeedback(event.target.value)} maxLength={500} required />
            </label>
            <button type="submit" className="btn-primary w-fit">Submit feedback and close</button>
          </form>
        </Surface>
      ) : null}
      {grievance.feedback ? (
        <AlertBanner tone="success" title="Feedback submitted">
          You rated this resolution {grievance.feedback.rating}/5 on {grievance.feedback.submittedOn}. “{grievance.feedback.comments}”
        </AlertBanner>
      ) : null}
    </div>
  );
}
