import { ArrowUpRight, Phone } from "lucide-react";
import { BUSINESS, WHATSAPP_MESSAGES, getWhatsAppUrl } from "@/lib/business";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Reveal } from "@/components/Reveal";

interface EnquiryCtaBannerProps {
  eyebrow?: string;
  headline?: string;
  description?: string;
  buttonLabel?: string;
  whatsappMessage?: string;
}

export function EnquiryCtaBanner({
  eyebrow = "Business Enquiries",
  headline = "Let's Find the Right Beverage Solution for Your Business.",
  description = "Reach out to discuss our coffee and tea powders, premix blends, vending and filter coffee machines, or commercial hygiene supplies tailored to your requirements.",
  buttonLabel = "Get a Quote",
  whatsappMessage = WHATSAPP_MESSAGES.quote,
}: EnquiryCtaBannerProps) {
  const whatsAppUrl = getWhatsAppUrl(whatsappMessage);
  return (
    <section className="relative overflow-hidden border-t border-caramel/20 bg-[#1B0F0A] py-20 sm:py-24">
      {/* Subtle architectural warmth */}
      <div
        aria-hidden="true"
        className="animate-ambient-glow pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-coffee/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-ambient-glow pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-caramel/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-3xl border border-caramel/30 bg-gradient-to-br from-white/[0.07] via-white/[0.03] to-transparent p-8 shadow-[0_28px_64px_-28px_rgba(0,0,0,0.75)] backdrop-blur-sm sm:p-12 lg:p-16">
            {/* Warm metallic top edge sheen */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-caramel/75 to-transparent"
            />
            <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="mb-4 inline-flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-[1.5px] w-8 bg-gradient-to-r from-caramel to-caramel/30"
                  />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-caramel">
                    {eyebrow}
                  </span>
                </div>
                <h2 className="text-balance font-serif text-3xl font-semibold leading-[1.15] tracking-[-0.015em] text-white sm:text-4xl lg:text-[2.65rem]">
                  {headline}
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.7] text-cream/85 sm:text-[17px]">
                  {description}
                </p>
              </div>

              <div className="flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-gradient-to-r from-caramel via-[#E0B57A] to-caramel px-8 py-4 text-xs font-semibold uppercase tracking-[0.17em] text-espresso shadow-[0_14px_34px_-10px_rgba(213,166,107,0.5)] ring-1 ring-white/25 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_18px_40px_-10px_rgba(213,166,107,0.65)] active:translate-y-0 active:scale-[0.98]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110" />
                  <span>{buttonLabel}</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={`tel:${BUSINESS.phones[0].tel}`}
                  className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-cream/30 bg-white/[0.04] px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-caramel hover:bg-white/[0.08] hover:text-caramel active:translate-y-0 active:scale-[0.98]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-caramel" aria-hidden="true" />
                  <span>Call {BUSINESS.phones[0].display}</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
