import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[62vh] items-center justify-center bg-cream px-4 py-24">
      <div className="max-w-lg text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-coffee">
          Page Not Found
        </span>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-espresso sm:text-5xl">
          We couldn’t find that page.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-charcoal/80 sm:text-base">
          The link may have moved or been mistyped. Return to our homepage or
          explore our coffee, tea, vending, and commercial hygiene catalogue.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-coffee"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-caramel" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-espresso/20 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-espresso transition-colors hover:border-coffee hover:text-coffee"
          >
            <span>Explore Products</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
