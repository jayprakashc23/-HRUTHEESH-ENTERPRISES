"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategoryId,
} from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";

const VALID_CATEGORY_IDS = new Set<string>(
  PRODUCT_CATEGORIES.map((category) => category.id)
);

const CATEGORY_ORDER = new Map<ProductCategoryId, number>(
  PRODUCT_CATEGORIES.map((category, idx) => [category.id, idx + 1])
);

function CategoryQuerySync({
  onSync,
}: {
  onSync: (category: ProductCategoryId | "all") => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const raw = searchParams.get("category");
    if (raw && VALID_CATEGORY_IDS.has(raw)) {
      onSync(raw as ProductCategoryId);
    } else {
      onSync("all");
    }
  }, [searchParams, onSync]);

  return null;
}

export function ProductCatalogClient() {
  const [activeCategory, setActiveCategory] = useState<ProductCategoryId | "all">(
    "all"
  );

  const handleSelectCategory = useCallback(
    (categoryId: ProductCategoryId | "all") => {
      setActiveCategory(categoryId);
      const nextUrl =
        categoryId === "all"
          ? "/products"
          : `/products?category=${encodeURIComponent(categoryId)}`;
      window.history.replaceState(null, "", nextUrl);
    },
    []
  );

  const visibleSections = useMemo(() => {
    const categoriesToRender =
      activeCategory === "all"
        ? PRODUCT_CATEGORIES
        : PRODUCT_CATEGORIES.filter((cat) => cat.id === activeCategory);

    return categoriesToRender.map((category) => ({
      category,
      categoryNumber: CATEGORY_ORDER.get(category.id) ?? 1,
      items: PRODUCTS.filter((product) => product.categoryId === category.id),
    }));
  }, [activeCategory]);

  const totalShown = useMemo(
    () => visibleSections.reduce((sum, section) => sum + section.items.length, 0),
    [visibleSections]
  );

  return (
    <div className="bg-white">
      <Suspense fallback={null}>
        <CategoryQuerySync onSync={setActiveCategory} />
      </Suspense>
      {/* Sticky Category Filter Bar */}
      <div className="sticky top-[66px] z-30 border-b border-espresso/10 bg-cream/95 backdrop-blur-md md:top-[99px] lg:top-[103px]">
        <div className="mx-auto max-w-7xl px-4 py-3.5 sm:px-6 sm:py-4 lg:px-8">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-coffee">
              <div className="flex items-center gap-2">
                <SlidersHorizontal
                  className="h-3.5 w-3.5 text-caramel"
                  aria-hidden="true"
                />
                <span>Filter by Category</span>
                <span className="ml-1 rounded-full bg-espresso/8 px-2.5 py-0.5 text-[11px] font-medium normal-case tracking-normal text-espresso">
                  {totalShown} {totalShown === 1 ? "item" : "items"}
                </span>
              </div>
              <span className="hidden text-[11px] font-medium tracking-[0.14em] text-coffee/80 sm:inline">
                {PRODUCT_CATEGORIES.length} Categories
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Product categories"
              className="flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === "all"}
                onClick={() => handleSelectCategory("all")}
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 active:scale-[0.97] ${
                  activeCategory === "all"
                    ? "bg-espresso text-white shadow-sm"
                    : "border border-espresso/15 bg-white text-espresso hover:border-coffee hover:text-coffee"
                }`}
              >
                All Products
              </button>

              {PRODUCT_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectCategory(category.id)}
                    className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 active:scale-[0.97] ${
                      isSelected
                        ? "bg-espresso text-white shadow-sm"
                        : "border border-espresso/15 bg-white text-espresso hover:border-coffee hover:text-coffee"
                    }`}
                  >
                    {category.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Product Sections */}
      <div className="mx-auto max-w-7xl space-y-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {visibleSections.map(({ category, categoryNumber, items }) => (
          <section
            key={category.id}
            id={category.id}
            aria-labelledby={`heading-${category.id}`}
            className="scroll-mt-48"
          >
            <Reveal>
              <div className="flex flex-col justify-between gap-4 border-b border-espresso/10 pb-6 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-coffee">
                    Category {String(categoryNumber).padStart(2, "0")}
                  </span>
                  <h2
                    id={`heading-${category.id}`}
                    className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-4xl"
                  >
                    {category.label}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal/80 sm:text-base">
                    {category.description}
                  </p>
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-coffee">
                  {items.length} {items.length === 1 ? "Product" : "Products"}
                </span>
              </div>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((product, itemIdx) => (
                <Reveal
                  key={product.id}
                  variant="scale"
                  delayMs={(itemIdx % 3) * 75}
                >
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
