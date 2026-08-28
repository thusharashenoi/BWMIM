"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconBack } from "@/components/ui/icons";
import { useT } from "@/lib/i18n/locale-context";
import { cn } from "@/lib/utils";

export function memberBackTarget(pathname: string): { href: string; labelKey: string } | null {
  if (pathname === "/member") return null;
  if (pathname.startsWith("/member/profile/") && pathname !== "/member/profile") {
    return { href: "/member/profile", labelKey: "member.profile" };
  }
  if (pathname === "/member/passbook/lite") {
    return { href: "/member/passbook", labelKey: "member.passbook" };
  }
  if (pathname.startsWith("/member/claims/")) {
    return { href: "/member/claims", labelKey: "member.claims" };
  }
  if (
    ["/member/nomination", "/member/transfer", "/member/service-history", "/member/scheme-certificate"].some(
      (href) => pathname === href || pathname.startsWith(`${href}/`),
    )
  ) {
    return { href: "/member/online-services", labelKey: "member.onlineServices" };
  }
  return { href: "/member", labelKey: "member.overview" };
}

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="no-print mb-4 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:underline">
      <IconBack />
      {label}
    </Link>
  );
}

export function MemberBackLink() {
  const pathname = usePathname();
  const t = useT();
  const target = memberBackTarget(pathname);
  if (!target) return null;
  return <BackLink href={target.href} label={`${t("member.back")} · ${t(target.labelKey)}`} />;
}

const profileLinks = [
  { href: "/member/profile", labelKey: "member.profileOverview" },
  { href: "/member/profile/uan-card", labelKey: "member.uanCard" },
  { href: "/member/profile/personal", labelKey: "member.personal" },
  { href: "/member/profile/contact", labelKey: "member.contact" },
  { href: "/member/profile/kyc", labelKey: "member.kyc" },
  { href: "/member/profile/bank", labelKey: "member.bank" },
  { href: "/member/profile/member-id", labelKey: "member.memberId" },
] as const;

export function ProfileSubnav() {
  const pathname = usePathname();
  const t = useT();

  return (
    <nav aria-label={t("member.profileNav")} className="no-print mb-6 overflow-x-auto rounded-2xl border border-navy-100 bg-white px-2">
      <ul className="flex min-w-max gap-1">
        {profileLinks.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex whitespace-nowrap px-3 py-3 text-sm font-semibold text-navy-700",
                  active && "border-b-2 border-saffron text-navy-950",
                )}
              >
                {t(item.labelKey)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
