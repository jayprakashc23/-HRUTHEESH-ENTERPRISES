import type { MetadataRoute } from "next";

const ROUTES = [
  "",
  "/about",
  "/products",
  "/vending-solutions",
  "/industries",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ).replace(/\/$/, "");

  return ROUTES.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" || route === "/products" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/products" ? 0.9 : 0.8,
  }));
}
