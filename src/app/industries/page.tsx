import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from "@/lib/business";
import { INDUSTRIES } from "@/lib/catalog";
import { PageHero } from "@/components/PageHero";
import { EnquiryCtaBanner } from "@/components/EnquiryCtaBanner";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Discover how HRUTHEESH ENTERPRISES' coffee, tea, premix, vending machine, and commercial hygiene product categories can support corporate offices, hotels, restaurants, retailers, educational institutions, and commercial establishments.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Commercial Applications"
        title="Industries Our Product Range Can Serve"
        description="Explore how our coffee and tea products, premixes, vending and filter coffee machines, and commercial hygiene supplies align with the everyday needs of distinct business sectors."
        breadcrumbLabel="Industries"
      />

      {/* Transparent Framing Strip */}
      <section className="border-b border-espresso/10 bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Reveal variant="fade">
            <p className="text-sm leading-relaxed text-charcoal/80">
              <strong className="font-semibold text-espresso">
                Tailored to your business setting:
              </strong>{" "}
              The sectors below illustrate how our product categories can be
              configured for different commercial environments. Reach out directly
              to discuss requirements specific to your facility.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 6 Industry Sector Cards */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            {INDUSTRIES.map((sector, idx) => (
              <Reveal key={sector.id} variant="scale" delayMs={(idx % 2) * 90}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-espresso/10 bg-cream/45 shadow-[0_12px_36px_-22px_rgba(36,21,15,0.22)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-caramel/70 hover:bg-cream hover:shadow-[0_22px_48px_-22px_rgba(36,21,15,0.28)]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-espresso/10">
                    <Image
                      src={sector.image}
                      alt={sector.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-5 rounded-full bg-white/95 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-espresso shadow-sm">
                      0{idx + 1} · {sector.name}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-7 sm:p-8">
                    <h2 className="font-serif text-2xl font-semibold text-espresso sm:text-[1.75rem]">
                      {sector.name}
                    </h2>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-coffee">
                      {sector.tagline}
                    </p>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-charcoal/85 sm:text-[15px]">
                      {sector.description}
                    </p>

                    <div className="mt-6 border-t border-espresso/10 pt-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-coffee">
                        Relevant Product Categories
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {sector.relevantCategories.map((cat) => (
                          <Link
                            key={cat.categoryId}
                            href={`/products?category=${cat.categoryId}`}
                            className="group/pill inline-flex items-center gap-1 rounded-full border border-espresso/12 bg-white px-3.5 py-1.5 text-xs font-medium text-espresso transition-all duration-200 hover:border-coffee hover:bg-espresso hover:text-white active:scale-[0.97]"
                          >
                            <span>{cat.label}</span>
                            <ArrowRight
                              className="h-3 w-3 text-caramel transition-transform duration-200 group-hover/pill:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7">
                      <a
                        href={getWhatsAppUrl(
                          WHATSAPP_MESSAGES.industry(sector.name)
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-coffee active:translate-y-0 active:scale-[0.98]"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 text-caramel transition-transform duration-200 group-hover/btn:scale-110" />
                        <span>Enquire for {sector.name}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-caramel transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <EnquiryCtaBanner
        eyebrow="Commercial Supply Enquiries"
        headline="Let's Find the Right Beverage Solution for Your Business."
        description="Share your sector and product preferences with HRUTHEESH ENTERPRISES to receive direct guidance from our Bengaluru team."
        buttonLabel="Get a Quote"
        whatsappMessage={WHATSAPP_MESSAGES.quote}
      />
    </>
  );
}
