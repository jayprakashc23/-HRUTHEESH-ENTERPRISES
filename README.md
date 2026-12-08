# HRUTHEESH ENTERPRISES — Corporate Website

Official business website for **HRUTHEESH ENTERPRISES**, a Bengaluru-based coffee, tea, vending machine, and commercial hygiene products enterprise established in 2017.

## Tech Stack
- **Framework:** Next.js (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Hosting:** Ready for Vercel deployment

## Pages Included
- `/` — Home (Hero, Business Highlights, 4 Product Categories, Why Choose Us, Industries We Serve, About Preview, Enquiry CTA)
- `/about` — Company Profile, Story, Verified Business Details, Product Categories Overview
- `/products` — Filterable Product Catalogue across all 7 categories (URL-synced `?category=...`)
- `/vending-solutions` — Tea Vending Machines, Coffee Vending Machines, Filter Coffee Machines
- `/industries` — Customer segments suited to our product lines (Corporate Offices, Hotels, Restaurants, Retail Businesses, Educational Institutions, Commercial Establishments)
- `/contact` — Direct Contact Information, GSTIN & Address, Google Maps Embed, and Contact Enquiry Form (`?product=...` pre-selection supported)

## Important Setup Checklist Before Publishing

1. **Place the Original Company Logo:**
   Copy the original logo file to:
   ```text
   public/images/logo.png
   ```
   The `BrandLogo` component renders `/images/logo.png` directly at its native aspect ratio without recolouring, inverting, or distorting it.

2. **Optional WhatsApp Integration (after proprietor confirmation):**
   Set `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` or Vercel Environment Variables (digits with country code, e.g. `919902268084`) once confirmed by the proprietor. Until configured, no unconfirmed WhatsApp link is displayed.

3. **Connect Custom Domain on Vercel:**
   Set `NEXT_PUBLIC_SITE_URL` in Vercel Environment Variables (e.g., `https://yourdomain.com`) so `sitemap.xml` and `robots.txt` emit canonical URLs.

4. **Optional Backend for Contact Form:**
   The Contact Enquiry Form currently prepares a validated enquiry summary with one-click email app (`mailto:`) and clipboard copy actions, and transparently informs visitors that submissions are not stored online until a backend endpoint is connected.

## Local Development

```bash
npm install
npm run dev
```

## Type Check & Production Build

```bash
npm run typecheck
npm run build
npm run start
```
