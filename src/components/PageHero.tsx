import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-espresso py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="animate-ambient-glow pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(213,166,107,0.16),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(111,64,40,0.28),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="animate-fade-up mb-6 flex items-center gap-2 text-xs font-medium tracking-wider text-cream/65"
        >
          <Link href="/" className="transition-colors hover:text-caramel">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-caramel/70" aria-hidden="true" />
          <span className="text-caramel">{breadcrumbLabel}</span>
        </nav>

        <div className="max-w-3xl">
          <div className="animate-fade-up mb-3.5 inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="h-[1.5px] w-7 bg-caramel" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-caramel">
              {eyebrow}
            </span>
          </div>
          <h1 className="animate-fade-up-delay-1 font-serif text-4xl font-semibold leading-[1.12] text-white sm:text-5xl lg:text-[3.35rem]">
            {title}
          </h1>
          <p className="animate-fade-up-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-cream/80 sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
