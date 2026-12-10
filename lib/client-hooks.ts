"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** Today's local date as YYYY-MM-DD in the browser; null during server render and hydration. */
export function useToday(): string | null {
  return useSyncExternalStore(
    noop,
    () => {
      const n = new Date();
      return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
    },
    () => null,
  );
}

export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia("(prefers-reduced-motion: reduce)");
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

export function useScrolledPast(y: number): boolean {
  return useSyncExternalStore(
    (cb) => {
      window.addEventListener("scroll", cb, { passive: true });
      return () => window.removeEventListener("scroll", cb);
    },
    () => window.scrollY > y,
    () => false,
  );
}

type Lang = "en" | "zh";
const LANG_EVENT = "har-lang";

/** Interface language preference, persisted in localStorage. */
export function useLang(): [Lang, (l: Lang) => void] {
  const lang = useSyncExternalStore(
    (cb) => {
      window.addEventListener(LANG_EVENT, cb);
      window.addEventListener("storage", cb);
      return () => {
        window.removeEventListener(LANG_EVENT, cb);
        window.removeEventListener("storage", cb);
      };
    },
    (): Lang => {
      try {
        return localStorage.getItem("har-lang") === "zh" ? "zh" : "en";
      } catch {
        return "en";
      }
    },
    (): Lang => "en",
  );
  const set = (l: Lang) => {
    try {
      localStorage.setItem("har-lang", l);
    } catch {}
    window.dispatchEvent(new Event(LANG_EVENT));
  };
  return [lang, set];
}
