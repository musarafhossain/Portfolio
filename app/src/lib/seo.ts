import { projectImages, type SiteContent } from "./content-types";
import { assetUrl } from "./utils";

/**
 * SEO helpers used at build time (metadata, sitemap, JSON-LD).
 * See docs/08-SEO-Performance-Plan.md.
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

/** Generated at build time by src/app/og-image.png/route.tsx; used when no share image is set in /admin. */
export const DEFAULT_OG_IMAGE = "/og-image.png";

/** Absolute URL for a site path, an /uploads/ path or a full URL. */
export function absoluteUrl(path: string): string {
  const url = assetUrl(path);
  if (!url) return "";
  if (/^https?:\/\//i.test(url)) return url;
  return SITE_URL + (url.startsWith("/") ? url : `/${url}`);
}

export function splitKeywords(value: string | undefined): string[] {
  return (value ?? "")
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);
}

export function twitterHandle(value: string | undefined): string | undefined {
  const v = (value ?? "").trim().replace(/^https?:\/\/(www\.)?(twitter|x)\.com\//i, "").replace(/^@/, "");
  return v ? `@${v}` : undefined;
}

/** Social links that point at a real profile (not the bare https://github.com/ placeholder). */
export function profileLinks(content: SiteContent): string[] {
  return content.socials
    .map((s) => s.url?.trim())
    .filter((url): url is string => {
      if (!url || !/^https?:\/\//i.test(url)) return false;
      try {
        return new URL(url).pathname.replace(/\/+$/, "") !== "";
      } catch {
        return false;
      }
    });
}

/** schema.org graph for the home page: Person, WebSite, ProfilePage and the projects. */
export function buildJsonLd(content: SiteContent) {
  const { profile, seo, contact, skills, experience, education, projects, sections } = content;
  const personId = `${SITE_URL}/#person`;
  const siteId = `${SITE_URL}/#website`;
  const image = profile.photo ? absoluteUrl(profile.photo) : undefined;
  const current = experience.find((e) => e.current && !/^(freelance|self[- ]?employed)$/i.test(e.company.trim()));
  const knowsAbout = Array.from(new Set(skills.flatMap((g) => g.items.map((i) => i.name)).filter(Boolean)));

  const person: Record<string, unknown> = {
    "@type": "Person",
    "@id": personId,
    name: profile.name,
    url: `${SITE_URL}/`,
    jobTitle: profile.role || undefined,
    description: seo.description || profile.tagline,
    image,
    sameAs: profileLinks(content),
    knowsAbout: knowsAbout.length ? knowsAbout : undefined,
    email: contact.email ? `mailto:${contact.email}` : undefined,
    address: (contact.location || profile.location)
      ? { "@type": "PostalAddress", addressLocality: contact.location || profile.location }
      : undefined,
    worksFor: current?.company ? { "@type": "Organization", name: current.company } : undefined,
    alumniOf: sections.education
      ? education
          .filter((e) => e.institution)
          .map((e) => ({ "@type": "EducationalOrganization", name: e.institution }))
      : undefined,
  };

  const graph: Record<string, unknown>[] = [
    person,
    {
      "@type": "WebSite",
      "@id": siteId,
      url: `${SITE_URL}/`,
      name: seo.title || profile.name,
      description: seo.description,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: `${SITE_URL}/`,
      name: seo.title || profile.name,
      isPartOf: { "@id": siteId },
      mainEntity: { "@id": personId },
      dateModified: content.updatedAt,
    },
  ];

  if (sections.projects && projects.length) {
    graph.push({
      "@type": "ItemList",
      "@id": `${SITE_URL}/#projects`,
      name: "Projects",
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: p.title,
          description: p.summary || p.description || undefined,
          image: projectImages(p).length ? projectImages(p).map(absoluteUrl) : undefined,
          url: p.liveUrl || p.repoUrl || `${SITE_URL}/#projects`,
          keywords: p.tags.length ? p.tags.join(", ") : undefined,
          dateCreated: p.year || undefined,
          creator: { "@id": personId },
        },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

/** JSON for a <script type="application/ld+json">, safe against "</script>" in content. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
}
