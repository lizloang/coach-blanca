"use client";

import { useEffect, useRef, type ElementType, type HTMLAttributes, type ReactNode } from "react";

type Props = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  children: ReactNode;
  /** Portion of the element that must be visible, 0–1. */
  threshold?: number;
  /** Margin around the viewport, e.g. "0px 0px -10% 0px". */
  rootMargin?: string;
};

/**
 * Sets data-inview="pending" after hydration and "shown" the first time the
 * element enters the viewport. Each version styles those states in its own
 * CSS. Without JavaScript, or with reduced motion, nothing is ever hidden.
 */
export function InView({ as: Tag = "div", children, threshold = 0.2, rootMargin, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.inview = "shown";
      return;
    }
    el.dataset.inview = "pending";
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset.inview = "shown";
          io.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin]);
  return (
    <Tag ref={ref} {...rest}>
      {children}
    </Tag>
  );
}
