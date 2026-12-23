import type { Metadata } from "next";
import { WHATSAPP_MESSAGES } from "@/lib/business";
import { PageHero } from "@/components/PageHero";
import { ProductCatalogClient } from "@/components/ProductCatalogClient";
import { EnquiryCtaBanner } from "@/components/EnquiryCtaBanner";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore HRUTHEESH ENTERPRISES' complete 11-category product catalogue: Premix Coffee Machine, Filter Coffee Machine, Premix Coffee Powder, Instant Coffee, Filter Coffee, Coffee Beans, Tea Mix Powder, Tea Bags, Water Dispensers, Clean and Hygiene Products, and Other Products.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product Catalogue"
        title="Coffee, Tea, Dispensers, Machines & Hygiene Supplies"
        description="Browse our eleven product categories featuring premix coffee machines, filter coffee machines, premix coffee powder, instant coffee, filter coffee, roasted coffee beans, tea mix powder, tea bags, Atlantis water dispensers, commercial clean and hygiene products, and pantry essentials."
        breadcrumbLabel="Products"
      />

      <ProductCatalogClient />

      <EnquiryCtaBanner
        eyebrow="Bulk & Business Supply"
        headline="Need a Custom Mix of Beverages, Machines & Supplies?"
        description="Contact our Bengaluru office to discuss your product quantities and commercial supply requirements."
        buttonLabel="Request a Quote"
        whatsappMessage={WHATSAPP_MESSAGES.bulk}
      />
    </>
  );
}
