"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, Mail, X, ArrowUpRight } from "lucide-react";
import {
  BUSINESS,
  NAV_LINKS,
  WHATSAPP_MESSAGES,
  getWhatsAppUrl,
} from "@/lib/business";
import { BrandLogo } from "@/components/BrandLogo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

interface NavbarProps {
  logoSrc?: string | null;
}

export function Navbar({ logoSrc = null }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  const quoteWhatsAppUrl = getWhatsAppUrl(WHATSAPP_MESSAGES.quote);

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
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileOpen(false);
      }
    };
    if (desktopQuery.matches) {
      setMobileOpen(false);
    }
    desktopQuery.addEventListener("change", handleMediaChange);
    return () => desktopQuery.removeEventListener("change", handleMediaChange);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const html = document.documentElement;
    const prevHtmlOverflow = html.style.overflow;
    const prevHtmlOverscroll = html.style.overscrollBehavior;
    html.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";

    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }

    const focusFrame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      html.style.overflow = prevHtmlOverflow;
      html.style.overscrollBehavior = prevHtmlOverscroll;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const handleCloseMenu = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`animate-header-enter sticky top-0 z-50 w-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "border-b border-espresso/15 bg-white/98 shadow-[0_10px_32px_-16px_rgba(36,21,15,0.22)] backdrop-blur-md"
            : "border-b border-espresso/10 bg-white/95 backdrop-blur-sm"
        }`}
      >
        {/* Top corporate contact information bar */}
        <div className="hidden border-b border-caramel/15 bg-espresso text-cream md:block">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs tracking-wide sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3.5 whitespace-nowrap text-cream/90">
              <span>
                Est. {BUSINESS.establishedYear} · {BUSINESS.address.city},{" "}
                {BUSINESS.address.state}
              </span>
              <span
                aria-hidden="true"
                className="hidden text-caramel/60 lg:inline"
              >
                |
              </span>
              <span className="hidden text-cream/80 lg:inline">
                {BUSINESS.natureOfBusiness}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-4 lg:gap-6">
              <div className="flex items-center gap-2 whitespace-nowrap">
                <Phone
                  className="h-3.5 w-3.5 shrink-0 text-caramel"
                  aria-hidden="true"
                />
                <a
                  href={`tel:${BUSINESS.phones[0].tel}`}
                  className="font-medium text-white/95 transition-colors hover:text-caramel"
                >
                  {BUSINESS.phones[0].display}
                </a>
                <span aria-hidden="true" className="text-cream/45">
                  /
                </span>
                <a
                  href={`tel:${BUSINESS.phones[1].tel}`}
                  className="font-medium text-white/95 transition-colors hover:text-caramel"
                >
                  {BUSINESS.phones[1].display}
                </a>
              </div>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="inline-flex items-center gap-2 whitespace-nowrap font-medium text-white/95 transition-colors hover:text-caramel"
              >
                <Mail
                  className="h-3.5 w-3.5 shrink-0 text-caramel"
                  aria-hidden="true"
                />
                <span>{BUSINESS.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main sticky navigation bar */}
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 lg:gap-5 lg:px-8 ${
            scrolled ? "h-[66px] lg:h-[70px]" : "h-[72px] lg:h-[78px]"
          }`}
        >
          <Link
            href="/"
            className="shrink-0 rounded-md transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel"
            aria-label={`${BUSINESS.name} — Home`}
          >
            <BrandLogo
              logoSrc={logoSrc}
              surface="light"
              size="md"
              showWordmarkAlongside
            />
          </Link>

          {/* Desktop navigation links */}
          <nav
            aria-label="Primary"
            className="hidden shrink-0 items-center gap-0.5 lg:flex xl:gap-1.5"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href ||
                    pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative whitespace-nowrap px-2 py-2 text-[11px] font-semibold tracking-[0.09em] transition-colors duration-200 xl:px-3 xl:text-[12px] xl:tracking-[0.12em] ${
                    isActive
                      ? "text-espresso"
                      : "text-charcoal/80 hover:text-espresso"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-2 bottom-0.5 h-[2px] origin-left rounded-full bg-caramel transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] xl:inset-x-3 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden shrink-0 items-center lg:flex">
            <a
              href={quoteWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-espresso px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.13em] text-white shadow-sm ring-1 ring-caramel/35 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-coffee hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel active:translate-y-0 active:scale-[0.98] xl:px-5 xl:text-xs xl:tracking-[0.14em]"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 text-caramel transition-transform duration-200 group-hover:scale-110" />
              <span>Get a Quote</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 text-caramel transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Mobile / Tablet actions */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5 lg:hidden">
            <a
              href={quoteWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-espresso px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-white shadow-sm ring-1 ring-caramel/30 transition-all duration-200 hover:bg-coffee active:scale-[0.97] sm:px-4 sm:py-2.5 sm:tracking-[0.12em]"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 text-caramel" />
              <span>
                <span className="hidden min-[380px]:inline">Get a </span>Quote
              </span>
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-espresso/15 bg-cream/70 text-espresso transition-all duration-200 hover:bg-cream active:scale-95"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile navigation overlay — rendered outside <header> so header transforms/backdrop-filter never constrain fixed positioning */}
      <div
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            handleCloseMenu();
          }
        }}
        className={`fixed inset-0 z-[100] flex h-[100dvh] w-[100vw] max-w-full flex-col bg-white transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          mobileOpen
            ? "visible translate-y-0 opacity-100 pointer-events-auto"
            : "invisible -translate-y-2 opacity-0 pointer-events-none"
        }`}
      >
        {/* Overlay top header bar with brand logo and close button */}
        <div
          className="shrink-0 touch-none border-b border-espresso/10 bg-white"
          style={{
            paddingTop: "env(safe-area-inset-top)",
            paddingLeft: "env(safe-area-inset-left)",
            paddingRight: "env(safe-area-inset-right)",
          }}
        >
          <div
            className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 ${
              scrolled ? "h-[66px]" : "h-[72px]"
            }`}
          >
            <Link
              href="/"
              tabIndex={mobileOpen ? undefined : -1}
              onClick={handleCloseMenu}
              className="shrink-0 rounded-md transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel"
              aria-label={`${BUSINESS.name} — Home`}
            >
              <BrandLogo
                logoSrc={logoSrc}
                surface="light"
                size="md"
                showWordmarkAlongside
              />
            </Link>

            <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
              <a
                href={quoteWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={mobileOpen ? undefined : -1}
                onClick={handleCloseMenu}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-espresso px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-white shadow-sm ring-1 ring-caramel/30 transition-all duration-200 hover:bg-coffee active:scale-[0.97] sm:px-4 sm:py-2.5 sm:tracking-[0.12em]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 text-caramel" />
                <span>
                  <span className="hidden min-[380px]:inline">Get a </span>Quote
                </span>
              </a>

              <button
                ref={closeButtonRef}
                type="button"
                tabIndex={mobileOpen ? undefined : -1}
                onClick={handleCloseMenu}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-espresso/15 bg-cream/70 text-espresso transition-all duration-200 hover:bg-cream active:scale-95"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Internally scrollable full-screen menu body */}
        <div
          ref={scrollContainerRef}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              handleCloseMenu();
            }
          }}
          className="flex-1 overflow-y-auto overscroll-y-contain bg-white"
          style={{
            paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))",
            paddingLeft: "env(safe-area-inset-left)",
            paddingRight: "env(safe-area-inset-right)",
          }}
        >
          <nav
            aria-label="Mobile"
            className="mx-auto flex max-w-7xl flex-col px-4 py-5 sm:px-6"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href ||
                    pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  tabIndex={mobileOpen ? undefined : -1}
                  onClick={handleCloseMenu}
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
                      className="h-2 w-2 rounded-full bg-caramel"
                    />
                  )}
                </Link>
              );
            })}

            <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-espresso/10 bg-cream p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-coffee">
                Direct Business Enquiries
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-espresso">
                <a
                  href={`tel:${BUSINESS.phones[0].tel}`}
                  tabIndex={mobileOpen ? undefined : -1}
                  className="inline-flex items-center gap-2 transition-colors hover:text-coffee"
                >
                  <Phone className="h-4 w-4 text-coffee" aria-hidden="true" />
                  {BUSINESS.phones[0].display}
                </a>
                <a
                  href={`tel:${BUSINESS.phones[1].tel}`}
                  tabIndex={mobileOpen ? undefined : -1}
                  className="inline-flex items-center gap-2 transition-colors hover:text-coffee"
                >
                  <Phone className="h-4 w-4 text-coffee" aria-hidden="true" />
                  {BUSINESS.phones[1].display}
                </a>
              </div>
              <a
                href={`mailto:${BUSINESS.email}`}
                tabIndex={mobileOpen ? undefined : -1}
                className="inline-flex items-center gap-2 text-sm text-charcoal transition-colors hover:text-coffee"
              >
                <Mail
                  className="h-4 w-4 shrink-0 text-coffee"
                  aria-hidden="true"
                />
                <span className="break-all">{BUSINESS.email}</span>
              </a>
              <a
                href={quoteWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={mobileOpen ? undefined : -1}
                onClick={handleCloseMenu}
                className="group mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-espresso px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-all duration-200 hover:bg-coffee active:scale-[0.98]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-caramel" />
                <span>Get a Quote on WhatsApp</span>
                <ArrowUpRight
                  className="h-4 w-4 text-caramel transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
