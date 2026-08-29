"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { BrandMark } from "@/components/layout/logo";
import { AccessToolbar } from "@/components/layout/access-toolbar";
import { MemberBackLink } from "@/components/member/back-link";
import { IconArchive, IconBell } from "@/components/ui/icons";
import { memberNav } from "@/lib/data/navigation";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";
import { cn } from "@/lib/utils";

export function MemberChrome({ children }: { children: React.ReactNode }) {
  const { session, ready, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const t = useT();
  const unreadCount = (session?.alerts ?? []).filter((alert) => !alert.read).length;

  useEffect(() => {
    if (ready && !session) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [ready, session, pathname, router]);

  if (!ready) {
    return <div className="grid min-h-[50vh] place-items-center text-sm text-navy-700">{t("member.loading")}</div>;
  }

  if (!session) return null;

  return (
    <div className="min-h-screen bg-navy-50">
      <a
        href="#member-main"
        className="fixed left-4 top-2 z-50 -translate-y-16 rounded-lg bg-white px-4 py-2 font-semibold text-navy-950 shadow-card transition focus:translate-y-0"
      >
        {t("brand.skip")}
      </a>
      <header className="sticky top-0 z-40 border-b border-navy-100 bg-white/95 backdrop-blur">
        <div className="bg-navy-950">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6">
            <p className="text-[11px] text-white/75">{t("brand.unifiedHint")}</p>
            <AccessToolbar variant="dark" />
          </div>
        </div>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
          <BrandMark compact />
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <Link href="/member/archive" className="btn-ghost">
              <IconArchive />
              {t("member.archive")}
            </Link>
            <Link
              href="/member/alerts"
              className="btn-ghost relative px-3"
              aria-label={`${t("member.alerts")}${unreadCount ? `, ${t("member.unreadAlerts", { count: unreadCount })}` : ""}`}
            >
              <IconBell />
              {unreadCount ? (
                <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-rose-600 px-1.5 py-0.5 text-center text-[10px] font-bold leading-4 text-white">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              ) : null}
            </Link>
            <button type="button" className="btn-ghost" onClick={() => { logout(); router.push("/"); }}>
              {t("brand.logout")}
            </button>
          </div>
        </div>
        <nav className="overflow-x-auto border-t border-navy-50" aria-label={t("member.navAria")}>
          <div className="mx-auto flex max-w-7xl min-w-max gap-1 px-4 sm:px-6">
            {memberNav.map((item) => {
              const nestedOnlineService =
                item.href === "/member/online-services" &&
                ["/member/nomination", "/member/transfer", "/member/service-history", "/member/scheme-certificate"].some(
                  (href) => pathname === href || pathname.startsWith(`${href}/`),
                );
              const active =
                item.href === "/member"
                  ? pathname === "/member"
                  : pathname.startsWith(item.href) || nestedOnlineService;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "whitespace-nowrap px-2.5 py-3 text-sm font-semibold text-navy-800 sm:px-3",
                    active && "border-b-2 border-saffron text-navy-950",
                  )}
                >
                  {t(item.labelKey)}
                </Link>
              );
            })}
          </div>
        </nav>
      </header>
      <main id="member-main" tabIndex={-1} className="mx-auto max-w-7xl px-4 py-6 outline-none sm:px-6 sm:py-8">
        <MemberBackLink />
        {children}
      </main>
    </div>
  );
}
