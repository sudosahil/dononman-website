import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const PATHS = ["/", "/tailoring/", "/how-it-works/", "/fabrics-craft/", "/pricing/", "/client-stories/", "/about-dononman/", "/book/", "/privacy-return-policy/", "/terms-and-conditions/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((p) => ({ url: `${SITE_URL}${p}` }));
}
