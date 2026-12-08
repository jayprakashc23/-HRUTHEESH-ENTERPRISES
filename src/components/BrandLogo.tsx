"use client";

import { useState } from "react";
import { BUSINESS } from "@/lib/business";

interface BrandLogoProps {
  /**
   * "light" renders cleanly on light surfaces (white/cream header).
   * "dark-surface" places the untouched original logo on a subtle light plaque
   * so original logo colours are never altered, inverted, or lost on Espresso backgrounds.
   */
  surface?: "light" | "dark-surface";
  size?: "sm" | "md" | "lg";
  showWordmarkAlongside?: boolean;
}

export function BrandLogo({
  surface = "light",
  size = "md",
  showWordmarkAlongside = true,
}: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const heightClass =
    size === "sm"
      ? "h-9 max-w-[140px]"
      : size === "lg"
        ? "h-14 max-w-[200px]"
        : "h-11 max-w-[168px]";

  const logoElement = !imgFailed ? (
    // Use standard <img> so the original public/images/logo.png renders at its
    // exact native aspect ratio without distortion, recolouring, or filters.
    <img
      src={BUSINESS.logoPath}
      alt={BUSINESS.name}
      onError={() => setImgFailed(true)}
      className={`${heightClass} w-auto object-contain select-none`}
    />
  ) : (
    <div
      className={`flex items-center gap-2.5 ${
        surface === "dark-surface" ? "text-espresso" : "text-espresso"
      }`}
    >
      <span
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-espresso font-serif text-lg font-semibold tracking-wide text-caramel"
      >
        HE
      </span>
      <div className="leading-tight">
        <span className="block font-serif text-base font-semibold tracking-wide text-espresso sm:text-lg">
          HRUTHEESH
        </span>
        <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-coffee">
          Enterprises
        </span>
      </div>
    </div>
  );

  if (surface === "dark-surface") {
    return (
      <div className="inline-flex items-center gap-3.5">
        <div className="inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm">
          {logoElement}
        </div>
        {showWordmarkAlongside && !imgFailed && (
          <div className="leading-tight">
            <span className="block font-serif text-base font-semibold tracking-wide text-white">
              HRUTHEESH ENTERPRISES
            </span>
            <span className="block text-[11px] uppercase tracking-[0.2em] text-caramel">
              Est. {BUSINESS.establishedYear} · Bengaluru
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-3">
      {logoElement}
      {showWordmarkAlongside && !imgFailed && (
        <div className="hidden leading-tight sm:block">
          <span className="block font-serif text-[15px] font-semibold tracking-[0.04em] text-espresso">
            HRUTHEESH ENTERPRISES
          </span>
          <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-coffee">
            Since {BUSINESS.establishedYear}
          </span>
        </div>
      )}
    </div>
  );
}
