"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpStatProps {
  /** Exact final value displayed at rest and in SSR HTML. */
  value: number;
  /** Optional starting value when animating into view (e.g. 2000 for year 2017). */
  from?: number;
  /** Animation duration in milliseconds. */
  durationMs?: number;
  /** Optional text appended after the number (e.g. " Employees"). */
  suffix?: string;
  className?: string;
}

export function CountUpStat({
  value,
  from = 0,
  durationMs = 900,
  suffix = "",
  className = "",
}: CountUpStatProps) {
  const spanRef = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef(false);
  // Render exact final value on SSR & initial paint to guarantee accuracy and zero layout shift
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    const node = spanRef.current;
    if (!node || hasAnimatedRef.current) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      hasAnimatedRef.current = true;
      setDisplayValue(value);
      return;
    }

    let rafId: number | null = null;

    const startAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      const start = Math.min(from, value);
      const delta = value - start;
      if (delta <= 0) {
        setDisplayValue(value);
        return;
      }

      const startTime = performance.now();
      setDisplayValue(start);

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        // Smooth cubic ease-out
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(start + delta * eased);
        setDisplayValue(current);

        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setDisplayValue(value);
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.unobserve(entry.target);
            startAnimation();
            break;
          }
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [value, from, durationMs]);

  return (
    <span ref={spanRef} className={`tabular-nums ${className}`}>
      {displayValue}
      {suffix}
    </span>
  );
}
