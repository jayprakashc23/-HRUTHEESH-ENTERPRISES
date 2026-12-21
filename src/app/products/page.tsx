import type { Metadata } from "next";
import { WHATSAPP_MESSAGES } from "@/lib/business";
import { PageHero } from "@/components/PageHero";
import { ProductCatalogClient } from "@/components/ProductCatalogClient";
import { EnquiryCtaBanner } from "@/components/EnquiryCtaBanner";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore HRUTHEESH ENTERPRISES' complete 9-category product catalogue: Water Dispensers, Other Products, Tea Bags, Filter Coffee Machines, Tea Mix Powder, Filter Coffee, Premix Coffee Powder, Premix Coffee Machines, and Clean and Hygiene Products.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product Catalogue"
        title="Coffee, Tea, Dispensers, Machines & Hygiene Supplies"
        description="Browse our nine product categories featuring Atlantis water dispensers, pantry essentials, tea bags, filter coffee machines, tea and coffee premix powders, filter coffee, premix vending machines, and commercial hygiene products."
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
