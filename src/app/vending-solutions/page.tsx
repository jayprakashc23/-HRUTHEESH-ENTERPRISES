import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Coffee } from "lucide-react";
import { VENDING_SOLUTIONS } from "@/lib/catalog";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { EnquiryCtaBanner } from "@/components/EnquiryCtaBanner";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Vending Solutions",
  description:
    "Explore commercial tea vending machines, coffee vending machines, and filter coffee machines supplied by HRUTHEESH ENTERPRISES in Bengaluru.",
};

const CONSUMABLE_PAIRINGS = [
  {
    title: "Tea & Flavoured Premixes",
    items: ["Tea Premix Powder", "Lemon Tea Premix", "Badam Premix"],
    href: "/products?category=premix-products",
  },
  {
    title: "Coffee & Roasted Beans",
    items: ["Filter Coffee Powder", "Coffee Beans", "Coffee Premix Powder"],
    href: "/products?category=coffee-products",
  },
  {
    title: "Traditional Tea & Malted Beverages",
    items: ["Assam Tea Powder", "Tea Bags", "Boost and Horlicks"],
    href: "/products?category=tea-products",
  },
] as const;

export default function VendingSolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Commercial Beverage Equipment"
        title="Vending & Filter Coffee Machine Solutions"
        description="Practical commercial tea vending machines, coffee vending machines, and filter coffee machines supplied alongside our beverage powders and premix blends."
        breadcrumbLabel="Vending Solutions"
      />

      {/* Machine Showcases */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-24 px-4 sm:px-6 lg:px-8">
          {VENDING_SOLUTIONS.map((machine, idx) => {
            const isReversed = idx % 2 === 1;
            const enquiryHref = `/contact?product=${encodeURIComponent(
              machine.name
            )}#enquiry-form`;

            return (
              <Reveal key={machine.id}>
                <article className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
                  {/* Photograph */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-espresso/12 bg-cream shadow-[0_24px_60px_-28px_rgba(36,21,15,0.28)]">
                      <Image
                        src={machine.image}
                        alt={machine.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="mb-3 inline-flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="h-[1.5px] w-7 bg-caramel"
                      />
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-coffee">
                        {machine.eyebrow}
                      </span>
                    </div>

                    <h2 className="font-serif text-3xl font-semibold leading-tight text-espresso sm:text-4xl">
                      {machine.name}
                    </h2>

                    <p className="mt-4 text-base leading-relaxed text-charcoal/85">
                      {machine.description}
                    </p>

                    <div className="mt-6 rounded-2xl border border-espresso/10 bg-cream p-5">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-coffee">
                        <Coffee className="h-4 w-4 text-caramel" aria-hidden="true" />
                        <span>Recommended Beverage Pairing</span>
                      </div>
                      <p className="mt-2 text-sm font-medium text-espresso">
                        {machine.pairingNote}
                      </p>
                    </div>

                    <div className="mt-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coffee">
                        Well-Suited Environments
                      </p>
                      <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {machine.suitableFor.map((place) => (
                          <li
                            key={place}
                            className="flex items-center gap-2.5 text-sm text-charcoal/85"
                          >
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-espresso text-caramel">
                              <Check className="h-3 w-3" aria-hidden="true" />
                            </span>
                            <span>{place}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <Link
                        href={enquiryHref}
                        className="inline-flex items-center gap-2 rounded-full bg-espresso px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-coffee"
                      >
                        <span>Enquire About {machine.name}</span>
                        <ArrowUpRight className="h-4 w-4 text-caramel" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Beverage Pairing Overview */}
      <section className="border-t border-espresso/10 bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Complete Counter Supply"
            title="Pair Your Machine With Our Beverage Portfolio"
            description="Coordinate your commercial dispensing machine together with our coffee powders, tea blends, and premix options for straightforward replenishment."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CONSUMABLE_PAIRINGS.map((group, idx) => (
              <Reveal key={group.title} delayMs={idx * 70}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-espresso/10 bg-white p-7">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-espresso">
                      {group.title}
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm text-charcoal/85"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-caramel"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={group.href}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-coffee transition-colors hover:text-espresso"
                  >
                    <span>View Products</span>
                    <ArrowRight className="h-3.5 w-3.5 text-caramel" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <EnquiryCtaBanner
        eyebrow="Machine Enquiries"
        headline="Discuss Vending & Filter Coffee Machines With Our Team."
        description="Tell us about your workplace or hospitality counter so we can share suitable tea vending, coffee vending, or filter coffee machine options."
        buttonLabel="Enquire Now"
      />
    </>
  );
}
