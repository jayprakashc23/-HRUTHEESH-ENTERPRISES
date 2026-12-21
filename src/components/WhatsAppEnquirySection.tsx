"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, CheckCircle2, Mail, Phone } from "lucide-react";
import {
  BUSINESS,
  buildWhatsAppEnquiryMessage,
  getWhatsAppUrl,
} from "@/lib/business";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const QUICK_TOPICS = [
  { label: "General Enquiry", value: "" },
  { label: "Water Dispensers", value: "Atlantis Water Dispensers" },
  {
    label: "Filter Coffee & Machines",
    value: "Filter Coffee & Filter Coffee Machines",
  },
  {
    label: "Tea Mix Powder & Tea Bags",
    value: "Tea Mix Powder & Tea Bags",
  },
  {
    label: "Premix Coffee & Vending Machines",
    value: "Premix Coffee Powder & Premix Coffee Machines",
  },
  {
    label: "Pantry Essentials (Sugar, Boost, Horlicks)",
    value: "Pantry Essentials (Sugar, Jaggery, Stirrers, Horlicks & Boost)",
  },
  {
    label: "Clean & Hygiene Products",
    value: "Clean and Hygiene Products (Domex, Lifebuoy & Vim 5L)",
  },
] as const;

function ProductQuerySync({
  onSelectTopic,
}: {
  onSelectTopic: (topic: string) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const productParam = searchParams.get("product");
    if (productParam && productParam.trim()) {
      onSelectTopic(productParam.trim());
    }
  }, [searchParams, onSelectTopic]);

  return null;
}

export function WhatsAppEnquirySection() {
  const [selectedTopic, setSelectedTopic] = useState<string>("");

  const handleSelectFromUrl = useCallback((topic: string) => {
    setSelectedTopic(topic);
  }, []);

  const prefilledMessage = buildWhatsAppEnquiryMessage(
    selectedTopic || undefined
  );
  const whatsAppHref = getWhatsAppUrl(prefilledMessage);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-espresso/12 bg-white p-7 shadow-[0_20px_52px_-26px_rgba(36,21,15,0.24)] sm:p-10">
      <Suspense fallback={null}>
        <ProductQuerySync onSelectTopic={handleSelectFromUrl} />
      </Suspense>

      {/* Subtle warm top metallic highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-espresso via-caramel to-espresso"
      />

      {/* Section Header */}
      <div className="border-b border-espresso/10 pb-6">
        <div className="inline-flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-[1.5px] w-7 bg-gradient-to-r from-caramel to-caramel/35"
          />
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-coffee">
            Direct WhatsApp Enquiry
          </span>
        </div>
        <h2 className="mt-2.5 font-serif text-3xl font-semibold leading-tight text-espresso sm:text-[2.15rem]">
          Send Your Enquiry Directly on WhatsApp
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-charcoal/80 sm:text-[15.5px]">
          Connect instantly with our Bengaluru team at{" "}
          <strong className="font-semibold text-espresso">
            {BUSINESS.whatsappDisplay}
          </strong>{" "}
          for product details, commercial pricing, vending machine options, and
          bulk supply enquiries — no sign-up or waiting required.
        </p>
      </div>

      {/* Optional 1-tap topic selector to personalize the pre-filled WhatsApp message */}
      <div className="mt-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-coffee">
          Optional: Select a Product or Service
        </p>
        <div
          role="group"
          aria-label="Choose a product or service to pre-fill in WhatsApp"
          className="mt-3 flex flex-wrap gap-2"
        >
          {QUICK_TOPICS.map((topic) => {
            const isSelected = selectedTopic === topic.value;
            return (
              <button
                key={topic.label}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedTopic(topic.value)}
                className={`cursor-pointer rounded-full px-3.5 py-2 text-xs font-semibold tracking-wide transition-all duration-200 active:scale-[0.97] ${
                  isSelected
                    ? "bg-espresso text-white shadow-sm ring-1 ring-caramel/40"
                    : "border border-espresso/15 bg-cream/60 text-espresso hover:border-coffee hover:bg-cream"
                }`}
              >
                {topic.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Primary WhatsApp CTA */}
      <div className="mt-7 rounded-2xl border border-caramel/35 bg-gradient-to-br from-espresso via-espresso to-[#2E1A12] p-6 text-cream shadow-md sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-caramel">
              Official WhatsApp Business
            </p>
            <p className="mt-1 font-serif text-2xl font-semibold text-white">
              {BUSINESS.whatsappDisplay}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-cream/75">
              Opens WhatsApp with a structured, ready-to-send enquiry message.
            </p>
          </div>

          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-full shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-gradient-to-r from-caramel via-[#E0B57A] to-caramel px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-espresso shadow-[0_14px_32px_-10px_rgba(213,166,107,0.55)] ring-1 ring-white/25 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel active:translate-y-0 active:scale-[0.98] sm:w-auto"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0 text-espresso transition-transform duration-200 group-hover:scale-110" />
            <span>Send Enquiry on WhatsApp</span>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-cream/12 pt-4 text-xs text-cream/80 sm:grid-cols-3">
          <li className="flex items-center gap-2">
            <CheckCircle2
              className="h-3.5 w-3.5 shrink-0 text-caramel"
              aria-hidden="true"
            />
            <span>Opens in WhatsApp app / web</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2
              className="h-3.5 w-3.5 shrink-0 text-caramel"
              aria-hidden="true"
            />
            <span>Pre-filled enquiry format</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2
              className="h-3.5 w-3.5 shrink-0 text-caramel"
              aria-hidden="true"
            />
            <span>Direct Bengaluru team reply</span>
          </li>
        </ul>
      </div>

      {/* Transparent Pre-filled Message Preview */}
      <div className="mt-6 rounded-2xl border border-espresso/10 bg-cream/70 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-coffee">
            Pre-filled WhatsApp Message Preview
          </p>
          <span className="text-[11px] font-medium text-charcoal/65">
            Editable in WhatsApp before sending
          </span>
        </div>
        <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-espresso/8 bg-white p-4 font-sans text-xs leading-relaxed text-espresso/90 sm:text-[13px]">
          {prefilledMessage}
        </pre>
      </div>

      {/* Alternative Direct Contact Methods */}
      <div className="mt-7 border-t border-espresso/10 pt-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-coffee">
          Alternative Direct Contact
        </p>
        <div className="mt-3.5 flex flex-wrap items-center gap-3">
          {BUSINESS.phones.map((phone) => (
            <a
              key={phone.tel}
              href={`tel:${phone.tel}`}
              className="inline-flex items-center gap-2 rounded-full border border-espresso/18 bg-cream/55 px-4 py-2.5 text-xs font-semibold tracking-wide text-espresso transition-all duration-200 hover:-translate-y-0.5 hover:border-coffee hover:bg-cream hover:text-coffee active:translate-y-0 active:scale-[0.98]"
            >
              <Phone
                className="h-3.5 w-3.5 shrink-0 text-coffee"
                aria-hidden="true"
              />
              <span>Call {phone.display}</span>
            </a>
          ))}
          <a
            href={`mailto:${BUSINESS.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-espresso/18 bg-cream/55 px-4 py-2.5 text-xs font-semibold tracking-wide text-espresso transition-all duration-200 hover:-translate-y-0.5 hover:border-coffee hover:bg-cream hover:text-coffee active:translate-y-0 active:scale-[0.98]"
          >
            <Mail
              className="h-3.5 w-3.5 shrink-0 text-coffee"
              aria-hidden="true"
            />
            <span className="break-all">{BUSINESS.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
