import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Calendar,
  Factory,
  FileText,
  MapPin,
  UserCheck,
  Users,
} from "lucide-react";
import { BUSINESS, WHATSAPP_MESSAGES } from "@/lib/business";
import { PRODUCT_CATEGORIES } from "@/lib/catalog";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { EnquiryCtaBanner } from "@/components/EnquiryCtaBanner";
import { Reveal } from "@/components/Reveal";
import { CountUpStat } from "@/components/CountUpStat";
import { ParallaxLayer } from "@/components/ParallaxLayer";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about HRUTHEESH ENTERPRISES, a Bengaluru-based coffee, tea, vending machine, and commercial hygiene business established in 2017 by SK Muneere Gowda.",
};

const COMPANY_FACTS = [
  {
    icon: Building2,
    label: "Business Name",
    value: BUSINESS.name,
  },
  {
    icon: Calendar,
    label: "Year Established",
    value: String(BUSINESS.establishedYear),
    countUp: { value: BUSINESS.establishedYear, from: 2000, suffix: "" },
  },
  {
    icon: UserCheck,
    label: "Proprietor",
    value: BUSINESS.proprietor,
  },
  {
    icon: FileText,
    label: "Business Type",
    value: BUSINESS.businessType,
  },
  {
    icon: Factory,
    label: "Nature of Business",
    value: BUSINESS.natureOfBusiness,
  },
  {
    icon: Users,
    label: "Team Size",
    value: `${BUSINESS.employees} Employees`,
    countUp: { value: BUSINESS.employees, from: 1, suffix: " Employees" },
  },
  {
    icon: FileText,
    label: "GSTIN",
    value: BUSINESS.gstin,
    mono: true,
  },
  {
    icon: MapPin,
    label: "Location",
    value: `${BUSINESS.address.city}, ${BUSINESS.address.state}`,
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Company Profile"
        title="About HRUTHEESH ENTERPRISES"
        description="A Bengaluru-based manufacturing and trading enterprise established in 2017, focused on dependable coffee, tea, vending machine, and commercial hygiene supplies."
        breadcrumbLabel="About Us"
      />

      {/* Company Story Section */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <SectionHeading
                eyebrow="Our Story & Background"
                title="Serving Commercial Beverage & Hygiene Needs Since 2017"
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-charcoal/85">
                <p>
                  Established in <strong>{BUSINESS.establishedYear}</strong>,{" "}
                  <strong>{BUSINESS.name}</strong> operates from Doddakalasandra
                  on Kanakapura Main Road in Bengaluru, Karnataka. Founded and
                  led by proprietor <strong>{BUSINESS.proprietor}</strong> as a{" "}
                  {BUSINESS.businessType.toLowerCase()}, the business brings
                  together {BUSINESS.natureOfBusiness.toLowerCase()} capabilities
                  under one roof.
                </p>
                <p>
                  With a focused team of <strong>{BUSINESS.employees} employees</strong>,
                  we concentrate on everyday essentials that commercial spaces
                  depend on: traditional filter coffee powder, roasted coffee
                  beans, Assam tea powder, tea bags, instant beverage premixes,
                  Boost and Horlicks, commercial tea, coffee, and filter coffee
                  machines, as well as commercial cleaning, hygiene, and
                  housekeeping supplies.
                </p>
                <p>
                  By combining beverage products, dispensing machines, and
                  commercial hygiene essentials in a single catalogue, we make
                  it straightforward for offices, hospitality venues, retailers,
                  and institutions to coordinate their routine sourcing directly
                  with our Bengaluru office.
                </p>
              </div>
            </Reveal>

            <Reveal variant="scale" delayMs={100} className="lg:col-span-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-espresso/10 bg-cream sm:col-span-12">
                  <ParallaxLayer
                    mode="media"
                    intensity={12}
                    className="relative -top-4 h-[calc(100%+2rem)] w-full"
                  >
                    <Image
                      src="/images/photos/about-coffee-craft.jpg"
                      alt="Filter coffee powder, roasted whole coffee beans, and loose-leaf Assam tea in stoneware bowls"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </ParallaxLayer>
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-espresso/10 bg-cream sm:col-span-7">
                  <Image
                    src="/images/photos/vending-filter-coffee-machine-clean.jpg"
                    alt="Commercial South Indian filter coffee machine alongside brass tumblers"
                    fill
                    sizes="(max-width: 640px) 100vw, 30vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between rounded-2xl bg-espresso p-6 text-cream sm:col-span-5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-caramel">
                    Since {BUSINESS.establishedYear}
                  </span>
                  <div className="mt-6">
                    <p className="font-serif text-xl font-semibold text-white">
                      Manufacturing &amp; Trading
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-cream/75">
                      Direct local coordination from our Kanakapura Main Road
                      office in Bengaluru.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Structured Corporate Fact Sheet */}
      <section className="border-y border-espresso/10 bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Business Details"
              title="Verified Company Profile"
              description="Key registration, ownership, and operational details of HRUTHEESH ENTERPRISES."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_FACTS.map((fact, idx) => {
              const Icon = fact.icon;
              return (
                <Reveal key={fact.label} delayMs={idx * 55}>
                  <div className="flex h-full flex-col rounded-2xl border border-espresso/10 bg-white p-6">
                    <div className="flex items-center gap-2.5 text-coffee">
                      <Icon className="h-4 w-4 text-caramel" aria-hidden="true" />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">
                        {fact.label}
                      </span>
                    </div>
                    <p
                      className={`mt-3 text-base font-semibold text-espresso ${
                        "mono" in fact && fact.mono
                          ? "font-mono text-sm tracking-wider"
                          : "font-serif text-lg"
                      }`}
                    >
                      {"countUp" in fact && fact.countUp ? (
                        <CountUpStat
                          value={fact.countUp.value}
                          from={fact.countUp.from}
                          suffix={fact.countUp.suffix}
                          durationMs={900}
                        />
                      ) : (
                        fact.value
                      )}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Registered Address Card */}
          <Reveal delayMs={150}>
            <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-espresso/12 bg-white p-7 sm:flex-row sm:items-center sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-espresso text-caramel">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coffee">
                    Registered Business Address
                  </p>
                  <address className="mt-1.5 not-italic text-base font-medium leading-relaxed text-espresso">
                    {BUSINESS.address.full}
                  </address>
                </div>
              </div>
              <Link
                href="/contact"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-espresso px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-coffee active:translate-y-0 active:scale-[0.98]"
              >
                <span>View on Map</span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-caramel transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Product Categories Overview */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="What We Supply"
                title="Our Core Product Categories"
                description="Explore the eleven product categories we manufacture and trade for everyday commercial, pantry, and hospitality operations."
              />
              <Link
                href="/products"
                className="group inline-flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-coffee transition-colors hover:text-espresso"
              >
                <span>Browse All Products</span>
                <ArrowRight
                  className="h-4 w-4 text-caramel transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_CATEGORIES.map((category, idx) => (
              <Reveal key={category.id} delayMs={idx * 55}>
                <Link
                  href={`/products?category=${category.id}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-espresso/10 bg-cream/50 p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-caramel hover:bg-cream hover:shadow-[0_16px_36px_-20px_rgba(36,21,15,0.25)] active:translate-y-0 active:scale-[0.99]"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-coffee">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-espresso">
                      {category.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                      {category.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-espresso group-hover:text-coffee">
                    <span>Explore Category</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-caramel transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <EnquiryCtaBanner whatsappMessage={WHATSAPP_MESSAGES.general} />
    </>
  );
}
