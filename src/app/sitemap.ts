import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { PAGE_GROUPS } from "@/lib/pages";
import { POSTS } from "@/lib/journal";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGE_GROUPS.flatMap((g) => g.pages.map(([href]) => ({ url: `${SITE_URL}${href}` }))),
    ...POSTS.map((p) => ({ url: `${SITE_URL}/${p.slug}/`, lastModified: p.modified.slice(0, 10) })),
  ];
}
