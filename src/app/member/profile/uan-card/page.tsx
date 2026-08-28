"use client";

import Link from "next/link";
import { UanCard } from "@/components/member/uan-card";
import { AlertBanner } from "@/components/ui/alert";
import { Breadcrumbs, PageHeader } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";

export default function UanCardPage() {
  const { session } = useAuth();
  const t = useT();
  if (!session) return null;

  return (
    <div>
      <Breadcrumbs items={[{ href: "/member/profile", label: t("member.profile") }, { label: t("member.uanCard") }]} />
      <PageHeader
        title={t("member.pages.uanCardTitle")}
        description={t("member.pages.uanCardDescription")}
        actions={
          <div className="no-print flex flex-wrap gap-2">
            <button type="button" className="btn-primary" onClick={() => window.print()}>
              Download / print
            </button>
            <Link href="/member/profile" className="btn-ghost">
              {t("member.manageProfile")}
            </Link>
          </div>
        }
      />
      <AlertBanner tone="info" title="Prototype card" className="no-print mb-6">
        Official UAN cards carry a photograph and QR code issued by EPFO. This mock uses your session profile so you can print a member identity card from one login.
      </AlertBanner>
      <UanCard />
    </div>
  );
}
