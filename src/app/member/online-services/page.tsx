"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState, StatusBadge } from "@/components/member/workflow-primitives";
import { PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { memberServices } from "@/lib/data/member-services";
import { useT } from "@/lib/i18n/locale-context";

const categories = [
  { value: "all", label: "All services" },
  { value: "records", label: "Records" },
  { value: "requests", label: "Requests" },
  { value: "support", label: "Support" },
  { value: "account", label: "Account" },
];

export default function OnlineServicesPage() {
  const { session } = useAuth();
  const t = useT();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const services = useMemo(
    () =>
      memberServices.filter((service) => {
        if (["overview", "online-services", "alerts"].includes(service.id)) return false;
        const haystack = [service.title, service.description, ...service.keywords].join(" ").toLowerCase();
        return (category === "all" || service.category === category) && haystack.includes(query.toLowerCase());
      }),
    [category, query],
  );
  if (!session) return null;

  const activity = [
    ...(session.transfers ?? []).map((item) => ({ id: item.id, title: "PF account transfer", date: item.lastUpdated, status: item.status })),
    ...(session.certificateSurrenders ?? []).map((item) => ({ id: item.id, title: "Scheme certificate surrender", date: item.lastUpdated, status: item.status })),
    ...session.claims.map((item) => ({ id: item.id, title: item.title, date: item.lastUpdated, status: item.status })),
  ].slice(0, 4);

  return (
    <div>
      <PageHeader
        eyebrow="Member e-Sewa"
        title={t("member.pages.onlineServicesTitle")}
        description={t("member.pages.onlineServicesDescription")}
      />
      <Surface className="mb-6">
        <div className="grid gap-4 md:grid-cols-[1fr_14rem]">
          <label>
            <span className="label">Search services</span>
            <input className="input" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try transfer, pension or claims" />
          </label>
          <label>
            <span className="label">Category</span>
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
              <p className="text-xs font-semibold uppercase tracking-wider text-navy-600">{service.category}</p>
              <h2 className="mt-2 font-display text-xl font-semibold text-navy-950">{service.title}</h2>
              <p className="mt-2 text-sm text-navy-700">{service.description}</p>
              {service.eligibility ? <p className="mt-4 rounded-xl bg-navy-50 p-3 text-xs text-navy-700">{service.eligibility}</p> : null}
              <span className="mt-4 inline-block text-sm font-semibold text-navy-800">Open service →</span>
            </Link>
          ))}
        </div>
      ) : <EmptyState title="No matching services" body="Try another search term or choose All services." />}

      <Surface className="mt-8">
        <h2 className="font-display text-xl font-semibold text-navy-950">Recent activity</h2>
        <div className="mt-4 grid gap-3">
          {activity.length ? activity.map((item) => (
            <div key={item.id} className="flex flex-col gap-2 rounded-2xl bg-navy-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div><p className="font-semibold text-navy-950">{item.title}</p><p className="text-sm text-navy-600">{item.id} · {item.date}</p></div>
              <StatusBadge status={item.status} />
            </div>
          )) : <EmptyState title="No activity yet" body="Submitted services and claims will appear here." />}
        </div>
      </Surface>
    </div>
  );
}
