"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ParallaxLayerProps {
  children: ReactNode;
  className?: string;
  /**
   * "hero" translates subtly based on top scroll distance.
   * "media" translates gently as a framed image travels through the viewport.
   */
  mode?: "hero" | "media";
  /** Max pixel shift on desktop/laptop screens. Automatically reduced on mobile. */
  intensity?: number;
}

export function ParallaxLayer({
  children,
  className = "",
  mode = "media",
  intensity = 18,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const desktopQuery = window.matchMedia("(min-width: 768px)");

    let rafId: number | null = null;

    const update = () => {
      rafId = null;

      if (reducedMotionQuery.matches) {
        el.style.transform = "translate3d(0, 0, 0)";
        return;
      }

      // Reduce parallax intensity substantially on mobile for smooth scrolling
      const maxShift = desktopQuery.matches
        ? intensity
        : Math.round(intensity * 0.3);

      if (mode === "hero") {
        const scrollY = window.scrollY;
        const viewportH = window.innerHeight || 900;
        if (scrollY > viewportH * 1.3) return;
        const offset = Math.min(maxShift, scrollY * (desktopQuery.matches ? 0.12 : 0.04));
        el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
        return;
      }

      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight || 900;
      if (rect.bottom < -60 || rect.top > viewportH + 60) return;

      const centerOffset =
        (rect.top + rect.height / 2 - viewportH / 2) / (viewportH / 2);
      const clamped = Math.max(-1, Math.min(1, centerOffset));
      const offset = clamped * maxShift;
      el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
    };

    const schedule = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    reducedMotionQuery.addEventListener("change", schedule);
    desktopQuery.addEventListener("change", schedule);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotionQuery.removeEventListener("change", schedule);
      desktopQuery.removeEventListener("change", schedule);
    };
  }, [mode, intensity]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
