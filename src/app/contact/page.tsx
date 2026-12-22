import type { Metadata } from "next";
import {
  ArrowUpRight,
  Building2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { BUSINESS, WHATSAPP_MESSAGES, getWhatsAppUrl } from "@/lib/business";
import { PageHero } from "@/components/PageHero";
import { WhatsAppEnquirySection } from "@/components/WhatsAppEnquirySection";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact HRUTHEESH ENTERPRISES in Bengaluru for coffee, tea, premix powders, vending and filter coffee machines, and commercial hygiene supplies.",
};

export default function ContactPage() {
  const whatsAppUrl = getWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact HRUTHEESH ENTERPRISES"
        description="Speak directly with our Bengaluru office regarding coffee and tea products, premixes, commercial vending and filter coffee machines, or commercial hygiene supplies."
        breadcrumbLabel="Contact Us"
      />

      <section className="bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Direct Business Contact Cards */}
            <div className="space-y-6 lg:col-span-5">
              <Reveal>
                <div className="rounded-3xl bg-espresso p-7 text-cream shadow-lg sm:p-9">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-caramel">
                  Direct Contact Details
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-white">
                  Bengaluru Office
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-cream/75">
                  Reach out by phone or email for product availability,
                  commercial supply discussions, and machine enquiries.
                </p>

                <ul className="mt-8 space-y-6 text-sm">
                  {/* Phones */}
                  <li className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-caramel">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-caramel">
                        Phone Numbers
                      </p>
                      <div className="mt-1.5 flex flex-col gap-1 text-base font-medium text-white">
                        {BUSINESS.phones.map((phone) => (
                          <a
                            key={phone.tel}
                            href={`tel:${phone.tel}`}
                            className="transition-colors hover:text-caramel"
                          >
                            {phone.display}
                          </a>
                        ))}
                      </div>
                    </div>
                  </li>

                  {/* Email */}
                  <li className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-caramel">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-caramel">
                        Email Address
                      </p>
                      <a
                        href={`mailto:${BUSINESS.email}`}
                        className="mt-1.5 inline-block break-all text-base font-medium text-white transition-colors hover:text-caramel"
                      >
                        {BUSINESS.email}
                      </a>
                    </div>
                  </li>

                  {/* Address */}
                  <li className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-caramel">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-caramel">
                        Business Address
                      </p>
                      <address className="mt-1.5 not-italic leading-relaxed text-cream/85">
                        {BUSINESS.address.full}
                      </address>
                      <a
                        href={BUSINESS.maps.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-caramel transition-colors hover:text-cream"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </li>
                </ul>

                {/* Primary WhatsApp direct contact button */}
                <div className="mt-8 border-t border-cream/15 pt-6">
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-caramel via-[#E0B57A] to-caramel px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-espresso shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 active:scale-[0.98]"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-espresso transition-transform duration-200 group-hover:scale-110" />
                    <span>Send Enquiry on WhatsApp</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
              </Reveal>

              {/* Registration Snapshot */}
              <Reveal delayMs={110}>
              <div className="rounded-3xl border border-espresso/12 bg-white p-7">
                <div className="flex items-center gap-2.5 text-coffee">
                  <Building2 className="h-4 w-4 text-caramel" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                    Business Credentials
                  </span>
                </div>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-espresso/8 pb-2.5">
                    <dt className="text-charcoal/70">Proprietor</dt>
                    <dd className="text-right font-semibold text-espresso">
                      {BUSINESS.proprietor}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-espresso/8 pb-2.5">
                    <dt className="text-charcoal/70">Business Type</dt>
                    <dd className="text-right font-medium text-espresso">
                      {BUSINESS.businessType}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-espresso/8 pb-2.5">
                    <dt className="text-charcoal/70">Nature of Business</dt>
                    <dd className="text-right font-medium text-espresso">
                      {BUSINESS.natureOfBusiness}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-charcoal/70">GSTIN</dt>
                    <dd className="text-right font-mono text-xs font-semibold tracking-wider text-espresso">
                      {BUSINESS.gstin}
                    </dd>
                  </div>
                </dl>
              </div>
              </Reveal>
            </div>

            {/* Right Column: Direct WhatsApp Enquiry Section */}
            <Reveal delayMs={90} className="scroll-mt-32 lg:col-span-7">
              <div id="whatsapp-enquiry" className="scroll-mt-32">
                <WhatsAppEnquirySection />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Google Maps Location Section */}
      <section id="location-map" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="mb-3 inline-flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-[1.5px] w-7 bg-caramel" />
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-coffee">
                    Location Map
                  </span>
                </div>
                <h2 className="font-serif text-3xl font-semibold text-espresso sm:text-4xl">
                  Find Us in Vallabha Nagar, Bikasipura, Bengaluru
                </h2>
                <p className="mt-2.5 text-sm text-charcoal/80 sm:text-base">
                  Visit our Bengaluru office or open turn-by-turn directions in
                  Google Maps.
                </p>
              </div>

              <a
                href={BUSINESS.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-espresso/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-espresso transition-all duration-200 hover:-translate-y-0.5 hover:border-coffee hover:bg-espresso hover:text-white active:translate-y-0 active:scale-[0.98]"
              >
                <span>Get Directions</span>
                <ExternalLink
                  className="h-3.5 w-3.5 text-caramel transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>

          <Reveal variant="scale" delayMs={100}>
            <div className="mt-8 overflow-hidden rounded-3xl border border-espresso/12 bg-cream shadow-[0_18px_48px_-28px_rgba(36,21,15,0.28)]">
              <iframe
                title={`Google Maps location for ${BUSINESS.name}, Bengaluru`}
                src={BUSINESS.maps.embedUrl}
                width="100%"
                height="440"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[320px] w-full border-0 sm:h-[400px] lg:h-[460px]"
              />
              <div className="flex flex-col items-start justify-between gap-3 border-t border-espresso/10 bg-cream px-5 py-4 sm:flex-row sm:items-center sm:px-7">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-coffee"
                    aria-hidden="true"
                  />
                  <address className="not-italic text-sm font-medium leading-relaxed text-espresso">
                    {BUSINESS.address.full}
                  </address>
                </div>
                <span className="shrink-0 font-mono text-xs font-medium tracking-wide text-coffee">
                  {BUSINESS.maps.coordinates.lat}, {BUSINESS.maps.coordinates.lng}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
