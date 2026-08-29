"use client";

import Link from "next/link";
import { PublicShell } from "@/components/layout/public-shell";
import { NoticeTicker } from "@/components/home/notice-ticker";
import { IconArrow } from "@/components/ui/icons";
import { whatsNew } from "@/lib/data/mock-member";
import { officialOnlineServices, officialRelatedLinks } from "@/lib/data/official";
import { useT } from "@/lib/i18n/locale-context";

export function HomePage() {
  const t = useT();

  return (
    <PublicShell>
      <NoticeTicker />

      <section className="border-b border-navy-100 bg-navy-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron">
            {t("brand.orgHi")} · {t("brand.ministryShort")}
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold md:text-4xl">{t("brand.org")}</h1>
          <p className="mt-3 max-w-3xl text-white/75">{t("official.aboutLead")}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/login" className="btn-accent">
              {t("home.oneLogin")}
            </Link>
            <Link href="/employer/login" className="btn border border-white/25 bg-white/10 text-white hover:bg-white/20">
              {t("home.employerSewa")}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <div className="mb-4 flex items-end justify-between">
            <h2 className="font-display text-2xl font-semibold text-navy-950">{t("home.newsTitle")}</h2>
            <Link href="/news" className="text-sm font-semibold text-navy-700 hover:underline">
              {t("news.seeAll")}
            </Link>
          </div>
          <ul className="max-h-[32rem] divide-y divide-navy-100 overflow-y-auto rounded-3xl border border-navy-100 bg-white shadow-card">
            {whatsNew.map((item) => (
              <li key={item.id}>
                <Link href={item.href} className="block px-5 py-3.5 hover:bg-navy-50">
                  <p className="text-xs text-navy-600">{item.date}</p>
                  <p className="mt-1 text-sm font-medium leading-snug text-navy-950">{t(`news.${item.id}`)}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-display text-2xl font-semibold text-navy-950">{t("home.aboutUs")}</h2>
          <div className="rounded-3xl border border-navy-100 bg-white p-6 shadow-card prose-epfo">
            <p>{t("official.aboutLead")}</p>
            <p>{t("official.aboutHistory")}</p>
            <p>{t("official.aboutCbt")}</p>
            <p>{t("official.aboutSchemes")}</p>
            <Link href="/about" className="text-sm font-semibold text-navy-800 hover:underline">
              {t("home.readMoreVision")}
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white/80">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <h2 className="font-display text-2xl font-semibold text-navy-950">{t("home.onlineServices")}</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {officialOnlineServices.map((item) => (
              <Link
                key={item.labelKey}
                href={item.href}
                className="flex items-center justify-between rounded-2xl border border-navy-100 bg-white px-4 py-3 text-sm font-semibold text-navy-900 shadow-sm hover:shadow-card"
              >
                {t(item.labelKey)}
                <IconArrow className="text-navy-500" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <h2 className="font-display text-2xl font-semibold text-navy-950">{t("home.schemes")}</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <article className="rounded-3xl border border-navy-100 bg-white p-5 shadow-card">
            <h3 className="font-semibold text-navy-950">{t("official.schemeEpf")}</h3>
            <p className="mt-2 text-sm leading-relaxed text-navy-800/80">{t("official.schemeEpfBody")}</p>
          </article>
          <article className="rounded-3xl border border-navy-100 bg-white p-5 shadow-card">
            <h3 className="font-semibold text-navy-950">{t("official.schemeEps")}</h3>
            <p className="mt-2 text-sm leading-relaxed text-navy-800/80">{t("official.schemeEpsBody")}</p>
          </article>
          <article className="rounded-3xl border border-navy-100 bg-white p-5 shadow-card">
            <h3 className="font-semibold text-navy-950">{t("official.schemeEdli")}</h3>
            <p className="mt-2 text-sm leading-relaxed text-navy-800/80">{t("official.schemeEdliBody")}</p>
          </article>
        </div>
      </section>

      <section className="bg-navy-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-semibold">{t("home.mission")}</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75">{t("official.mission")}</p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold">{t("home.vision")}</h2>
            <p className="mt-3 text-sm text-white/70">{t("home.visionIntro")}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-white/75">
              <li>{t("official.vision1")}</li>
              <li>{t("official.vision2")}</li>
              <li>{t("official.vision3")}</li>
              <li>{t("official.vision4")}</li>
              <li>{t("official.vision5")}</li>
              <li>{t("official.vision6")}</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <h2 className="font-display text-2xl font-semibold text-navy-950">{t("home.relatedLinks")}</h2>
        <div className="mt-5 flex flex-wrap gap-2">
          {officialRelatedLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-navy-200 bg-white px-4 py-2 text-sm font-semibold text-navy-800 hover:bg-navy-50"
            >
              {t(link.labelKey)}
            </a>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
