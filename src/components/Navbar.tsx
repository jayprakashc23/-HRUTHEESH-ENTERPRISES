"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, Mail, X, ArrowUpRight } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/business";
import { BrandLogo } from "@/components/BrandLogo";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-espresso/12 bg-white/95 shadow-[0_6px_28px_-12px_rgba(36,21,15,0.16)] backdrop-blur-md"
          : "border-b border-espresso/10 bg-white/95 backdrop-blur-sm"
      }`}
    >
      {/* Subtle top corporate contact strip on desktop */}
      <div className="hidden border-b border-espresso/10 bg-espresso text-cream lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs tracking-wide lg:px-8">
          <div className="flex items-center gap-5 text-cream/85">
            <span>Est. {BUSINESS.establishedYear} · Bengaluru, Karnataka</span>
            <span aria-hidden="true" className="text-caramel/60">
              |
            </span>
            <span>{BUSINESS.natureOfBusiness}</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <Phone className="h-3.5 w-3.5 text-caramel" aria-hidden="true" />
              <a
                href={`tel:${BUSINESS.phones[0].tel}`}
                className="transition-colors hover:text-caramel"
              >
                {BUSINESS.phones[0].display}
              </a>
              <span aria-hidden="true" className="text-cream/40">
                /
              </span>
              <a
                href={`tel:${BUSINESS.phones[1].tel}`}
                className="transition-colors hover:text-caramel"
              >
                {BUSINESS.phones[1].display}
              </a>
            </div>
            <a
              href={`mailto:${BUSINESS.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-caramel"
            >
              <Mail className="h-3.5 w-3.5 text-caramel" aria-hidden="true" />
              <span>{BUSINESS.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky navigation bar */}
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[82px] lg:px-8">
        <Link
          href="/"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel"
          aria-label={`${BUSINESS.name} — Home`}
        >
          <BrandLogo surface="light" size="md" showWordmarkAlongside />
        </Link>

        {/* Desktop navigation links */}
        <nav aria-label="Primary" className="hidden items-center gap-1 xl:gap-2 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3 py-2 text-[12px] font-semibold tracking-[0.12em] transition-colors xl:px-3.5 ${
                  isActive
                    ? "text-espresso"
                    : "text-charcoal/75 hover:text-espresso"
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 bottom-0.5 h-[2px] rounded-full bg-caramel transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact#enquiry-form"
            className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-coffee focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
          >
            <span>Get a Quote</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-caramel" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <Link
            href="/contact#enquiry-form"
            className="rounded-full bg-espresso px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-coffee"
          >
            Get a Quote
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-espresso/15 bg-cream/60 text-espresso transition-colors hover:bg-cream"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-espresso/10 bg-white lg:hidden"
        >
          <nav
            aria-label="Mobile"
            className="mx-auto flex max-w-7xl flex-col px-4 py-5 sm:px-6"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center justify-between border-b border-espresso/8 py-3.5 text-sm font-semibold tracking-[0.12em] transition-colors ${
                    isActive
                      ? "text-coffee"
                      : "text-espresso hover:text-coffee"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-caramel"
                    />
                  )}
                </Link>
              );
            })}

            <div className="mt-5 flex flex-col gap-3 rounded-2xl bg-cream p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-coffee">
                Direct Business Enquiries
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-espresso">
                <a
                  href={`tel:${BUSINESS.phones[0].tel}`}
                  className="inline-flex items-center gap-2 hover:text-coffee"
                >
                  <Phone className="h-4 w-4 text-coffee" aria-hidden="true" />
                  {BUSINESS.phones[0].display}
                </a>
                <a
                  href={`tel:${BUSINESS.phones[1].tel}`}
                  className="inline-flex items-center gap-2 hover:text-coffee"
                >
                  <Phone className="h-4 w-4 text-coffee" aria-hidden="true" />
                  {BUSINESS.phones[1].display}
                </a>
              </div>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="inline-flex items-center gap-2 text-sm text-charcoal hover:text-coffee"
              >
                <Mail className="h-4 w-4 shrink-0 text-coffee" aria-hidden="true" />
                <span className="break-all">{BUSINESS.email}</span>
              </a>
              <Link
                href="/contact#enquiry-form"
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-espresso px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-coffee"
              >
                <span>Get a Quote</span>
                <ArrowUpRight className="h-4 w-4 text-caramel" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
