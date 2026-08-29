"use client";

import { ContentPage } from "@/components/layout/content-page";
import { AlertBanner } from "@/components/ui/alert";
import { useT } from "@/lib/i18n/locale-context";

export default function EmployerLoginPage() {
  const t = useT();

  return (
    <ContentPage
      crumbs={[{ label: t("nav.employerPortal") }]}
      title={t("pg.empWelcome")}
      description={t("pg.empDesc")}
    >
      <AlertBanner tone="info" title={t("form.instructions")}>
        {t("pg.empInstr")}
      </AlertBanner>
      <p className="mt-4 text-sm text-navy-700">{t("pg.empNews")}</p>
      <form className="mt-6 grid max-w-lg gap-4">
        <label>
          <span className="label">{t("pg.estId")}</span>
          <input className="input" />
        </label>
        <label>
          <span className="label">{t("login.password")}</span>
          <input className="input" type="password" />
        </label>
        <button type="button" className="btn-primary w-fit">
          {t("login.signIn")}
        </button>
      </form>
    </ContentPage>
  );
}
