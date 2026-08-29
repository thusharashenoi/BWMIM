"use client";

import { ContentPage } from "@/components/layout/content-page";
import { useT } from "@/lib/i18n/locale-context";

export default function ForgotPasswordPage() {
  const t = useT();

  return (
    <ContentPage
      crumbs={[{ href: "/login", label: t("login.signIn") }, { label: t("login.forgot") }]}
      title={t("pg.forgotTitle")}
      description={t("pg.forgotDesc")}
    >
      <form className="grid max-w-lg gap-4">
        <label>
          <span className="label">{t("login.uan")}</span>
          <input className="input" inputMode="numeric" />
        </label>
        <button type="button" className="btn-primary w-fit">
          {t("pg.sendOtp")}
        </button>
      </form>
    </ContentPage>
  );
}
