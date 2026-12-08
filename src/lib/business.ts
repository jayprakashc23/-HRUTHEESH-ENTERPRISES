export interface PhoneContact {
  display: string;
  tel: string;
}

export const BUSINESS = {
  name: "HRUTHEESH ENTERPRISES",
  shortName: "Hrutheesh Enterprises",
  establishedYear: 2017,
  businessType: "Sole Proprietorship",
  natureOfBusiness: "Manufacturing and Trading",
  proprietor: "SK Muneere Gowda",
  employees: 6,
  gstin: "29DPWPM8802N1ZQ",
  email: "hrutheesh.enterprises@gmail.com",
  phones: [
    { display: "9902268084", tel: "+919902268084" },
    { display: "8147878258", tel: "+918147878258" },
  ] as readonly PhoneContact[],
  address: {
    full: "#29, Gokul Nagar, Doddakalasandra, Kanakapura Main Road, Bengaluru, Karnataka – 560062, India.",
    line1: "#29, Gokul Nagar, Doddakalasandra",
    line2: "Kanakapura Main Road",
    cityStatePin: "Bengaluru, Karnataka – 560062, India",
    city: "Bengaluru",
    state: "Karnataka",
  },
  maps: {
    embedUrl:
      "https://maps.google.com/maps?q=29,+Gokul+Nagar,+Doddakalasandra,+Kanakapura+Main+Road,+Bengaluru,+Karnataka+560062,+India&t=&z=15&ie=UTF8&iwloc=&output=embed",
    externalUrl:
      "https://www.google.com/maps/search/?api=1&query=29+Gokul+Nagar+Doddakalasandra+Kanakapura+Main+Road+Bengaluru+Karnataka+560062+India",
  },
  logoPath: "/images/logo.png",
  /**
   * Official HRUTHEESH ENTERPRISES WhatsApp enquiry number (+91 9902268084).
   */
  whatsappNumber:
    (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919902268084").replace(
      /\D/g,
      ""
    ) || "919902268084",
} as const;

export const WHATSAPP_MESSAGES = {
  general:
    "Hello Hrutheesh Enterprises, I would like to enquire about your coffee, tea, vending machines, and commercial hygiene supplies.",
  quote:
    "Hello Hrutheesh Enterprises, I would like to request a quote for my business requirements.",
  hero:
    "Hello Hrutheesh Enterprises, I visited your website and would like to enquire about your coffee, tea, vending machine, and commercial supply solutions.",
  vending:
    "Hello Hrutheesh Enterprises, I would like to enquire about your commercial tea, coffee, and filter coffee vending machines.",
  bulk:
    "Hello Hrutheesh Enterprises, I would like to request a quote for bulk beverage, vending machine, or commercial hygiene supply.",
  category: (categoryTitle: string) =>
    `Hello Hrutheesh Enterprises, I would like to enquire about your ${categoryTitle}. Please share product details and commercial pricing.`,
  product: (productName: string) =>
    `Hello Hrutheesh Enterprises, I am interested in ${productName}. Please share details and commercial pricing.`,
  industry: (sectorName: string) =>
    `Hello Hrutheesh Enterprises, I would like to enquire about beverage, vending, and hygiene supply solutions for ${sectorName}.`,
} as const;

export function getWhatsAppUrl(prefilledMessage?: string): string {
  const base = `https://wa.me/${BUSINESS.whatsappNumber}`;
  if (!prefilledMessage) return base;
  return `${base}?text=${encodeURIComponent(prefilledMessage)}`;
}

export const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "ABOUT US", href: "/about" },
  { label: "PRODUCTS", href: "/products" },
  { label: "VENDING SOLUTIONS", href: "/vending-solutions" },
  { label: "INDUSTRIES", href: "/industries" },
  { label: "CONTACT US", href: "/contact" },
] as const;
