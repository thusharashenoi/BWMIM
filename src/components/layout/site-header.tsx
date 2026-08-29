"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { BrandMark } from "@/components/layout/logo";
import { AccessToolbar } from "@/components/layout/access-toolbar";
import { IconChevron, IconMenu, IconSearch, IconUser, IconClose } from "@/components/ui/icons";
import { publicNav } from "@/lib/data/navigation";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const t = useT();
  const { session } = useAuth();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-navy-950 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11px] sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <a href="#main" className="underline-offset-2 hover:underline">
              {t("brand.skip")}
            </a>
            <span className="hidden text-white/50 sm:inline">|</span>
            <span className="hidden text-white/75 sm:inline">{t("brand.unifiedHint")}</span>
          </div>
          <AccessToolbar variant="dark" />
        </div>
      </div>

      <div className="border-b border-navy-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
          <BrandMark />
          <form
            className="relative ml-auto hidden min-w-[240px] flex-1 max-w-md md:block"
            action="/downloads"
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <IconSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-navy-600" />
            <input
              className="input pl-9"
              placeholder={t("brand.search")}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>
          <Link href={session ? "/member" : "/login"} className="btn-primary shrink-0">
            <IconUser />
            {session ? session.name.split(" ")[0] : t("brand.login")}
          </Link>
          <button
            type="button"
            className="btn-ghost px-3 lg:hidden"
            aria-expanded={open}
            aria-label={t("common.openMenu")}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>

        <nav className="hidden border-t border-navy-50 lg:block" aria-label="Primary">
          <div className="mx-auto flex max-w-7xl items-stretch px-4 sm:px-6">
            {publicNav.map((item) => {
              const active = item.href
                ? pathname === item.href
                : item.children?.some((child) => pathname.startsWith(child.href));
              if (!item.children) {
                return (
                  <Link
                    key={item.labelKey}
                    href={item.href ?? "/"}
                    className={cn(
                      "px-3 py-3 text-sm font-semibold text-navy-800 hover:text-navy-950",
                      active && "border-b-2 border-saffron text-navy-950",
                    )}
                  >
                    {t(item.labelKey)}
                  </Link>
                );
              }
              return (
                <div key={item.labelKey} className="group relative">
                  <button
                    type="button"
                    className={cn(
                      "inline-flex items-center gap-1 px-3 py-3 text-sm font-semibold text-navy-800 hover:text-navy-950",
                      active && "border-b-2 border-saffron text-navy-950",
                    )}
                  >
                    {t(item.labelKey)}
                    <IconChevron className="opacity-60" />
                  </button>
                  <div className="invisible absolute left-0 top-full z-30 min-w-64 translate-y-1 rounded-2xl border border-navy-100 bg-white p-2 opacity-0 shadow-lift transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-xl px-3 py-2 text-sm text-navy-900 hover:bg-navy-50"
                      >
                        {t(child.labelKey)}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </nav>
      </div>

      {open ? (
        <div className="max-h-[70vh] overflow-y-auto border-b border-navy-100 bg-white lg:hidden">
          <div className="space-y-1 px-4 py-3">
            {publicNav.map((item) => (
              <div key={item.labelKey}>
                {item.href ? (
                  <Link
                    href={item.href}
                    className="block rounded-xl px-3 py-2 font-semibold text-navy-900"
                    onClick={() => setOpen(false)}
                  >
                    {t(item.labelKey)}
                  </Link>
                ) : (
                  <p className="px-3 pt-3 text-xs font-semibold uppercase tracking-wider text-navy-600">
                    {t(item.labelKey)}
                  </p>
                )}
                {item.children?.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className="block rounded-xl px-3 py-2 text-sm text-navy-800"
                    onClick={() => setOpen(false)}
                  >
                    {t(child.labelKey)}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
