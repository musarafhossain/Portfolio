import type { MetadataRoute } from "next";
import { SITE_URL, absoluteUrl } from "@/lib/seo";
import { getBuildContent } from "@/lib/server-content";

// Written to out/sitemap.xml by the static export.
export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const content = await getBuildContent();
  const images = [content.profile.photo, ...content.projects.map((p) => p.image)]
    .filter(Boolean)
    .map((p) => absoluteUrl(p));
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: content.updatedAt ? new Date(content.updatedAt) : new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: images.length ? images : undefined,
    },
  ];
}
