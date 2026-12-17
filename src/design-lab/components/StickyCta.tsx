"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A bar that appears once the hero has scrolled away and hides again while
 * the final contact section is on screen, so the call to action is never
 * shown twice at once. Visibility is a data attribute; each version styles it.
 */
export function StickyCta({
  after,
  hideOn,
  className,
  children,
}: {
  /** id of the element that must be out of view first (usually the hero). */
  after: string;
  /** ids of elements that hide the bar while visible. */
  hideOn: string[];
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const bar = ref.current;
    const start = document.getElementById(after);
    if (!bar || !start || !("IntersectionObserver" in window)) return;
    let pastStart = false;
    const hiding = new Set<string>();
    const update = () => {
      bar.dataset.visible = String(pastStart && hiding.size === 0);
    };
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === start) pastStart = !e.isIntersecting && e.boundingClientRect.top < 0;
        else if (e.isIntersecting) hiding.add(e.target.id);
        else hiding.delete(e.target.id);
      }
      update();
    });
    io.observe(start);
    hideOn.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [after, hideOn]);
  return (
    <div ref={ref} data-visible="false" className={className}>
      {children}
    </div>
  );
}
