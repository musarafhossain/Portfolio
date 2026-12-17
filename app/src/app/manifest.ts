import type { MetadataRoute } from "next";
import { getBuildContent } from "@/lib/server-content";

// Written to out/manifest.webmanifest by the static export.
export const dynamic = "force-static";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const { profile, seo, theme } = await getBuildContent();
  return {
    name: seo.title || profile.name,
    short_name: profile.name.split(/\s+/)[0] || profile.name,
    description: seo.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#07060b",
    theme_color: theme.accent || "#07060b",
    lang: "en",
    categories: ["portfolio", "technology"],
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
