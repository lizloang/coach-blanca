"use client";

import { useEffect } from "react";

/**
 * Fades the page background between section colors while scrolling. Each
 * section declares its color with `data-bg`; the one crossing the middle of
 * the screen sets `data-page-bg` on <html> (the background fades) and, half
 * a fade later, `data-page-fg` (text switches color in one step).
 * Without JavaScript, or with reduced motion, sections keep their own solid
 * backgrounds and nothing changes.
 */
export function ScrollBackground() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    const sections = document.querySelectorAll<HTMLElement>("section[data-bg]");
    if (sections.length === 0) return;
    root.dataset.scrollBg = "on";
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const color = (entry.target as HTMLElement).dataset.bg;
          root.dataset.pageBg = color;
          window.clearTimeout(timer);
          timer = window.setTimeout(() => {
            root.dataset.pageFg = color;
          }, 300);
        }
      },
      // A one-pixel line across the middle of the screen.
      { rootMargin: "-50% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      delete root.dataset.pageFg;
      delete root.dataset.scrollBg;
      delete root.dataset.pageBg;
    };
  }, []);
  return null;
}
