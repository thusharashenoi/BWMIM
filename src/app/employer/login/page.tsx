"use client";

import { ContentPage } from "@/components/layout/content-page";
import { AlertBanner } from "@/components/ui/alert";

export default function EmployerLoginPage() {
  return (
    <ContentPage
      crumbs={[{ label: "Employer e-Sewa" }]}
      title="Welcome Employers"
      description="Unified Employer Portal — establishment sign in."
    >
      <AlertBanner tone="info" title="Instructions">
        Please create your permanent login id and password of your choice after the first login. In case you have
        forgotten the password / login id, use Forgot Password to get the same through SMS on your registered mobile
        number. If the account is locked due to repeated use of a wrong password, use Unlock Account.
      </AlertBanner>
      <p className="mt-4 text-sm text-navy-700">
        For all news and updates on EPF, subscribe to the official YouTube, Instagram, X / Twitter, Facebook and
        LinkedIn channels of EPFO. No last date is declared by EPFO for filing nomination.
      </p>
      <form className="mt-6 grid max-w-lg gap-4">
        <label>
          <span className="label">Establishment ID / LIN</span>
          <input className="input" />
        </label>
        <label>
          <span className="label">Password</span>
          <input className="input" type="password" />
        </label>
        <button type="button" className="btn-primary w-fit">
          Sign in
        </button>
      </form>
    </ContentPage>
  );
}
