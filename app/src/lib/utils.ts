import seed from "@/content/seed.json";
import type { SiteContent } from "./content-types";

export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:3336/api/v1").replace(/\/+$/, "");

/** Origin of the API server (API_URL without /api/v1); uploads live there under /uploads. */
const API_ORIGIN = API_URL.replace(/\/api\/v\d+$/, "");

export const seedContent = seed as SiteContent;

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/** Turns a stored image/file path into a URL the browser can load. */
export function assetUrl(path: string | undefined | null): string {
  if (!path) return "";
  if (path.startsWith("/uploads/")) return API_ORIGIN + path;
  return path;
}

/** Only lets http(s), mailto, tel and site-relative links through. */
export function safeUrl(url: string | undefined | null): string | undefined {
  if (!url) return undefined;
  const value = url.trim();
  if (/^(https?:|mailto:|tel:)/i.test(value) || (value.startsWith("/") && !value.startsWith("//"))) {
    return value.startsWith("/uploads/") ? assetUrl(value) : value;
  }
  return undefined;
}

/** Fills keys missing from stored content with the seed values (shallow, per section). */
export function withDefaults(data: Partial<SiteContent> | null | undefined): SiteContent {
  const base = seedContent;
  if (!data || typeof data !== "object") return base;
  const out = { ...base, ...data } as SiteContent;
  for (const key of ["profile", "contact", "seo", "theme", "sections"] as const) {
    out[key] = { ...base[key], ...(data[key] ?? {}) } as never;
  }
  return out;
}

export function newId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
}
