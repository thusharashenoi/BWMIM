"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState, StatusBadge } from "@/components/member/workflow-primitives";
import { PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import {
  memberServices,
  serviceDescriptionKey,
  serviceEligibilityKey,
  serviceKeywordsKey,
  serviceTitleKey,
} from "@/lib/data/member-services";
import { useT } from "@/lib/i18n/locale-context";
import { localizeSeed } from "@/lib/i18n/seed-text";

export default function OnlineServicesPage() {
  const { session } = useAuth();
  const t = useT();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const categories = [
    { value: "all", label: t("services.categories.all") },
    { value: "records", label: t("services.categories.records") },
    { value: "requests", label: t("services.categories.requests") },
    { value: "support", label: t("services.categories.support") },
    { value: "account", label: t("services.categories.account") },
  ];
  const services = useMemo(
    () =>
      memberServices.filter((service) => {
        if (["overview", "online-services", "alerts"].includes(service.id)) return false;
        const haystack = [
          t(serviceTitleKey(service.id)),
          t(serviceDescriptionKey(service.id)),
          t(serviceKeywordsKey(service.id)),
        ].join(" ").toLowerCase();
        return (category === "all" || service.category === category) && haystack.includes(query.toLowerCase());
      }),
    [category, query, t],
  );
  if (!session) return null;

  const activity = [
    ...(session.transfers ?? []).map((item) => ({ id: item.id, title: t("screens.onlineServices.activity.transfer"), date: item.lastUpdated, status: item.status })),
    ...(session.certificateSurrenders ?? []).map((item) => ({ id: item.id, title: t("screens.onlineServices.activity.certificateSurrender"), date: item.lastUpdated, status: item.status })),
    ...session.claims.map((item) => ({ id: item.id, title: localizeSeed(t, item.title), date: item.lastUpdated, status: item.status })),
  ].slice(0, 4);

  return (
    <div>
      <PageHeader
        eyebrow={t("nav.memberPortal")}
        title={t("member.pages.onlineServicesTitle")}
        description={t("member.pages.onlineServicesDescription")}
      />
      <Surface className="mb-6">
        <div className="grid gap-4 md:grid-cols-[1fr_14rem]">
          <label>
            <span className="label">{t("screens.onlineServices.searchLabel")}</span>
            <input className="input" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("screens.onlineServices.searchPlaceholder")} />
          </label>
          <label>
            <span className="label">{t("screens.common.category")}</span>
            <select className="input" value={category} onChange={(event) => setCategory(event.target.value)}>
              {categories.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
            </select>
          </label>
        </div>
      </Surface>

      {services.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <Link key={service.id} href={service.href} className="rounded-3xl border border-navy-100 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift">
              <p className="text-xs font-semibold uppercase tracking-wider text-navy-600">{t(`services.categories.${service.category}`)}</p>
              <h2 className="mt-2 font-display text-xl font-semibold text-navy-950">{t(serviceTitleKey(service.id))}</h2>
              <p className="mt-2 text-sm text-navy-700">{t(serviceDescriptionKey(service.id))}</p>
              {service.hasEligibility ? <p className="mt-4 rounded-xl bg-navy-50 p-3 text-xs text-navy-700">{t(serviceEligibilityKey(service.id))}</p> : null}
              <span className="mt-4 inline-block text-sm font-semibold text-navy-800">{t("screens.common.openService")} →</span>
            </Link>
          ))}
        </div>
      ) : <EmptyState title={t("screens.onlineServices.noMatches")} body={t("screens.onlineServices.noMatchesBody")} />}

      <Surface className="mt-8">
        <h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.common.recentActivity")}</h2>
        <div className="mt-4 grid gap-3">
          {activity.length ? activity.map((item) => (
            <div key={item.id} className="flex flex-col gap-2 rounded-2xl bg-navy-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div><p className="font-semibold text-navy-950">{item.title}</p><p className="text-sm text-navy-600">{item.id} · {item.date}</p></div>
              <StatusBadge status={item.status} />
            </div>
          )) : <EmptyState title={t("screens.common.noActivity")} body={t("screens.common.noActivityBody")} />}
        </div>
      </Surface>
    </div>
  );
}
