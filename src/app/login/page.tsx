"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState, type ReactNode } from "react";
import { LoginWhatsNewBar } from "@/components/auth/login-notices";
import { AccessToolbar } from "@/components/layout/access-toolbar";
import { ImportantUpdateModal } from "@/components/services/important-update-modal";
import { AccessibleCaptcha } from "@/components/ui/captcha";
import { IconUser } from "@/components/ui/icons";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";

function LockIcon() {
  return (
    <svg className="h-4 w-4 shrink-0 text-navy-500" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8 11V8a4 4 0 118 0v3" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function IconKey() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="8" cy="14" r="3.2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M11 14h9l-1.6 1.6M17 14v2.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function IconIdCard() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="9" cy="12" r="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M13.5 11h5M13.5 14h3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function IconUserPlus() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="10" cy="8" r="3" stroke="currentColor" strokeWidth="1.7" />
      <path d="M4.5 19c1.2-2.6 3.3-4 5.5-4s4.3 1.4 5.5 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M18 8v6M15 11h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

const tileClass =
  "absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-2xl bg-white px-4 py-4 text-center shadow-[0_8px_22px_rgba(4,21,37,0.22)] ring-1 ring-navy-900/10 transition duration-200 ease-out hover:scale-[1.07] hover:shadow-[0_16px_32px_rgba(4,21,37,0.28)]";

const serviceTiles = [
  {
    action: "umang" as const,
    titleKey: "tiles.activateTitle",
    bodyKey: "tiles.activateBody",
    icon: <IconKey />,
    tone: "bg-sky-100 text-sky-800",
  },
  {
    href: "/track-application",
    titleKey: "tiles.trackTitle",
    bodyKey: "tiles.trackBody",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.7" />
        <path d="M20 20l-3.4-3.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
    tone: "bg-blue-100 text-blue-800",
  },
  {
    href: "/know-your-uan",
    titleKey: "tiles.knowTitle",
    bodyKey: "tiles.knowBody",
    icon: <IconIdCard />,
    tone: "bg-emerald-100 text-emerald-800",
  },
  {
    action: "umang" as const,
    titleKey: "tiles.allotTitle",
    bodyKey: "tiles.allotBody",
    icon: <IconUserPlus />,
    tone: "bg-teal-100 text-teal-800",
  },
  {
    href: "/uan-for-existing-pf",
    titleKey: "tiles.existingTitle",
    bodyKey: "tiles.existingBody",
    icon: <IconIdCard />,
    tone: "bg-violet-100 text-violet-800",
  },
  {
    href: "/death-claim-nominee",
    titleKey: "tiles.deathTitle",
    bodyKey: "tiles.deathBody",
    icon: <IconUser className="h-5 w-5" />,
    tone: "bg-indigo-100 text-indigo-800",
  },
];

function ServiceTile({
  href,
  onOpen,
  title,
  body,
  icon,
  tone,
}: {
  href?: string;
  onOpen?: () => void;
  title: string;
  body: string;
  icon: ReactNode;
  tone: string;
}) {
  const inner = (
    <>
      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${tone}`}>{icon}</span>
      <h2 className="mt-2.5 line-clamp-2 min-h-[2.75rem] text-base font-bold leading-snug tracking-tight text-navy-950">
        {title}
      </h2>
      <p className="mt-1 line-clamp-2 min-h-[2.5rem] text-[13px] leading-5 text-navy-800">{body}</p>
    </>
  );

  return (
    <div className="relative z-0 aspect-square w-full transition hover:z-20">
      {href ? (
        <Link href={href} className={tileClass}>
          {inner}
        </Link>
      ) : (
        <button type="button" onClick={onOpen} className={tileClass}>
          {inner}
        </button>
      )}
    </div>
  );
}

function LoginForm({ onCreateAccount }: { onCreateAccount: () => void }) {
  const t = useT();
  const { login } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/member";
  const [uan, setUan] = useState("");
  const [password, setPassword] = useState("");
  const [captchaOk, setCaptchaOk] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      className="relative mx-auto w-full max-w-[520px] overflow-hidden rounded-[32px] border border-navy-100 bg-white/95 px-10 py-9 shadow-lift backdrop-blur-sm"
      onSubmit={(e) => {
        e.preventDefault();
        setError(null);
        if (!captchaOk) {
          setError(t("login.captchaRequired"));
          return;
        }
        const result = login(uan, password);
        if (!result.ok) {
          setError(result.code === "uan" ? t("login.invalidUan") : t("login.wrongPassword"));
          return;
        }
        router.push(next.startsWith("/") ? next : "/member");
      }}
    >
      <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-saffron via-navy-600 to-india-green" />
      <h1 className="text-center font-display text-6xl font-semibold text-navy-800">{t("login.welcome")}</h1>
      <p className="mt-2 text-center text-base text-navy-600">{t("login.withUan")}</p>

      {error ? (
        <p className="mt-4 text-sm text-rose-700" role="alert">
          {error}
        </p>
      ) : null}

      <label className="relative mt-8 block">
        <span className="absolute -top-2 left-3 z-10 bg-white px-1 text-xs font-semibold text-navy-700">
          {t("login.uan")}
        </span>
        <span className="flex items-center gap-2 rounded-xl border border-navy-300 px-4">
          <IconUser className="shrink-0 text-navy-500" />
          <input
            id="uan"
            name="uan"
            inputMode="numeric"
            autoComplete="username"
            placeholder={t("login.uanPlaceholder")}
            className="w-full border-0 bg-transparent py-3.5 text-base text-ink outline-none placeholder:text-navy-400"
            value={uan}
            onChange={(e) => setUan(e.target.value.replace(/[^\d]/g, "").slice(0, 12))}
            onPaste={(e) => {
              e.preventDefault();
              setUan(e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 12));
            }}
          />
        </span>
      </label>

      <label className="relative mt-6 block">
        <span className="absolute -top-2 left-3 z-10 bg-white px-1 text-xs font-semibold text-navy-700">
          {t("login.password")}
        </span>
        <span className="flex items-center gap-2 rounded-xl border border-navy-300 px-4">
          <LockIcon />
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            className="w-full border-0 bg-transparent py-3.5 text-base text-ink outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </span>
      </label>
      <div className="mt-2 flex justify-end">
        <Link href="/forgot-password" className="text-xs text-navy-500 hover:text-navy-800 hover:underline">
          {t("login.forgot")}
        </Link>
      </div>

      <div className="mt-6">
        <AccessibleCaptcha variant="outline" onValidChange={setCaptchaOk} />
      </div>

      <div className="mt-8 flex justify-center gap-3">
        <button type="submit" className="btn-primary min-w-[148px] px-8 py-3 text-base">
          {t("login.signIn")}
        </button>
        <button type="button" onClick={onCreateAccount} className="btn-ghost min-w-[148px] px-8 py-3 text-base">
          {t("login.createAccount")}
        </button>
      </div>
    </form>
  );
}

export default function LoginPage() {
  const t = useT();
  const [umangOpen, setUmangOpen] = useState(false);

  return (
    <div className="flex h-svh flex-col overflow-hidden bg-paper">
      <div className="grid min-h-0 flex-1 lg:grid-cols-2">
      <section className="relative hidden min-h-0 flex-col overflow-hidden lg:flex">
        <img
          src="/login/retired-people.png"
          alt=""
          className="absolute inset-0 h-full w-full scale-110 object-cover object-center blur-md"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950/70 via-navy-900/45 to-india-green/25" />
        <div className="animate-login-float pointer-events-none absolute -left-16 top-24 h-56 w-56 rounded-full bg-saffron/25 blur-3xl" />
        <div className="animate-login-float pointer-events-none absolute -right-10 bottom-28 h-64 w-64 rounded-full bg-navy-400/30 blur-3xl [animation-delay:1.5s]" />

        <div className="relative z-10 flex min-h-0 flex-1 flex-col px-6 pb-4 pt-5">
          <header className="shrink-0 text-center">
            <Link href="/" className="inline-block">
              <img
                src="/epfo-logo.png"
                alt={t("login.logoAlt")}
                className="mx-auto h-20 w-20 drop-shadow-lg"
              />
            </Link>
            <p className="mt-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-saffron">
              {t("brand.ministryShort")}
            </p>
            <p className="mt-1.5 font-display text-3xl font-semibold leading-tight text-white drop-shadow">
              {t("brand.org")}
            </p>
            <p className="mx-auto mt-2 max-w-lg text-base leading-relaxed text-white/90">
              {t("login.tagline")}
            </p>
          </header>

          <div className="flex min-h-0 flex-1 items-center justify-center">
            <div className="grid w-full max-w-[42rem] grid-cols-3 grid-rows-2 gap-5">
              {serviceTiles.map((tile) => (
                <ServiceTile
                  key={tile.titleKey}
                  href={"href" in tile ? tile.href : undefined}
                  onOpen={"action" in tile && tile.action === "umang" ? () => setUmangOpen(true) : undefined}
                  title={t(tile.titleKey)}
                  body={t(tile.bodyKey)}
                  icon={tile.icon}
                  tone={tile.tone}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative flex min-h-0 flex-col items-center justify-center overflow-hidden px-6 py-5 sm:px-10">
        <div className="absolute right-4 top-4 z-20 sm:right-8 sm:top-5">
          <AccessToolbar variant="light" />
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-navy-100/70 to-transparent" />
        <img
          src="/epfo-logo.png"
          alt={t("login.logoAlt")}
          className="relative mb-4 h-12 w-12 lg:hidden"
        />
        <div className="relative w-full">
          <Suspense>
            <LoginForm onCreateAccount={() => setUmangOpen(true)} />
          </Suspense>
        </div>
      </section>
      </div>
      <LoginWhatsNewBar />
      <ImportantUpdateModal open={umangOpen} onClose={() => setUmangOpen(false)} />
    </div>
  );
}
