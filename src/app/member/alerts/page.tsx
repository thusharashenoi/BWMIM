"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/member/workflow-primitives";
import { PageHeader } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";
import { cn } from "@/lib/utils";
import type { PersonalizedAlert } from "@/types";

const alertTitleKeys: Record<string, string> = {
  pa1: "mock.alertNomTitle",
  pa2: "mock.alertTrTitle",
  a1: "mock.a1t",
  a2: "mock.a2t",
  a3: "mock.a3t",
  a4: "mock.a4t",
};

const alertBodyKeys: Record<string, string> = {
  pa1: "mock.alertNomBody",
  pa2: "mock.alertTrBody",
  a1: "mock.a1b",
  a2: "mock.a2b",
  a3: "mock.a3b",
  a4: "mock.a4b",
};

function categoryLabel(t: (path: string) => string, category: string) {
  if (category === "nomination") return t("alrt.catNomination");
  if (category === "transfer") return t("alrt.catTransfer");
  return category.charAt(0).toUpperCase() + category.slice(1);
}

function priorityLabel(t: (path: string) => string, priority: string) {
  if (priority === "high") return t("alrt.priHigh");
  if (priority === "low") return t("alrt.priLow");
  return t("alrt.priNormal");
}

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
        eyebrow={t("alrt.unreadCount", { count: unreadCount })}
        title={t("member.pages.alertsTitle")}
        description={t("alrt.desc")}
        actions={
          <button type="button" className="btn-ghost" onClick={markAllAlertsRead} disabled={unreadCount === 0}>
            {t("alrt.markAll")}
          </button>
        }
      />

      <section className="mb-6 rounded-3xl border border-navy-100 bg-white p-5 shadow-card" aria-label="Notification filters">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label>
            <span className="label">{t("alrt.search")}</span>
            <input className="input" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("alrt.searchPh")} />
          </label>
          <label>
            <span className="label">{t("alrt.readState")}</span>
            <select className="input" value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="all">{t("common.all")}</option>
              <option value="unread">{t("alrt.unread")}</option>
              <option value="read">{t("alrt.read")}</option>
            </select>
          </label>
          <label>
            <span className="label">{t("alrt.priority")}</span>
            <select className="input" value={priority} onChange={(event) => setPriority(event.target.value)}>
              <option value="all">{t("alrt.allPriorities")}</option>
              <option value="high">{t("alrt.high")}</option>
              <option value="normal">{t("alrt.normal")}</option>
              <option value="low">{t("alrt.low")}</option>
            </select>
          </label>
          <label>
            <span className="label">{t("svc.category")}</span>
            <select className="input capitalize" value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="all">{t("alrt.allCats")}</option>
              {categories.map((item) => <option key={item} value={item}>{categoryLabel(t, item)}</option>)}
            </select>
          </label>
        </div>
        <p className="mt-4 text-sm text-navy-600" aria-live="polite">{t("alrt.shown", { count: alerts.length })}</p>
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
        {!alerts.length ? <EmptyState title={t("alrt.emptyTitle")} body={t("alrt.emptyBody")} /> : null}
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
  const t = useT();
  const title = alertTitleKeys[alert.id] ? t(alertTitleKeys[alert.id]) : alert.title;
  const body = alertBodyKeys[alert.id] ? t(alertBodyKeys[alert.id]) : alert.body;

  return (
    <article className={cn("rounded-2xl border bg-white p-5 shadow-sm", !alert.read ? "border-navy-300" : "border-navy-100 opacity-80")}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-navy-600">
            {!alert.read ? <span className="rounded-full bg-saffron px-2 py-1 text-navy-950">{t("alrt.unread")}</span> : <span>{t("alrt.read")}</span>}
            <span>{categoryLabel(t, alert.category)}</span>
            <span className={cn("rounded-full px-2 py-1", alert.priority === "high" ? "bg-rose-50 text-rose-800" : "bg-navy-50")}>{priorityLabel(t, alert.priority)}</span>
            {alert.pinned ? <span>{t("alrt.pinned")}</span> : null}
          </div>
          <h2 className="mt-3 font-display text-xl font-semibold text-navy-950">{title}</h2>
          <p className="mt-1 text-sm leading-relaxed text-navy-700">{body}</p>
          <time className="mt-3 block text-xs text-navy-500">{alert.date}</time>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn-ghost px-3 py-2 text-xs" onClick={onTogglePinned} aria-pressed={Boolean(alert.pinned)}>
            {alert.pinned ? t("alrt.unpin") : t("alrt.pin")}
          </button>
          <button type="button" className="btn-ghost px-3 py-2 text-xs" onClick={onToggleRead}>
            {alert.read ? t("alrt.markUnread") : t("alrt.markRead")}
          </button>
          {alert.href ? <Link href={alert.href} className="btn-primary px-3 py-2 text-xs" onClick={onOpen}>{t("alrt.open")}</Link> : null}
        </div>
      </div>
    </article>
  );
}
