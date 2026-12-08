import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { BUSINESS } from "@/lib/business";
import { getCompanyLogoPath } from "@/lib/logo";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${BUSINESS.name} | Coffee, Tea, Vending Machines & Commercial Hygiene Supplies`,
    template: `%s | ${BUSINESS.name}`,
  },
  description:
    "Bengaluru-based manufacturing and trading enterprise established in 2017, supplying filter coffee powder, Assam tea powder, premix blends, coffee and tea vending machines, filter coffee machines, and commercial hygiene supplies.",
  keywords: [
    "Hrutheesh Enterprises",
    "Bengaluru coffee supplier",
    "Filter coffee powder Bengaluru",
    "Assam tea powder",
    "Tea and coffee vending machines",
    "Filter coffee machines",
    "Coffee and tea premix powder",
    "Commercial cleaning and hygiene supplies",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const logoSrc = getCompanyLogoPath();

  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-charcoal antialiased">
        <Navbar logoSrc={logoSrc} />
        <main className="flex-1">{children}</main>
        <Footer logoSrc={logoSrc} />
        <FloatingWhatsAppButton />
      </body>
    </html>
  );
}
