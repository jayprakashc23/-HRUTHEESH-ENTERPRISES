import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";

interface EnquiryCtaBannerProps {
  eyebrow?: string;
  headline?: string;
  description?: string;
  buttonLabel?: string;
}

export function EnquiryCtaBanner({
  eyebrow = "Business Enquiries",
  headline = "Let's Find the Right Beverage Solution for Your Business.",
  description = "Reach out to discuss our coffee and tea powders, premix blends, vending and filter coffee machines, or commercial hygiene supplies tailored to your requirements.",
  buttonLabel = "Get a Quote",
}: EnquiryCtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-espresso py-20 sm:py-24">
      {/* Subtle architectural warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-coffee/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-caramel/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-10 rounded-3xl border border-caramel/20 bg-white/[0.03] p-8 sm:p-12 lg:flex-row lg:items-center lg:p-16">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[1.5px] w-7 bg-caramel" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-caramel">
                {eyebrow}
              </span>
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-[1.18] text-white sm:text-4xl lg:text-[2.625rem]">
              {headline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-cream/80 sm:text-[17px]">
              {description}
            </p>
          </div>

          <div className="flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-caramel px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-espresso shadow-lg shadow-black/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-cream"
            >
              <span>{buttonLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={`tel:${BUSINESS.phones[0].tel}`}
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-cream/25 px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-caramel hover:text-caramel"
            >
              <Phone className="h-4 w-4 text-caramel" aria-hidden="true" />
              <span>Call {BUSINESS.phones[0].display}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
