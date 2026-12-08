import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import {
  BUSINESS,
  NAV_LINKS,
  WHATSAPP_MESSAGES,
  getWhatsAppUrl,
} from "@/lib/business";
import { PRODUCT_CATEGORIES } from "@/lib/catalog";
import { BrandLogo } from "@/components/BrandLogo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Reveal } from "@/components/Reveal";

interface FooterProps {
  logoSrc?: string | null;
}

export function Footer({ logoSrc = null }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const quoteWhatsAppUrl = getWhatsAppUrl(WHATSAPP_MESSAGES.quote);

  return (
    <footer className="relative overflow-hidden bg-espresso text-cream">
      {/* Warm metallic caramel top accent bar */}
      <div className="h-[3px] w-full bg-gradient-to-r from-coffee via-caramel to-coffee" />

      <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand & Business Overview */}
          <Reveal className="lg:col-span-4" delayMs={0}>
            <Link
              href="/"
              className="inline-block transition-opacity duration-200 hover:opacity-90"
            >
              <BrandLogo
                logoSrc={logoSrc}
                surface="dark-surface"
                size="md"
                showWordmarkAlongside
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-[1.7] text-cream/78">
              Bengaluru-based manufacturing and trading enterprise established in{" "}
              {BUSINESS.establishedYear}, supplying coffee and tea products,
              premix solutions, vending and filter coffee machines, and
              commercial hygiene supplies.
            </p>
            <div className="mt-6 inline-flex flex-col gap-1.5 rounded-2xl border border-caramel/25 bg-white/[0.05] px-4 py-3.5 text-xs text-cream/85 shadow-inner">
              <span>
                <strong className="font-semibold text-caramel">Proprietor:</strong>{" "}
                {BUSINESS.proprietor}
              </span>
              <span>
                <strong className="font-semibold text-caramel">GSTIN:</strong>{" "}
                <span className="font-mono tracking-wider">{BUSINESS.gstin}</span>
              </span>
            </div>
          </Reveal>

          {/* Column 2: Navigation */}
          <Reveal className="lg:col-span-2" delayMs={70}>
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-caramel">
              Navigation
            </h3>
            <span
              aria-hidden="true"
              className="mt-2.5 block h-px w-8 bg-caramel/45"
            />
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block text-sm text-cream/80 transition-all duration-200 hover:translate-x-0.5 hover:text-caramel"
                  >
                    {link.label
                      .toLowerCase()
                      .replace(/\b\w/g, (c) => c.toUpperCase())}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Column 3: Product Categories */}
          <Reveal className="lg:col-span-3" delayMs={130}>
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-caramel">
              Products
            </h3>
            <span
              aria-hidden="true"
              className="mt-2.5 block h-px w-8 bg-caramel/45"
            />
            <ul className="mt-5 space-y-3">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/products?category=${category.id}`}
                    className="inline-block text-sm text-cream/80 transition-all duration-200 hover:translate-x-0.5 hover:text-caramel"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Column 4: Contact Information */}
          <Reveal className="lg:col-span-3" delayMs={190}>
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-caramel">
              Contact Details
            </h3>
            <span
              aria-hidden="true"
              className="mt-2.5 block h-px w-8 bg-caramel/45"
            />
            <ul className="mt-5 space-y-4 text-sm text-cream/85">
              <li className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-caramel"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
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
              </li>
              <li className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-caramel"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="break-all transition-colors hover:text-caramel"
                >
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-caramel"
                  aria-hidden="true"
                />
                <address className="not-italic leading-relaxed text-cream/75">
                  {BUSINESS.address.full}
                </address>
              </li>
            </ul>

            <a
              href={quoteWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2 rounded-full border border-caramel/50 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-caramel transition-all duration-200 hover:-translate-y-0.5 hover:bg-caramel hover:text-espresso active:translate-y-0 active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
              <span>Get a Quote</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </Reveal>
        </div>

        {/* Bottom Legal / Copyright Bar */}
        <Reveal variant="fade" delayMs={140}>
          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-cream/12 pt-8 text-xs text-cream/60 sm:flex-row sm:items-center">
            <p>
              © {currentYear} {BUSINESS.name}. All rights reserved.
            </p>
            <p>
              {BUSINESS.businessType} · {BUSINESS.address.city}, {BUSINESS.address.state}
            </p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
