"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { BrandMark } from "@/components/layout/logo";
import { AccessToolbar } from "@/components/layout/access-toolbar";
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

  useEffect(() => {
    if (ready && !session) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [ready, session, pathname, router]);

  if (!ready) {
    return <div className="grid min-h-[50vh] place-items-center text-sm text-navy-700">Loading your session…</div>;
  }

  if (!session) return null;

  return (
    <div className="min-h-screen bg-navy-50">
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
            <Link href="/member/alerts" className="btn-ghost px-3" aria-label={t("member.alerts")}>
              <IconBell />
            </Link>
            <button type="button" className="btn-ghost" onClick={() => { logout(); router.push("/"); }}>
              {t("brand.logout")}
            </button>
          </div>
        </div>
        <nav className="overflow-x-auto border-t border-navy-50" aria-label="Member">
          <div className="mx-auto flex max-w-7xl min-w-max gap-1 px-4 sm:px-6">
            {memberNav.map((item) => {
              const active = item.href === "/member" ? pathname === "/member" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "whitespace-nowrap px-3 py-3 text-sm font-semibold text-navy-800",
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
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">{children}</div>
    </div>
  );
}
