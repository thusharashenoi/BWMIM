"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "epfo.fontScale";
const SCALES = [0.94, 1, 1.08] as const;

type FontScaleContextValue = {
  scale: number;
  canDecrease: boolean;
  canIncrease: boolean;
  decrease: () => void;
  reset: () => void;
  increase: () => void;
};

const FontScaleContext = createContext<FontScaleContextValue | null>(null);

function applyScale(scale: number) {
  const root = document.documentElement;
  root.style.fontSize = "";
  root.style.setProperty("--text-scale", String(scale));
  root.dataset.textScale = scale === 1 ? "md" : scale < 1 ? "sm" : "lg";
}

export function FontScaleProvider({ children }: { children: React.ReactNode }) {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const stored = Number(window.localStorage.getItem(STORAGE_KEY));
    const next = SCALES.includes(stored as (typeof SCALES)[number]) ? stored : 1;
    setScale(next);
    applyScale(next);
  }, []);

  const value = useMemo<FontScaleContextValue>(() => {
    const index = SCALES.indexOf(scale as (typeof SCALES)[number]);
    const safeIndex = index === -1 ? 1 : index;
    const commit = (next: number) => {
      setScale(next);
      window.localStorage.setItem(STORAGE_KEY, String(next));
      applyScale(next);
    };
    return {
      scale,
      canDecrease: safeIndex > 0,
      canIncrease: safeIndex < SCALES.length - 1,
      decrease: () => commit(SCALES[Math.max(0, safeIndex - 1)]),
      reset: () => commit(1),
      increase: () => commit(SCALES[Math.min(SCALES.length - 1, safeIndex + 1)]),
    };
  }, [scale]);

  return <FontScaleContext.Provider value={value}>{children}</FontScaleContext.Provider>;
}

export function useFontScale() {
  const ctx = useContext(FontScaleContext);
  if (!ctx) throw new Error("useFontScale must be used within FontScaleProvider");
  return ctx;
}
