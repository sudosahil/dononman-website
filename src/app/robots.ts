import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

// Staging blocks crawlers; the production build sets NEXT_PUBLIC_INDEXABLE=1.
export default function robots(): MetadataRoute.Robots {
  const indexable = process.env.NEXT_PUBLIC_INDEXABLE === "1";
  return { rules: indexable ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
