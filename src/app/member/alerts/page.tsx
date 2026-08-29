"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/member/workflow-primitives";
import { PageHeader } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";
import { localizeSeed } from "@/lib/i18n/seed-text";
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
      .filter((alert) => {
        if (!normalized) return true;
        const haystack = [
          alert.title,
          alert.body,
          alert.category,
          localizeSeed(t, alert.title),
          localizeSeed(t, alert.body),
          t(`screens.alerts.categories.${alert.category}`),
        ].join(" ").toLowerCase();
        return haystack.includes(normalized);
      })
      .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || Number(a.read) - Number(b.read));
  }, [category, priority, query, session?.alerts, status, t]);

  if (!session) return null;
  const unreadCount = (session.alerts ?? []).filter((alert) => !alert.read).length;
  const categories = Array.from(new Set((session.alerts ?? []).map((alert) => alert.category))).sort();
  const translatedCategory = (value: string) => {
    const key = `screens.alerts.categories.${value}`;
    const label = t(key);
    return label === key ? value : label;
  };

  return (
    <div>
      <PageHeader
        eyebrow={t("member.unreadAlerts", { count: unreadCount })}
        title={t("member.pages.alertsTitle")}
        description={t("screens.alerts.description")}
        actions={
          <button type="button" className="btn-ghost" onClick={markAllAlertsRead} disabled={unreadCount === 0}>
            {t("screens.alerts.markAllRead")}
          </button>
        }
      />

      <section className="mb-6 rounded-3xl border border-navy-100 bg-white p-5 shadow-card" aria-label={t("screens.alerts.filtersAria")}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label>
            <span className="label">{t("screens.common.search")}</span>
            <input className="input" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("screens.alerts.searchPlaceholder")} />
          </label>
          <label>
            <span className="label">{t("screens.alerts.readState")}</span>
            <select className="input" value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="all">{t("common.all")}</option>
              <option value="unread">{t("screens.alerts.unread")}</option>
              <option value="read">{t("screens.alerts.read")}</option>
            </select>
          </label>
          <label>
            <span className="label">{t("screens.alerts.priority")}</span>
            <select className="input" value={priority} onChange={(event) => setPriority(event.target.value)}>
              <option value="all">{t("screens.alerts.allPriorities")}</option>
              <option value="high">{t("screens.alerts.priorities.high")}</option>
              <option value="normal">{t("screens.alerts.priorities.normal")}</option>
              <option value="low">{t("screens.alerts.priorities.low")}</option>
            </select>
          </label>
          <label>
            <span className="label">{t("screens.common.category")}</span>
            <select className="input capitalize" value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="all">{t("screens.alerts.allCategories")}</option>
              {categories.map((item) => <option key={item} value={item}>{translatedCategory(item)}</option>)}
            </select>
          </label>
        </div>
        <p className="mt-4 text-sm text-navy-600" aria-live="polite">{t("screens.alerts.resultsShown", { count: alerts.length })}</p>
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
        {!alerts.length ? <EmptyState title={t("screens.alerts.emptyTitle")} body={t("screens.alerts.emptyBody")} /> : null}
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
  const alertKey = `screens.alerts.records.${alert.id}`;
  const translatedTitle = t(`${alertKey}.title`);
  const translatedBody = t(`${alertKey}.body`);
  const categoryKey = `screens.alerts.categories.${alert.category}`;
  const translatedCategory = t(categoryKey);
  return (
    <article className={cn("rounded-2xl border bg-white p-5 shadow-sm", !alert.read ? "border-navy-300" : "border-navy-100 opacity-80")}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-navy-600">
            {!alert.read ? <span className="rounded-full bg-saffron px-2 py-1 text-navy-950">{t("screens.alerts.unread")}</span> : <span>{t("screens.alerts.read")}</span>}
            <span>{translatedCategory === categoryKey ? alert.category : translatedCategory}</span>
            <span className={cn("rounded-full px-2 py-1", alert.priority === "high" ? "bg-rose-50 text-rose-800" : "bg-navy-50")}>{t("screens.alerts.priorityLabel", { priority: t(`screens.alerts.priorities.${alert.priority}`) })}</span>
            {alert.pinned ? <span>{t("screens.alerts.pinned")}</span> : null}
          </div>
          <h2 className="mt-3 font-display text-xl font-semibold text-navy-950">{translatedTitle === `${alertKey}.title` ? localizeSeed(t, alert.title) : translatedTitle}</h2>
          <p className="mt-1 text-sm leading-relaxed text-navy-700">{translatedBody === `${alertKey}.body` ? localizeSeed(t, alert.body) : translatedBody}</p>
          <time className="mt-3 block text-xs text-navy-500">{alert.date}</time>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn-ghost px-3 py-2 text-xs" onClick={onTogglePinned} aria-pressed={Boolean(alert.pinned)}>
            {alert.pinned ? t("screens.alerts.unpin") : t("screens.alerts.pin")}
          </button>
          <button type="button" className="btn-ghost px-3 py-2 text-xs" onClick={onToggleRead}>
            {alert.read ? t("screens.alerts.markUnread") : t("screens.alerts.markRead")}
          </button>
          {alert.href ? <Link href={alert.href} className="btn-primary px-3 py-2 text-xs" onClick={onOpen}>{t("screens.alerts.open")}</Link> : null}
        </div>
      </div>
    </article>
  );
}
