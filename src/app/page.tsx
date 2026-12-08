import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  Coffee,
  Factory,
  GraduationCap,
  Layers,
  ShieldCheck,
  Sparkles,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { HOME_PRODUCT_CATEGORIES } from "@/lib/catalog";
import { SectionHeading } from "@/components/SectionHeading";
import { EnquiryCtaBanner } from "@/components/EnquiryCtaBanner";
import { Reveal } from "@/components/Reveal";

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
    title: "Established Presence Since 2017",
    description:
      "Founded in Bengaluru in 2017 by SK Muneere Gowda, HRUTHEESH ENTERPRISES brings focused commercial experience across Karnataka's workplace and hospitality landscape.",
  },
  {
    number: "02",
    title: "Manufacturing & Trading Operations",
    description:
      "Operating across both manufacturing and trading allows practical supply coordination for filter coffee, tea, premix blends, and commercial consumables.",
  },
  {
    number: "03",
    title: "Consolidated Commercial Range",
    description:
      "Source everyday coffee and tea powders, instant premixes, Boost and Horlicks, vending machines, and commercial hygiene essentials from one accessible business partner.",
  },
  {
    number: "04",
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
      <section className="relative isolate overflow-hidden bg-espresso">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/photos/hero-coffee.jpg"
            alt="Traditional South Indian filter coffee poured into a brass davara tumbler with roasted coffee beans"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center lg:object-right"
          />
          {/* Rich directional gradient preserving crisp typography contrast on the left while letting the golden pour glow on the right */}
          <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/88 to-espresso/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-transparent to-espresso/30 lg:via-transparent" />
        </div>

        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-36">
          <div className="max-w-2xl">
            <div className="animate-fade-up inline-flex items-center gap-3 rounded-full border border-caramel/35 bg-espresso/65 px-4 py-1.5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-caramel" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-caramel">
                Bengaluru · Established {BUSINESS.establishedYear}
              </span>
            </div>

            <h1 className="animate-fade-up-delay-1 mt-6 font-serif text-4xl font-semibold leading-[1.1] text-white sm:text-5xl lg:text-[3.75rem]">
              Quality Coffee &amp; Tea Solutions for Every Business.
            </h1>

            <p className="animate-fade-up-delay-2 mt-6 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg">
              Your trusted partner for coffee and tea products, vending
              machines, premix solutions and commercial hygiene supplies since
              2017.
            </p>

            <div className="animate-fade-up-delay-3 mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-caramel px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-espresso shadow-lg shadow-black/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-cream"
              >
                <span>Explore Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-cream/35 bg-white/5 px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-all duration-200 hover:border-caramel hover:bg-white/10 hover:text-caramel"
              >
                <span>Enquire Now</span>
                <ArrowUpRight className="h-4 w-4 text-caramel" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* C. BUSINESS HIGHLIGHTS */}
      <section
        aria-label="Business Highlights"
        className="border-b border-espresso/10 bg-cream"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={idx * 70}>
                  <div className="flex h-full flex-col rounded-2xl border border-espresso/10 bg-white p-6 shadow-[0_8px_24px_-16px_rgba(36,21,15,0.18)]">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-espresso text-caramel">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h2 className="mt-5 font-serif text-xl font-semibold text-espresso">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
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
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our Product Portfolio"
              title="Crafted Beverages, Vending Machines & Commercial Essentials"
              description="Four focused categories uniting authentic coffee and tea blends, instant premixes, commercial dispensing machines, and workplace hygiene supplies."
            />
            <Link
              href="/products"
              className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-coffee transition-colors hover:text-espresso"
            >
              <span>View Complete Catalogue</span>
              <ArrowRight className="h-4 w-4 text-caramel" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
            {HOME_PRODUCT_CATEGORIES.map((category, idx) => (
              <Reveal key={category.id} delayMs={idx * 80}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-espresso/10 bg-cream/55 transition-all duration-300 hover:border-caramel/70 hover:bg-cream hover:shadow-[0_20px_48px_-24px_rgba(36,21,15,0.28)]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-espresso/10">
                    <Image
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/50 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-5 rounded-full bg-white/95 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-espresso shadow-sm">
                      0{idx + 1} · {category.title}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-7 sm:p-8">
                    <h3 className="font-serif text-2xl font-semibold text-espresso sm:text-[1.75rem]">
                      {category.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/80 sm:text-[15px]">
                      {category.description}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {category.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-espresso/12 bg-white px-3.5 py-1.5 text-xs font-medium text-espresso"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 pt-2">
                      <Link
                        href={category.href}
                        className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all duration-200 hover:bg-coffee"
                      >
                        <span>View Products</span>
                        <ArrowRight className="h-3.5 w-3.5 text-caramel" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* E. WHY CHOOSE US */}
      <section className="relative overflow-hidden bg-espresso py-20 text-cream sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(213,166,107,0.12),transparent_45%),radial-gradient(circle_at_85%_80%,rgba(111,64,40,0.28),transparent_50%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Why Choose Us"
                title="Built on Dependability, Manufacturing & Trading Focus."
                description="Since 2017, HRUTHEESH ENTERPRISES has operated from Bengaluru with a clear commitment to practical beverage solutions and everyday commercial supply."
                theme="dark"
              />
              <div className="mt-8 rounded-2xl border border-caramel/25 bg-white/[0.04] p-6">
                <div className="flex items-center gap-3 text-caramel">
                  <Factory className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                    Business Snapshot
                  </span>
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-cream/60">Established</dt>
                    <dd className="mt-0.5 font-serif text-lg font-semibold text-white">
                      {BUSINESS.establishedYear}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-cream/60">Operations</dt>
                    <dd className="mt-0.5 font-serif text-lg font-semibold text-white">
                      Mfg. &amp; Trading
                    </dd>
                  </div>
                  <div>
                    <dt className="text-cream/60">Structure</dt>
                    <dd className="mt-0.5 font-medium text-cream">
                      {BUSINESS.businessType}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-cream/60">Location</dt>
                    <dd className="mt-0.5 font-medium text-cream">
                      {BUSINESS.address.city}, India
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {WHY_CHOOSE_US.map((pillar, idx) => (
                <Reveal key={pillar.number} delayMs={idx * 70}>
                  <div className="flex h-full flex-col rounded-2xl border border-cream/12 bg-white/[0.04] p-7 transition-colors hover:border-caramel/45 hover:bg-white/[0.07]">
                    <span className="font-serif text-2xl font-semibold text-caramel">
                      {pillar.number}
                    </span>
                    <h3 className="mt-4 font-serif text-xl font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-cream/75">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* F. INDUSTRIES WE SERVE (POTENTIAL CUSTOMER SEGMENTS) */}
      <section className="bg-cream py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Sectors We Can Support"
              title="Industries We Serve"
              description="Our coffee, tea, premix, vending machine, and hygiene product lines are curated to suit the everyday requirements of diverse business segments."
            />
            <Link
              href="/industries"
              className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-coffee transition-colors hover:text-espresso"
            >
              <span>Explore All Industries</span>
              <ArrowRight className="h-4 w-4 text-caramel" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_INDUSTRIES.map((industry, idx) => {
              const Icon = industry.icon;
              return (
                <Reveal key={industry.title} delayMs={idx * 65}>
                  <div className="flex h-full flex-col rounded-2xl border border-espresso/10 bg-white p-7 shadow-[0_8px_28px_-18px_rgba(36,21,15,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-caramel/65">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cream text-coffee">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-semibold text-espresso">
                      {industry.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal/80">
                      {industry.description}
                    </p>
                    <Link
                      href="/industries"
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-coffee transition-colors hover:text-espresso"
                    >
                      <span>See Suitable Solutions</span>
                      <ArrowRight className="h-3.5 w-3.5 text-caramel" aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              );
            })}

            {/* Visual card bridging directly into Vending Solutions */}
            <Reveal delayMs={325}>
              <div className="flex h-full flex-col justify-between rounded-2xl bg-espresso p-7 text-cream shadow-lg">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-caramel">
                    Tailored Requirements
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-white">
                    Looking for Beverage &amp; Hygiene Supply?
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/75">
                    Share your establishment type and product needs with our
                    Bengaluru team to explore suitable coffee, tea, vending, and
                    housekeeping options.
                  </p>
                </div>
                <Link
                  href="/vending-solutions"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-caramel px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-espresso transition-colors hover:bg-cream"
                >
                  <span>Explore Vending Solutions</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* G. ABOUT US PREVIEW */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-espresso/10 bg-cream shadow-[0_24px_60px_-28px_rgba(36,21,15,0.3)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/photos/about-coffee-craft.jpg"
                    alt="Filter coffee powder, roasted coffee beans, and loose-leaf Assam tea arranged in ceramic bowls"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-espresso/10 bg-cream px-6 py-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-coffee">
                      Headquarters
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-espresso">
                      Kanakapura Main Road, Bengaluru
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-coffee">
                      Established
                    </p>
                    <p className="mt-0.5 font-serif text-lg font-semibold text-espresso">
                      {BUSINESS.establishedYear}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-6">
              <SectionHeading
                eyebrow="About Hrutheesh Enterprises"
                title="Rooted in Bengaluru’s Coffee Culture, Built for Commercial Supply."
              />
              <p className="mt-6 text-base leading-relaxed text-charcoal/85">
                Established in {BUSINESS.establishedYear} in Bengaluru,
                Karnataka, <strong>{BUSINESS.name}</strong> is a{" "}
                {BUSINESS.businessType.toLowerCase()} led by proprietor{" "}
                <strong>{BUSINESS.proprietor}</strong>. Operating with a
                dedicated team of {BUSINESS.employees} employees across{" "}
                {BUSINESS.natureOfBusiness.toLowerCase()}, we bring together
                traditional coffee and tea products, instant premixes, vending
                and filter coffee machines, and commercial cleaning and hygiene
                supplies.
              </p>
              <p className="mt-4 text-base leading-relaxed text-charcoal/80">
                Our goal is straightforward: to give businesses a reliable,
                approachable local partner for everyday workplace beverages and
                essential commercial supplies.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2.5 rounded-full bg-espresso px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-coffee"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4 text-caramel" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-espresso/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-espresso transition-colors hover:border-coffee hover:text-coffee"
                >
                  <span>Contact Our Office</span>
                </Link>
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
      />
    </>
  );
}
