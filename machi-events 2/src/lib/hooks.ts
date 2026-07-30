"use client";

import { useEffect, useState } from "react";

/**
 * SSR-safe media query. Starts `false` on the server and on first client paint,
 * then settles after hydration — so never branch layout-critical markup on it
 * alone; use it for behaviour (sheet vs modal, arrows vs swipe).
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

/** Breakpoints match globals.css: mobile <768, tablet 768–1023, desktop >=1024. */
export const useIsMobile = () => useMediaQuery("(max-width: 767px)");
export const useIsTabletDown = () => useMediaQuery("(max-width: 1023px)");
export const useIsTouch = () => useMediaQuery("(pointer: coarse)");

/** Locks body scroll while a modal / sheet / drawer is open. */
export function useBodyLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const y = window.scrollY;
    document.body.classList.add("is-locked");
    return () => {
      document.body.classList.remove("is-locked");
      window.scrollTo(0, y);
    };
  }, [active]);
}

/** Calls `onClose` on Escape. */
export function useEscape(active: boolean, onClose: () => void) {
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, onClose]);
}
