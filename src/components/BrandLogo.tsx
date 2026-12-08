"use client";

import { useEffect, useRef, useState } from "react";
import { BUSINESS } from "@/lib/business";

interface BrandLogoProps {
  /**
   * Server-verified path to the original company logo inside public/, or null
   * when no image file has been placed yet.
   */
  logoSrc?: string | null;
  /**
   * "light" renders cleanly on light surfaces (white/cream header).
   * "dark-surface" renders on Espresso backgrounds (footer), placing any
   * original logo image on a light plaque so original colours stay untouched.
   */
  surface?: "light" | "dark-surface";
  size?: "sm" | "md" | "lg";
  showWordmarkAlongside?: boolean;
}

export function BrandLogo({
  logoSrc = null,
  surface = "light",
  size = "md",
  showWordmarkAlongside = true,
}: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Catch any image error that happened before React hydration attached onError
  useEffect(() => {
    setImgFailed(false);
  }, [logoSrc]);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setImgFailed(true);
    }
  }, [logoSrc]);

  const hasValidLogoImage = Boolean(logoSrc) && !imgFailed;

  const heightClass =
    size === "sm"
      ? "h-8 max-w-[120px] sm:h-9 sm:max-w-[136px]"
      : size === "lg"
        ? "h-12 max-w-[180px] sm:h-14 sm:max-w-[200px]"
        : "h-9 max-w-[132px] sm:h-10 sm:max-w-[152px] xl:h-11 xl:max-w-[168px]";

  const monogramClass =
    size === "sm"
      ? "h-8 w-8 text-sm"
      : size === "lg"
        ? "h-12 w-12 text-xl"
        : "h-9 w-9 text-sm sm:h-10 sm:w-10 sm:text-base";

  if (surface === "dark-surface") {
    return (
      <div className="inline-flex shrink-0 items-center gap-3">
        {hasValidLogoImage && logoSrc ? (
          <div className="inline-flex shrink-0 items-center rounded-xl bg-white px-3 py-1.5 shadow-sm">
            {/* Standard <img> preserves exact native aspect ratio and colours */}
            <img
              ref={imgRef}
              src={logoSrc}
              alt={`${BUSINESS.shortName} company logo`}
              onError={() => setImgFailed(true)}
              className={`${heightClass} w-auto object-contain select-none`}
            />
          </div>
        ) : (
          <span
            aria-hidden="true"
            className={`inline-flex shrink-0 items-center justify-center rounded-lg border border-caramel/45 bg-white/[0.06] font-serif font-semibold tracking-wide text-caramel ${monogramClass}`}
          >
            HE
          </span>
        )}

        {showWordmarkAlongside && (
          <div className="leading-tight whitespace-nowrap">
            <span className="block font-serif text-base font-semibold tracking-[0.04em] text-white sm:text-[17px]">
              HRUTHEESH ENTERPRISES
            </span>
            <span className="mt-0.5 block text-[10.5px] font-medium uppercase tracking-[0.2em] text-caramel">
              Est. {BUSINESS.establishedYear} · {BUSINESS.address.city}
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="inline-flex shrink-0 items-center gap-2.5 sm:gap-3">
      {hasValidLogoImage && logoSrc ? (
        // Standard <img> preserves exact native aspect ratio and original colours
        <img
          ref={imgRef}
          src={logoSrc}
          alt={`${BUSINESS.shortName} company logo`}
          onError={() => setImgFailed(true)}
          className={`${heightClass} w-auto shrink-0 object-contain select-none`}
        />
      ) : (
        <span
          aria-hidden="true"
          className={`inline-flex shrink-0 items-center justify-center rounded-lg border border-caramel/35 bg-espresso font-serif font-semibold tracking-wide text-caramel shadow-sm ${monogramClass}`}
        >
          HE
        </span>
      )}

      {showWordmarkAlongside && (
        <div className="leading-none whitespace-nowrap">
          <span className="block font-serif text-[15px] font-semibold tracking-[0.05em] text-espresso sm:text-[16.5px] xl:text-[18px]">
            HRUTHEESH
          </span>
          <span className="mt-1 block text-[9.5px] font-semibold uppercase tracking-[0.24em] text-coffee sm:text-[10px]">
            Enterprises
          </span>
        </div>
      )}
    </div>
  );
}
