import Image from "next/image";
import { ArrowUpRight, Droplets, ShieldCheck, Sparkles } from "lucide-react";
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from "@/lib/business";
import type { HygieneVisualVariant, ProductItem } from "@/lib/catalog";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

function HygieneStudioPlate({
  variant,
  title,
}: {
  variant: HygieneVisualVariant;
  title: string;
}) {
  const meta =
    variant === "cleaning"
      ? {
          icon: Sparkles,
          subtitle: "Kitchen · Pantry · Surface Care",
          accentBg: "from-[#F7F3EA] via-[#EFE7D8] to-[#E6D9C3]",
        }
      : variant === "hygiene"
        ? {
            icon: Droplets,
            subtitle: "Washroom · Counter · Hand Care",
            accentBg: "from-[#F7F3EA] via-[#EDE6DA] to-[#DFD3C0]",
          }
        : {
            icon: ShieldCheck,
            subtitle: "Facility · Floor · Daily Upkeep",
            accentBg: "from-[#F7F3EA] via-[#ECE4D6] to-[#E2D6C2]",
          };

  const Icon = meta.icon;

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${meta.accentBg} p-6 text-center transition-transform duration-700 group-hover:scale-105`}
    >
      {/* Subtle architectural concentric ring frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-xl border border-espresso/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-caramel/20 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-coffee/12 blur-2xl"
      />

      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-caramel/40 bg-espresso text-caramel shadow-md shadow-espresso/15">
        <Icon className="h-7 w-7 stroke-[1.6]" aria-hidden="true" />
      </div>
      <p className="relative mt-4 font-serif text-lg font-semibold text-espresso">
        {title}
      </p>
      <p className="relative mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-coffee">
        {meta.subtitle}
      </p>
    </div>
  );
}

export function ProductCard({ product }: { product: ProductItem }) {
  const enquiryHref = getWhatsAppUrl(WHATSAPP_MESSAGES.product(product.name));

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-espresso/10 bg-white shadow-[0_8px_30px_-18px_rgba(36,21,15,0.2)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-caramel/65 hover:shadow-[0_22px_48px_-20px_rgba(36,21,15,0.28)]">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          />
        ) : (
          <HygieneStudioPlate
            variant={product.hygieneVariant ?? "cleaning"}
            title={product.name}
          />
        )}
        <div className="pointer-events-none absolute left-3.5 top-3.5">
          <span className="inline-block rounded-full bg-espresso/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-cream backdrop-blur-sm">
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
