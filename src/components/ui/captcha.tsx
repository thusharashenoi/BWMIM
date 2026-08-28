"use client";

import { useMemo, useState } from "react";
import { IconRefresh } from "@/components/ui/icons";
import { useT } from "@/lib/i18n/locale-context";

function roll() {
  return {
    a: 2 + Math.floor(Math.random() * 8),
    b: 1 + Math.floor(Math.random() * 8),
  };
}

export function AccessibleCaptcha({
  onValidChange,
}: {
  onValidChange: (valid: boolean) => void;
}) {
  const t = useT();
  const [puzzle, setPuzzle] = useState(roll);
  const [answer, setAnswer] = useState("");
  const [touched, setTouched] = useState(false);
  const expected = useMemo(() => puzzle.a + puzzle.b, [puzzle]);
  const valid = answer.trim() !== "" && Number(answer) === expected;

  return (
    <div className="rounded-2xl border border-navy-100 bg-navy-50/70 p-4">
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-navy-900">{t("login.captcha")}</p>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-700 hover:underline"
          onClick={() => {
            setPuzzle(roll());
            setAnswer("");
            setTouched(false);
            onValidChange(false);
          }}
        >
          <IconRefresh />
          {t("login.captchaRefresh")}
        </button>
      </div>
      <p className="text-sm text-navy-800">{t("login.captchaPrompt", { a: puzzle.a, b: puzzle.b })}</p>
      <input
        inputMode="numeric"
        autoComplete="off"
        aria-label={t("login.captcha")}
        className="input mt-3 max-w-[140px]"
        value={answer}
        onChange={(e) => {
          const next = e.target.value;
          setAnswer(next);
          onValidChange(next.trim() !== "" && Number(next) === expected);
        }}
        onBlur={() => setTouched(true)}
      />
      {touched && !valid ? (
        <p className="mt-2 text-sm text-rose-700" role="alert">
          {answer.trim() ? t("login.captchaWrong") : t("login.captchaRequired")}
        </p>
      ) : null}
    </div>
  );
}
