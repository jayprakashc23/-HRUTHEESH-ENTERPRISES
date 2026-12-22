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
    full: "VHQ4+PJ9, Vallabha Nagar, Bikasipura, Bengaluru, Karnataka 560062, India",
    line1: "VHQ4+PJ9, Vallabha Nagar",
    line2: "Bikasipura",
    cityStatePin: "Bengaluru, Karnataka 560062, India",
    city: "Bengaluru",
    state: "Karnataka",
  },
  maps: {
    coordinates: {
      lat: 12.889322,
      lng: 77.556699,
    },
    embedUrl:
      "https://www.google.com/maps?q=12.889322,77.556699&hl=en&z=16&output=embed",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=12.889322,77.556699",
    externalUrl:
      "https://www.google.com/maps/search/?api=1&query=12.889322,77.556699",
  },
  logoPath: "/images/logo.png",
  /**
   * Official HRUTHEESH ENTERPRISES WhatsApp enquiry number (+91 9902268084).
   */
  whatsappNumber: "919902268084",
  whatsappDisplay: "+91 99022 68084",
} as const;

export function buildWhatsAppEnquiryMessage(productOrService?: string): string {
  const interestLine = productOrService?.trim()
    ? `Product or Service Interested In: ${productOrService.trim()}`
    : "Product or Service Interested In:";

  return [
    "Hello Hrutheesh Enterprises,",
    "",
    "I would like to enquire about your products and services.",
    "",
    "Name:",
    "Business / Organisation:",
    interestLine,
    "Message:",
    "",
    "Please share more details and pricing.",
    "",
    "Thank you.",
  ].join("\n");
}

export const WHATSAPP_MESSAGES = {
  general: buildWhatsAppEnquiryMessage(),
  contact: buildWhatsAppEnquiryMessage(),
  quote: buildWhatsAppEnquiryMessage("Business Quote Request"),
  hero: buildWhatsAppEnquiryMessage(
    "Coffee, Tea, Vending Machines & Commercial Supplies"
  ),
  vending: buildWhatsAppEnquiryMessage(
    "Commercial Tea, Coffee & Filter Coffee Vending Machines"
  ),
  bulk: buildWhatsAppEnquiryMessage(
    "Bulk Beverage, Vending Machine & Commercial Hygiene Supply"
  ),
  category: (categoryTitle: string) =>
    buildWhatsAppEnquiryMessage(categoryTitle),
  product: (productName: string) => buildWhatsAppEnquiryMessage(productName),
  industry: (sectorName: string) =>
    buildWhatsAppEnquiryMessage(
      `Beverage, Vending & Hygiene Solutions for ${sectorName}`
    ),
} as const;

export function getWhatsAppUrl(prefilledMessage?: string): string {
  const base = `https://wa.me/${BUSINESS.whatsappNumber}`;
  const message = prefilledMessage ?? WHATSAPP_MESSAGES.general;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "ABOUT US", href: "/about" },
  { label: "PRODUCTS", href: "/products" },
  { label: "VENDING SOLUTIONS", href: "/vending-solutions" },
  { label: "INDUSTRIES", href: "/industries" },
  { label: "CONTACT US", href: "/contact" },
] as const;
