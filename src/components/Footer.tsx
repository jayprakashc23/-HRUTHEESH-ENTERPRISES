import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/business";
import { PRODUCT_CATEGORIES } from "@/lib/catalog";
import { BrandLogo } from "@/components/BrandLogo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-espresso text-cream">
      {/* Subtle caramel top hairline */}
      <div className="h-1 w-full bg-gradient-to-r from-coffee via-caramel to-coffee" />

      <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand & Business Overview */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <BrandLogo surface="dark-surface" size="md" showWordmarkAlongside />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/75">
              Bengaluru-based manufacturing and trading enterprise established in{" "}
              {BUSINESS.establishedYear}, supplying coffee and tea products,
              premix solutions, vending and filter coffee machines, and
              commercial hygiene supplies.
            </p>
            <div className="mt-6 inline-flex flex-col gap-1 rounded-xl border border-caramel/20 bg-white/5 px-4 py-3 text-xs text-cream/80">
              <span>
                <strong className="font-semibold text-caramel">Proprietor:</strong>{" "}
                {BUSINESS.proprietor}
              </span>
              <span>
                <strong className="font-semibold text-caramel">GSTIN:</strong>{" "}
                <span className="font-mono tracking-wider">{BUSINESS.gstin}</span>
              </span>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-caramel">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/80 transition-colors hover:text-caramel"
                  >
                    {link.label
                      .toLowerCase()
                      .replace(/\b\w/g, (c) => c.toUpperCase())}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-caramel">
              Products
            </h3>
            <ul className="mt-5 space-y-3">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/products?category=${category.id}`}
                    className="text-sm text-cream/80 transition-colors hover:text-caramel"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-caramel">
              Contact Details
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-cream/80">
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

            <Link
              href="/contact#enquiry-form"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-caramel/45 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-caramel transition-all hover:bg-caramel hover:text-espresso"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Bottom Legal / Copyright Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-cream/12 pt-8 text-xs text-cream/60 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {BUSINESS.name}. All rights reserved.
          </p>
          <p>
            {BUSINESS.businessType} · {BUSINESS.address.city}, {BUSINESS.address.state}
          </p>
        </div>
      </div>
    </footer>
  );
}
