"use client";

import { WHATSAPP_MESSAGES, getWhatsAppUrl } from "@/lib/business";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function FloatingWhatsAppButton() {
  const href = getWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <div className="animate-fade-up-delay-4 fixed bottom-5 right-4 z-40 sm:bottom-6 sm:right-6">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Hrutheesh Enterprises on WhatsApp"
        className="group relative inline-flex items-center gap-2.5 rounded-full bg-espresso px-3.5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-cream shadow-[0_14px_34px_-10px_rgba(36,21,15,0.55)] ring-1 ring-caramel/45 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-coffee hover:ring-caramel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel active:translate-y-0 active:scale-95 sm:px-5 sm:py-3.5"
      >
        {/* Restrained ambient pulse ring */}
        <span
          aria-hidden="true"
          className="animate-whatsapp-pulse pointer-events-none absolute inset-0 rounded-full ring-2 ring-caramel/45"
        />
        <WhatsAppIcon className="relative h-5 w-5 shrink-0 text-caramel transition-transform duration-300 group-hover:scale-110" />
        <span className="relative hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  );
}
