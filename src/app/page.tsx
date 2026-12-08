import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  Calendar,
  Coffee,
  Factory,
  GraduationCap,
  Layers,
  PackageCheck,
  Phone,
  ShieldCheck,
  Sparkles,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import { BUSINESS, WHATSAPP_MESSAGES, getWhatsAppUrl } from "@/lib/business";
import { HOME_PRODUCT_CATEGORIES } from "@/lib/catalog";
import { SectionHeading } from "@/components/SectionHeading";
import { EnquiryCtaBanner } from "@/components/EnquiryCtaBanner";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { CountUpStat } from "@/components/CountUpStat";
import { ParallaxLayer } from "@/components/ParallaxLayer";

const HIGHLIGHTS = [
  {
    icon: Calendar,
    title: "Established in 2017",
    description:
      "Serving commercial requirements from Bengaluru as a dedicated Sole Proprietorship.",
  },
  {
    icon: Coffee,
    title: "Coffee & Tea Products",
    description:
      "Filter coffee powder, roasted coffee beans, Assam tea powder, tea bags, and premixes.",
  },
  {
    icon: Layers,
    title: "Vending Machine Solutions",
    description:
      "Commercial tea vending machines, coffee vending machines, and filter coffee machines.",
  },
  {
    icon: Sparkles,
    title: "Commercial Supplies",
    description:
      "Commercial cleaning, hygiene, and housekeeping supplies for well-maintained premises.",
  },
] as const;

const WHY_CHOOSE_US = [
  {
    number: "01",
    icon: Award,
    title: "Established Presence Since 2017",
    description:
      "Founded in Bengaluru in 2017 by SK Muneere Gowda, HRUTHEESH ENTERPRISES brings focused commercial experience across Karnataka's workplace and hospitality landscape.",
  },
  {
    number: "02",
    icon: Factory,
    title: "Manufacturing & Trading Operations",
    description:
      "Operating across both manufacturing and trading allows practical supply coordination for filter coffee, tea, premix blends, and commercial consumables.",
  },
  {
    number: "03",
    icon: PackageCheck,
    title: "Consolidated Commercial Range",
    description:
      "Source everyday coffee and tea powders, instant premixes, Boost and Horlicks, vending machines, and commercial hygiene essentials from one accessible business partner.",
  },
  {
    number: "04",
    icon: Coffee,
    title: "Practical Vending Solutions",
    description:
      "Offer seamless tea, coffee, and traditional filter coffee service with commercial dispensing machines paired directly with our beverage portfolio.",
  },
] as const;

const HOME_INDUSTRIES = [
  {
    icon: Building2,
    title: "Corporate Offices",
    description:
      "Vending machines, coffee and tea premixes, tea bags, and workplace hygiene supplies suited for daily office pantries.",
  },
  {
    icon: UtensilsCrossed,
    title: "Hotels & Restaurants",
    description:
      "Filter coffee powder, roasted beans, Assam tea, filter coffee machines, and housekeeping supplies for guest service.",
  },
  {
    icon: Store,
    title: "Retailers",
    description:
      "Consistent supply of coffee and tea powders, premixes, and Boost & Horlicks aligned with retail trading needs.",
  },
  {
    icon: GraduationCap,
    title: "Educational Institutions",
    description:
      "Tea and coffee vending solutions, malted beverages, and daily cleaning supplies for faculty rooms and campuses.",
  },
  {
    icon: ShieldCheck,
    title: "Commercial Establishments",
    description:
      "Welcoming refreshment corners and practical commercial hygiene supplies tailored to showrooms, clinics, and business centers.",
  },
] as const;

export default function HomePage() {
  return (
    <>
      {/* B. HERO SECTION */}
      <section className="relative isolate flex min-h-[550px] items-center overflow-hidden bg-[#1B0F0A] sm:min-h-[600px] lg:min-h-[650px] xl:min-h-[690px]">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <ParallaxLayer
            mode="hero"
            intensity={24}
            className="absolute inset-x-0 -top-6 -bottom-10"
          >
            <div className="animate-hero-zoom relative h-full w-full">
              <Image
                src="/images/photos/hero-coffee.jpg"
                alt="Traditional South Indian filter coffee poured into a brass davara tumbler with roasted coffee beans"
                fill
                priority
                sizes="100vw"
                className="object-cover object-[74%_center] sm:object-[68%_center] lg:object-right"
              />
            </div>
          </ParallaxLayer>
          {/* Mobile legibility wash preserving warm roasted-coffee depth */}
          <div className="absolute inset-0 bg-[#1B0F0A]/60 md:bg-transparent" />
          {/* Cinematic dark roast directional overlay: crisp reading zone on left, luminous brass coffee pour on right */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B0F0A]/94 via-[#1B0F0A]/52 to-[#1B0F0A]/45 md:bg-gradient-to-r md:from-[#1B0F0A] md:via-espresso/88 md:via-[46%] md:to-espresso/10" />
          <div className="absolute inset-0 hidden bg-gradient-to-b from-[#1B0F0A]/55 via-transparent to-[#1B0F0A]/75 md:block" />
          {/* Subtle warm brass-caramel highlight echoing the golden filter coffee pour */}
          <div className="animate-ambient-glow absolute inset-0 bg-[radial-gradient(circle_at_76%_48%,rgba(213,166,107,0.18),transparent_48%),radial-gradient(circle_at_12%_24%,rgba(111,64,40,0.22),transparent_45%)]" />
        </div>

        {/* Subtle ornamental top & bottom brass-caramel hairlines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-caramel/45 to-transparent"
        />

        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8 lg:py-24">
          <div className="max-w-[35rem] lg:max-w-[40rem]">
            {/* Editorial coffee-heritage provenance badge */}
            <div className="animate-fade-up inline-flex items-center gap-3">
              <span
                aria-hidden="true"
                className="hidden h-px w-8 bg-gradient-to-r from-caramel to-caramel/25 sm:inline-block"
              />
              <div className="inline-flex items-center gap-2.5 rounded-full border border-caramel/45 bg-espresso/80 px-4 py-1.5 shadow-[0_6px_20px_-8px_rgba(0,0,0,0.6)] backdrop-blur-md">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-caramel shadow-[0_0_8px_rgba(213,166,107,0.85)]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-caramel">
                  Bengaluru · Established {BUSINESS.establishedYear}
                </span>
              </div>
            </div>

            <h1 className="animate-fade-up-delay-1 mt-6 text-balance font-serif text-[2.15rem] font-semibold leading-[1.09] tracking-[-0.025em] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)] sm:mt-7 sm:text-[3.1rem] lg:text-[3.7rem] xl:text-[4.15rem]">
              Quality Coffee &amp; Tea Solutions for Every Business.
            </h1>

            {/* Restrained brass-caramel editorial divider rule */}
            <div
              aria-hidden="true"
              className="animate-fade-up-delay-2 mt-6 flex items-center gap-2.5"
            >
              <span className="h-[2px] w-14 rounded-full bg-gradient-to-r from-caramel to-caramel/30" />
              <span className="h-1.5 w-1.5 rotate-45 bg-caramel/80" />
            </div>

            <p className="animate-fade-up-delay-2 mt-5 max-w-xl text-[15.5px] leading-[1.7] text-cream/92 sm:text-[1.08rem]">
              Your trusted partner for coffee and tea products, vending
              machines, premix solutions and commercial hygiene supplies since
              2017.
            </p>

            <div className="animate-fade-up-delay-3 mt-9 flex flex-col gap-3.5 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href={getWhatsAppUrl(WHATSAPP_MESSAGES.hero)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-gradient-to-r from-caramel via-[#E0B57A] to-caramel px-8 py-4 text-xs font-semibold uppercase tracking-[0.17em] text-espresso shadow-[0_14px_34px_-10px_rgba(213,166,107,0.55)] ring-1 ring-white/25 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_18px_40px_-10px_rgba(213,166,107,0.68)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel active:translate-y-0 active:scale-[0.98] sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-espresso transition-transform duration-200 group-hover:scale-110" />
                <span>Get a Quote</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <Link
                href="/products"
                className="group inline-flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-cream/40 bg-espresso/55 px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-caramel hover:bg-espresso/80 hover:text-caramel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel active:translate-y-0 active:scale-[0.98] sm:w-auto"
              >
                <span>Explore Products</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-caramel transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Quick direct call bar on mobile where desktop contact bar is hidden */}
            <div className="animate-fade-up-delay-4 mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-cream/15 pt-4 text-xs text-cream/85 md:hidden">
              <a
                href={`tel:${BUSINESS.phones[0].tel}`}
                className="inline-flex items-center gap-1.5 font-medium text-white hover:text-caramel"
              >
                <Phone className="h-3.5 w-3.5 text-caramel" aria-hidden="true" />
                <span>{BUSINESS.phones[0].display}</span>
              </a>
              <span aria-hidden="true" className="text-cream/40">
                ·
              </span>
              <a
                href={`tel:${BUSINESS.phones[1].tel}`}
                className="font-medium text-white hover:text-caramel"
              >
                {BUSINESS.phones[1].display}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* C. BUSINESS HIGHLIGHTS */}
      <section
        aria-label="Business Highlights"
        className="relative border-b border-espresso/10 bg-gradient-to-b from-cream via-[#FAF6EE] to-cream"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={idx * 75}>
                  <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-espresso/10 bg-white p-6 shadow-[0_12px_32px_-20px_rgba(36,21,15,0.22)]">
                    {/* Subtle warm top caramel accent bar */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-6 top-0 h-[2px] rounded-b-full bg-gradient-to-r from-caramel/80 via-caramel/35 to-transparent"
                    />
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-espresso to-coffee text-caramel shadow-sm ring-4 ring-cream">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-serif text-xs font-semibold tracking-[0.18em] text-coffee/45">
                        0{idx + 1}
                      </span>
                    </div>
                    <h2 className="mt-5 font-serif text-[1.22rem] font-semibold leading-snug text-espresso">
                      {item.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-charcoal/80">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. PRODUCT CATEGORIES (4 PREMIUM CARDS) */}
      <section className="relative bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Our Product Portfolio"
                title="Crafted Beverages, Vending Machines & Commercial Essentials"
                description="Four focused categories uniting authentic coffee and tea blends, instant premixes, commercial dispensing machines, and workplace hygiene supplies."
              />
              <Link
                href="/products"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-espresso/15 bg-cream/60 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-espresso transition-all duration-200 hover:-translate-y-0.5 hover:border-caramel hover:bg-cream"
              >
                <span>View Complete Catalogue</span>
                <ArrowRight
                  className="h-4 w-4 text-coffee transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-9">
            {HOME_PRODUCT_CATEGORIES.map((category, idx) => (
              <Reveal key={category.id} variant="scale" delayMs={idx * 90}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-espresso/12 bg-gradient-to-b from-cream/75 via-cream/45 to-white shadow-[0_14px_40px_-24px_rgba(36,21,15,0.22)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-caramel/80 hover:shadow-[0_26px_56px_-22px_rgba(36,21,15,0.3)]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-espresso/15">
                    <Image
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/15 to-transparent" />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/15"
                    />
                    <span className="absolute bottom-4 left-5 inline-flex items-center gap-2 rounded-full border border-caramel/35 bg-espresso/85 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-cream shadow-md backdrop-blur-sm">
                      <span className="text-caramel">0{idx + 1}</span>
                      <span aria-hidden="true" className="text-cream/40">
                        ·
                      </span>
                      <span>{category.title}</span>
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-7 sm:p-8">
                    <h3 className="font-serif text-2xl font-semibold tracking-[-0.015em] text-espresso sm:text-[1.8rem]">
                      {category.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/80 sm:text-[15.5px]">
                      {category.description}
                    </p>

                    <ul className="mb-7 mt-5 flex flex-wrap gap-2">
                      {category.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-espresso/12 bg-white px-3.5 py-1.5 text-xs font-medium text-espresso shadow-[0_2px_8px_-4px_rgba(36,21,15,0.12)]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-espresso/8 pt-6">
                      <Link
                        href={category.href}
                        className="group/btn inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-coffee active:translate-y-0 active:scale-[0.98]"
                      >
                        <span>View Products</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 text-caramel transition-transform duration-200 group-hover/btn:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                      <a
                        href={getWhatsAppUrl(
                          WHATSAPP_MESSAGES.category(category.title)
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/wa inline-flex items-center gap-1.5 rounded-full border border-espresso/20 bg-white px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-espresso transition-all duration-200 hover:-translate-y-0.5 hover:border-coffee hover:bg-cream hover:text-coffee active:translate-y-0 active:scale-[0.98]"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 text-coffee transition-transform duration-200 group-hover/wa:scale-110" />
                        <span>Enquire</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* E. WHY CHOOSE US */}
      <section className="relative overflow-hidden border-y border-caramel/20 bg-[#1E110C] py-20 text-cream sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="animate-ambient-glow pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_16%_18%,rgba(213,166,107,0.16),transparent_44%),radial-gradient(circle_at_84%_82%,rgba(111,64,40,0.34),transparent_50%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="Why Choose Us"
                title="Built on Dependability, Manufacturing & Trading Focus."
                description="Since 2017, HRUTHEESH ENTERPRISES has operated from Bengaluru with a clear commitment to practical beverage solutions and everyday commercial supply."
                theme="dark"
              />

              {/* Elevated Company Statistics & Business Snapshot */}
              <div className="relative mt-8 overflow-hidden rounded-3xl border border-caramel/30 bg-gradient-to-br from-white/[0.08] via-white/[0.04] to-transparent p-6 shadow-[0_24px_54px_-24px_rgba(0,0,0,0.65)] backdrop-blur-sm sm:p-7">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-caramel/75 to-transparent"
                />
                <div className="flex items-center gap-2.5 text-caramel">
                  <Factory className="h-4 w-4" aria-hidden="true" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
                    Business Snapshot
                  </span>
                </div>

                {/* Distinctive Heroic Number Highlights (Established Year & Team Size) */}
                <div className="mt-5 grid grid-cols-2 gap-4 border-b border-cream/12 pb-5">
                  <div className="rounded-2xl border border-caramel/20 bg-espresso/60 px-4 py-3.5">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-cream/65">
                      Established
                    </p>
                    <p className="mt-1 font-serif text-3xl font-semibold leading-none text-caramel sm:text-[2.15rem]">
                      <CountUpStat
                        value={BUSINESS.establishedYear}
                        from={2000}
                        durationMs={900}
                      />
                    </p>
                  </div>
                  <div className="rounded-2xl border border-caramel/20 bg-espresso/60 px-4 py-3.5">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-cream/65">
                      Team Size
                    </p>
                    <p className="mt-1 font-serif text-3xl font-semibold leading-none text-white sm:text-[2.15rem]">
                      <CountUpStat
                        value={BUSINESS.employees}
                        from={1}
                        durationMs={850}
                      />
                      <span className="ml-1.5 font-sans text-xs font-medium uppercase tracking-[0.12em] text-caramel">
                        Employees
                      </span>
                    </p>
                  </div>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-cream/55">
                      Operations
                    </dt>
                    <dd className="mt-1 font-serif text-base font-semibold text-white">
                      Mfg. &amp; Trading
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-cream/55">
                      Structure
                    </dt>
                    <dd className="mt-1 font-medium text-cream/90">
                      {BUSINESS.businessType}
                    </dd>
                  </div>
                  <div className="col-span-2 border-t border-cream/10 pt-3">
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-cream/55">
                      Location
                    </dt>
                    <dd className="mt-1 font-medium text-cream/90">
                      {BUSINESS.address.city}, {BUSINESS.address.state}, India
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {WHY_CHOOSE_US.map((pillar, idx) => {
                const PillarIcon = pillar.icon;
                return (
                  <Reveal key={pillar.number} delayMs={idx * 80}>
                    <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-cream/12 bg-gradient-to-b from-white/[0.065] to-white/[0.025] p-7 shadow-[0_18px_40px_-26px_rgba(0,0,0,0.6)] transition-colors duration-300 hover:border-caramel/40 hover:bg-white/[0.06]">
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-caramel/30 bg-caramel/12 text-caramel">
                          <PillarIcon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="font-serif text-2xl font-semibold text-caramel/80">
                          {pillar.number}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className="mt-5 h-px w-10 bg-gradient-to-r from-caramel/70 to-transparent"
                      />
                      <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-cream/78">
                        {pillar.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* F. INDUSTRIES WE SERVE (POTENTIAL CUSTOMER SEGMENTS) */}
      <section className="relative border-b border-espresso/10 bg-gradient-to-b from-cream via-[#F5EFE3] to-cream py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Sectors We Can Support"
                title="Industries We Serve"
                description="Our coffee, tea, premix, vending machine, and hygiene product lines are curated to suit the everyday requirements of diverse business segments."
              />
              <Link
                href="/industries"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-espresso/15 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-espresso shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-caramel"
              >
                <span>Explore All Industries</span>
                <ArrowRight
                  className="h-4 w-4 text-coffee transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {HOME_INDUSTRIES.map((industry, idx) => {
              const Icon = industry.icon;
              return (
                <Reveal key={industry.title} delayMs={idx * 70}>
                  <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-espresso/10 bg-white p-7 shadow-[0_12px_34px_-22px_rgba(36,21,15,0.22)] transition-colors duration-300 hover:border-caramel/65">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-7 top-0 h-[2px] rounded-b-full bg-gradient-to-r from-caramel/75 to-transparent"
                    />
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-espresso to-coffee text-caramel shadow-sm ring-4 ring-cream">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-serif text-xs font-semibold tracking-[0.18em] text-coffee/45">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-semibold text-espresso">
                      {industry.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal/80">
                      {industry.description}
                    </p>
                    <div className="mt-5 border-t border-espresso/8 pt-4">
                      <Link
                        href="/industries"
                        className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-coffee transition-colors hover:text-espresso"
                      >
                        <span>See Suitable Solutions</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 text-caramel transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              );
            })}

            {/* Visual Vending Solutions Spotlight Card featuring authentic commercial South Indian filter coffee equipment */}
            <Reveal variant="scale" delayMs={350}>
              <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-caramel/35 bg-espresso text-cream shadow-[0_22px_48px_-20px_rgba(36,21,15,0.45)]">
                {/* Authentic commercial filter coffee machine backdrop */}
                <div className="relative h-44 w-full overflow-hidden border-b border-caramel/20">
                  <Image
                    src="/images/photos/vending-filter-coffee-machine-clean.jpg"
                    alt="Commercial stainless steel South Indian filter coffee machine alongside brass tumblers"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/30 to-transparent" />
                  <span className="absolute bottom-3 left-6 rounded-full border border-caramel/40 bg-espresso/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-caramel backdrop-blur-sm">
                    Tailored Requirements
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 pt-5">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold leading-snug text-white">
                      Looking for Beverage &amp; Hygiene Supply?
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-cream/80">
                      Share your establishment type and product needs with our
                      Bengaluru team to explore suitable coffee, tea, vending, and
                      housekeeping options.
                    </p>
                  </div>
                  <div className="mt-6 flex flex-col gap-2.5">
                    <a
                      href={getWhatsAppUrl(WHATSAPP_MESSAGES.vending)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/wa inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-caramel via-[#E0B57A] to-caramel px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-espresso shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 active:scale-[0.98]"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 text-espresso transition-transform duration-200 group-hover/wa:scale-110" />
                      <span>Vending Machine Enquiry</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/wa:translate-x-0.5 group-hover/wa:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                    <Link
                      href="/vending-solutions"
                      className="group/cta inline-flex items-center justify-center gap-2 rounded-full border border-cream/30 bg-white/[0.05] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-all duration-200 hover:border-caramel hover:text-caramel active:scale-[0.98]"
                    >
                      <span>Explore Vending Solutions</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-caramel transition-transform duration-200 group-hover/cta:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* G. ABOUT US PREVIEW */}
      <section className="relative bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal variant="scale" className="lg:col-span-6">
              <div className="relative">
                {/* Subtle editorial offset warm border behind the photo */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 -left-3 hidden h-full w-full rounded-3xl border border-caramel/40 bg-cream/60 sm:block"
                />
                <div className="relative overflow-hidden rounded-3xl border border-espresso/12 bg-cream shadow-[0_26px_64px_-26px_rgba(36,21,15,0.34)]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <ParallaxLayer
                      mode="media"
                      intensity={14}
                      className="relative -top-4 h-[calc(100%+2rem)] w-full"
                    >
                      <Image
                        src="/images/photos/about-coffee-craft.jpg"
                        alt="Filter coffee powder, roasted coffee beans, and loose-leaf Assam tea arranged in ceramic bowls"
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </ParallaxLayer>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/35 via-transparent to-transparent" />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-caramel/25 bg-espresso px-6 py-4 text-cream">
                    <div>
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-caramel">
                        Headquarters
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-white">
                        Kanakapura Main Road, Bengaluru
                      </p>
                    </div>
                    <div className="flex items-center gap-5 border-l border-cream/15 pl-5">
                      <div>
                        <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-caramel">
                          Established
                        </p>
                        <p className="mt-0.5 font-serif text-xl font-semibold leading-none text-white">
                          <CountUpStat
                            value={BUSINESS.establishedYear}
                            from={2000}
                            durationMs={900}
                          />
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={120} className="lg:col-span-6">
              <SectionHeading
                eyebrow="About Hrutheesh Enterprises"
                title="Rooted in Bengaluru’s Coffee Culture, Built for Commercial Supply."
              />
              <p className="mt-6 text-[15.5px] leading-[1.75] text-charcoal/85 sm:text-base">
                Established in {BUSINESS.establishedYear} in Bengaluru,
                Karnataka, <strong className="text-espresso">{BUSINESS.name}</strong>{" "}
                is a {BUSINESS.businessType.toLowerCase()} led by proprietor{" "}
                <strong className="text-espresso">{BUSINESS.proprietor}</strong>.
                Operating with a dedicated team of{" "}
                <strong className="text-espresso">
                  {BUSINESS.employees} employees
                </strong>{" "}
                across {BUSINESS.natureOfBusiness.toLowerCase()}, we bring
                together traditional coffee and tea products, instant premixes,
                vending and filter coffee machines, and commercial cleaning and
                hygiene supplies.
              </p>
              <p className="mt-4 text-[15.5px] leading-[1.75] text-charcoal/80 sm:text-base">
                Our goal is straightforward: to give businesses a reliable,
                approachable local partner for everyday workplace beverages and
                essential commercial supplies.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-espresso/10 pt-7">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-espresso px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-coffee active:translate-y-0 active:scale-[0.98]"
                >
                  <span>Learn More</span>
                  <ArrowRight
                    className="h-4 w-4 text-caramel transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.contact)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-espresso/20 bg-cream/50 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-espresso transition-all duration-200 hover:-translate-y-0.5 hover:border-coffee hover:bg-cream hover:text-coffee active:translate-y-0 active:scale-[0.98]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-coffee transition-transform duration-200 group-hover:scale-110" />
                  <span>Contact Us on WhatsApp</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-coffee transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* H. ENQUIRY SECTION */}
      <EnquiryCtaBanner
        eyebrow="Start a Conversation"
        headline="Let's Find the Right Beverage Solution for Your Business."
        description="Connect with HRUTHEESH ENTERPRISES in Bengaluru to enquire about coffee and tea powders, premix solutions, vending machines, or commercial hygiene supplies."
        buttonLabel="Get a Quote"
        whatsappMessage={WHATSAPP_MESSAGES.quote}
      />
    </>
  );
}
