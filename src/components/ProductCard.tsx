import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from "@/lib/business";
import type { ProductItem } from "@/lib/catalog";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function ProductCard({ product }: { product: ProductItem }) {
  const enquiryHref = getWhatsAppUrl(WHATSAPP_MESSAGES.product(product.name));

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-espresso/10 bg-white shadow-[0_8px_30px_-18px_rgba(36,21,15,0.2)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-caramel/65 hover:shadow-[0_22px_48px_-20px_rgba(36,21,15,0.28)]">
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-espresso/8 bg-white">
        <div className="relative h-full w-full p-4 pt-11">
          <div className="relative h-full w-full">
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
            />
          </div>
        </div>
        <div className="pointer-events-none absolute left-3.5 top-3.5">
          <span className="inline-block rounded-full bg-espresso/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-cream backdrop-blur-sm">
            {product.categoryLabel}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-xl font-semibold leading-snug text-espresso">
          {product.name}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal/80">
          {product.description}
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-espresso/10 pt-4">
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-coffee">
            Commercial Supply
          </span>
          <a
            href={enquiryHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-espresso px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-coffee hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel active:scale-[0.97]"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 text-caramel transition-transform duration-200 group-hover/btn:scale-110" />
            <span>Enquire Now</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-caramel transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </article>
  );
}
