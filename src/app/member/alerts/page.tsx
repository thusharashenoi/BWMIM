"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/member/workflow-primitives";
import { PageHeader } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";
import { cn } from "@/lib/utils";
import type { PersonalizedAlert } from "@/types";

export default function AlertsPage() {
  const { session, markAlertRead, setAlertRead, markAllAlertsRead, toggleAlertPinned } = useAuth();
  const t = useT();
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");

  const alerts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return [...(session?.alerts ?? [])]
      .filter((alert) => status === "all" || (status === "unread" ? !alert.read : alert.read))
      .filter((alert) => priority === "all" || alert.priority === priority)
      .filter((alert) => category === "all" || alert.category === category)
      .filter((alert) => !normalized || `${alert.title} ${alert.body} ${alert.category}`.toLowerCase().includes(normalized))
      .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || Number(a.read) - Number(b.read));
  }, [category, priority, query, session?.alerts, status]);

  if (!session) return null;
  const unreadCount = (session.alerts ?? []).filter((alert) => !alert.read).length;
  const categories = Array.from(new Set((session.alerts ?? []).map((alert) => alert.category))).sort();

  return (
    <div>
      <PageHeader
        eyebrow={`${unreadCount} unread`}
        title={t("member.pages.alertsTitle")}
        description="Public notices and updates about your claims, requests and account are collected in one inbox."
        actions={
          <button type="button" className="btn-ghost" onClick={markAllAlertsRead} disabled={unreadCount === 0}>
            Mark all read
          </button>
        }
      />

      <section className="mb-6 rounded-3xl border border-navy-100 bg-white p-5 shadow-card" aria-label="Notification filters">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label>
            <span className="label">Search</span>
            <input className="input" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Title or update" />
          </label>
          <label>
            <span className="label">Read state</span>
            <select className="input" value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="all">All</option>
              <option value="unread">Unread</option>
              <option value="read">Read</option>
            </select>
          </label>
          <label>
            <span className="label">Priority</span>
            <select className="input" value={priority} onChange={(event) => setPriority(event.target.value)}>
              <option value="all">All priorities</option>
              <option value="high">High</option>
              <option value="normal">Normal</option>
              <option value="low">Low</option>
            </select>
          </label>
          <label>
            <span className="label">Category</span>
            <select className="input capitalize" value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="all">All categories</option>
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
        </div>
        <p className="mt-4 text-sm text-navy-600" aria-live="polite">{alerts.length} notification{alerts.length === 1 ? "" : "s"} shown</p>
      </section>

      <div className="grid gap-4">
        {alerts.map((alert) => (
          <NotificationCard
            key={alert.id}
            alert={alert}
            onOpen={() => markAlertRead(alert.id)}
            onToggleRead={() => setAlertRead(alert.id, !alert.read)}
            onTogglePinned={() => toggleAlertPinned(alert.id)}
          />
        ))}
        {!alerts.length ? <EmptyState title="No matching notifications" body="Clear one or more filters to see the rest of your inbox." /> : null}
      </div>
    </div>
  );
}

function NotificationCard({
  alert,
  onOpen,
  onToggleRead,
  onTogglePinned,
}: {
  alert: PersonalizedAlert;
  onOpen: () => void;
  onToggleRead: () => void;
  onTogglePinned: () => void;
}) {
  return (
    <article className={cn("rounded-2xl border bg-white p-5 shadow-sm", !alert.read ? "border-navy-300" : "border-navy-100 opacity-80")}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-navy-600">
            {!alert.read ? <span className="rounded-full bg-saffron px-2 py-1 text-navy-950">Unread</span> : <span>Read</span>}
            <span>{alert.category}</span>
            <span className={cn("rounded-full px-2 py-1", alert.priority === "high" ? "bg-rose-50 text-rose-800" : "bg-navy-50")}>{alert.priority} priority</span>
            {alert.pinned ? <span>Pinned</span> : null}
          </div>
          <h2 className="mt-3 font-display text-xl font-semibold text-navy-950">{alert.title}</h2>
          <p className="mt-1 text-sm leading-relaxed text-navy-700">{alert.body}</p>
          <time className="mt-3 block text-xs text-navy-500">{alert.date}</time>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn-ghost px-3 py-2 text-xs" onClick={onTogglePinned} aria-pressed={Boolean(alert.pinned)}>
            {alert.pinned ? "Unpin" : "Pin"}
          </button>
          <button type="button" className="btn-ghost px-3 py-2 text-xs" onClick={onToggleRead}>
            Mark {alert.read ? "unread" : "read"}
          </button>
          {alert.href ? <Link href={alert.href} className="btn-primary px-3 py-2 text-xs" onClick={onOpen}>Open</Link> : null}
        </div>
      </div>
    </article>
  );
}
