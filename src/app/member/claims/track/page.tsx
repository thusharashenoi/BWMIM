"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { EmptyState, StatusBadge } from "@/components/member/workflow-primitives";
import { PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";
import { formatInr } from "@/lib/utils";

export default function TrackClaimsPage() {
  const { session } = useAuth();
  const t = useT();
  const [status, setStatus] = useState("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("");

  useEffect(() => {
    setSelectedId(new URLSearchParams(window.location.search).get("claim") ?? "");
  }, []);
  const filtered = useMemo(() => {
    if (!session) return [];
    const normalized = query.trim().toLowerCase();
    return session.claims.filter((claim) =>
      (status === "all" || claim.status === status) &&
      (!normalized || `${claim.id} ${claim.acknowledgementNumber ?? ""} ${claim.title} ${claim.memberId}`.toLowerCase().includes(normalized)),
    );
  }, [query, session, status]);
  if (!session) return null;
  const selected = filtered.find((claim) => claim.id === selectedId) ?? filtered[0];
  const statuses = Array.from(new Set(session.claims.map((claim) => claim.status)));

  const nextAction =
    selected?.status === "draft" ? { label: "Resume this claim", href: selected.type === "form-13" ? "/member/transfer" : `/member/claims/${selected.type}` } :
    selected?.status === "action-required" ? { label: "Review required action", href: `/member/claims/${selected.type}` } :
    selected?.status === "settled" ? { label: "Check passbook", href: "/member/passbook" } :
    selected ? { label: "View member dashboard", href: "/member" } : null;

  return (
    <div>
      <PageHeader title={t("member.pages.trackClaimsTitle")} description="Search your saved and submitted claims, then select one for its full history and next action." actions={<Link href="/member/claims" className="btn-primary">File a claim</Link>} />
      <Surface className="mb-6">
        <div className="grid gap-4 sm:grid-cols-[1fr_14rem]">
          <label><span className="label">Search claims</span><input className="input" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Claim ID, member ID or benefit" /></label>
          <label><span className="label">Status</span><select className="input" value={status} onChange={(event) => setStatus(event.target.value)}><option value="all">All statuses</option>{statuses.map((item) => <option key={item} value={item}>{item.replaceAll("-", " ")}</option>)}</select></label>
        </div>
      </Surface>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.4fr)]">
        <Surface>
          <h2 className="font-semibold text-navy-950">{filtered.length} claim{filtered.length === 1 ? "" : "s"}</h2>
          {filtered.length ? <div className="mt-4 grid gap-3">{filtered.map((claim) => (
            <button key={claim.id} type="button" onClick={() => setSelectedId(claim.id)} aria-pressed={selected?.id === claim.id} className={`w-full rounded-2xl border p-4 text-left ${selected?.id === claim.id ? "border-navy-700 bg-navy-50" : "border-navy-100 bg-white hover:bg-navy-50"}`}>
              <div className="flex flex-wrap items-start justify-between gap-2"><span className="font-semibold">{claim.id}</span><StatusBadge status={claim.status} /></div>
              <p className="mt-2 text-sm">{claim.title}</p>
              <p className="mt-1 text-xs text-navy-600">Updated {claim.lastUpdated} · {claim.amount ? formatInr(claim.amount) : "No lump-sum amount"}</p>
            </button>
          ))}</div> : <div className="mt-4"><EmptyState title="No matching claims" body="Try another search term or status." /></div>}
        </Surface>

        {selected ? (
          <div className="grid gap-6">
            <Surface>
              <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-wider text-navy-600">{selected.acknowledgementNumber ?? "Saved draft"}</p><h2 className="mt-1 font-display text-2xl font-semibold text-navy-950">{selected.title}</h2></div><StatusBadge status={selected.status} /></div>
              <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
                <div><dt className="text-navy-600">Claim ID</dt><dd className="font-semibold">{selected.id}</dd></div>
                <div><dt className="text-navy-600">Member ID</dt><dd className="break-all font-semibold">{selected.memberId}</dd></div>
                <div><dt className="text-navy-600">{selected.status === "draft" ? "Saved" : "Submitted"}</dt><dd className="font-semibold">{selected.submittedOn}</dd></div>
                <div><dt className="text-navy-600">Amount</dt><dd className="font-semibold">{selected.amount ? formatInr(selected.amount) : "Not a lump-sum claim"}</dd></div>
                <div><dt className="text-navy-600">Route</dt><dd className="font-semibold capitalize">{selected.claimVariant?.replace("-", " ") ?? selected.type.replace("-", " ")}</dd></div>
                <div><dt className="text-navy-600">Last updated</dt><dd className="font-semibold">{selected.lastUpdated}</dd></div>
              </dl>
              {nextAction ? <Link href={nextAction.href} className="btn-primary mt-6">{nextAction.label}</Link> : null}
            </Surface>

            <Surface>
              <h2 className="font-display text-xl font-semibold text-navy-950">Timeline</h2>
              {selected.events?.length ? <ol className="mt-5 grid gap-4">{selected.events.map((event) => <li key={event.id} className="border-l-2 border-navy-200 pl-4"><div className="flex flex-wrap items-center justify-between gap-2"><strong>{event.title}</strong>{event.status ? <StatusBadge status={event.status} /> : null}</div><p className="mt-1 text-sm text-navy-700">{event.date} · {event.description}</p></li>)}</ol> : <p className="mt-3 text-sm text-navy-600">Timeline starts after this draft is submitted.</p>}
            </Surface>

            <div className="grid gap-6 sm:grid-cols-2">
              <Surface>
                <h2 className="font-display text-xl font-semibold text-navy-950">Documents</h2>
                {selected.documents?.length ? <ul className="mt-4 grid gap-3 text-sm">{selected.documents.map((document) => <li key={document.id} className="rounded-xl bg-navy-50 p-3"><strong className="block break-all">{document.name}</strong><span className="text-xs text-navy-600">{document.category} · {Math.max(1, Math.round(document.size / 1024))} KB · metadata only</span></li>)}</ul> : <p className="mt-3 text-sm text-navy-600">No document metadata attached.</p>}
              </Surface>
              <Surface>
                <h2 className="font-display text-xl font-semibold text-navy-950">Decision & settlement</h2>
                {selected.settlement ? <dl className="mt-4 grid gap-3 text-sm"><div><dt className="text-navy-600">Settled amount</dt><dd className="font-semibold">{formatInr(selected.settlement.amount)}</dd></div><div><dt className="text-navy-600">Payment date</dt><dd className="font-semibold">{selected.settlement.date}</dd></div><div><dt className="text-navy-600">Transaction reference</dt><dd className="break-all font-semibold">{selected.settlement.transactionReference}</dd></div></dl> : selected.decisionReason ? <p className="mt-3 text-sm text-navy-700">{selected.decisionReason}</p> : <p className="mt-3 text-sm text-navy-600">No decision has been recorded yet. Continue checking the timeline for updates.</p>}
              </Surface>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
