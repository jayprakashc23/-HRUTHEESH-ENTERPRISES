import type { Metadata } from "next";
import { WHATSAPP_MESSAGES } from "@/lib/business";
import { PageHero } from "@/components/PageHero";
import { ProductCatalogClient } from "@/components/ProductCatalogClient";
import { EnquiryCtaBanner } from "@/components/EnquiryCtaBanner";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore HRUTHEESH ENTERPRISES' complete product catalogue: filter coffee powder, coffee beans, Assam tea powder, tea bags, premixes, Boost and Horlicks, vending machines, filter coffee machines, and commercial hygiene supplies.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product Catalogue"
        title="Coffee, Tea, Premixes, Machines & Commercial Supplies"
        description="Browse our organized range of beverage powders, premix blends, commercial vending and filter coffee machines, and workplace hygiene supplies. Enquire directly for current availability and commercial supply options."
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
