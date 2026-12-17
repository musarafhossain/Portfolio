import type { SiteContent } from "./content-types";
import { API_URL, seedContent, withDefaults } from "./utils";

/**
 * Content used when the site is built (static export). Asks the API, and falls
 * back to seed.json when it is not running, so a build never fails on it.
 * The page re-fetches live content in the browser, so admin edits show without
 * a rebuild; only SEO tags need a rebuild.
 */
export async function getBuildContent(): Promise<SiteContent> {
  try {
    const res = await fetch(`${API_URL}/content`, { signal: AbortSignal.timeout(3000), cache: "no-store" });
    if (!res.ok) return seedContent;
    const json = await res.json();
    return withDefaults(json?.data);
  } catch {
    return seedContent;
  }
}
