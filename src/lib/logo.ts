import fs from "node:fs";
import path from "node:path";

const LOGO_CANDIDATES = [
  "/images/logo.png",
  "/images/logo.svg",
  "/images/logo.webp",
  "/images/logo.jpg",
  "/images/logo.jpeg",
  "/logo.png",
  "/logo.svg",
] as const;

/**
 * Checks the public/ directory on the server for an existing original company
 * logo asset. Returns its public URL path when present, or null when no logo
 * file has been placed yet so the header never renders a broken image or 404.
 */
export function getCompanyLogoPath(): string | null {
  const publicDir = path.join(process.cwd(), "public");

  for (const candidate of LOGO_CANDIDATES) {
    const relativePath = candidate.replace(/^\/+/, "");
    const absolutePath = path.join(publicDir, relativePath);
    if (fs.existsSync(absolutePath)) {
      return candidate;
    }
  }

  return null;
}
