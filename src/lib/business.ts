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
  employees: 4,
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
   * Optional WhatsApp number — intentionally inactive until the proprietor
   * confirms the official WhatsApp number via NEXT_PUBLIC_WHATSAPP_NUMBER.
   */
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
} as const;

export function getWhatsAppUrl(prefilledMessage?: string): string | null {
  if (!BUSINESS.whatsappNumber) return null;
  const query = prefilledMessage
    ? `?text=${encodeURIComponent(prefilledMessage)}`
    : "";
  return `https://wa.me/${BUSINESS.whatsappNumber}${query}`;
}

export const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "ABOUT US", href: "/about" },
  { label: "PRODUCTS", href: "/products" },
  { label: "VENDING SOLUTIONS", href: "/vending-solutions" },
  { label: "INDUSTRIES", href: "/industries" },
  { label: "CONTACT US", href: "/contact" },
] as const;
