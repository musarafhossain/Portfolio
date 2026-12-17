import { getBuildContent } from "@/lib/server-content";
import { SITE_URL, profileLinks } from "@/lib/seo";

// out/llms.txt: a plain-text summary of the portfolio for AI assistants and
// LLM crawlers (https://llmstxt.org). Built from the same content as the page.
export const dynamic = "force-static";

export async function GET() {
  const c = await getBuildContent();
  const { profile, skills, projects, experience, education, contact, sections } = c;
  const lines: string[] = [];
  lines.push(`# ${profile.name}`, "");
  lines.push(`> ${[profile.role, profile.tagline].filter(Boolean).join(". ")}`, "");
  if (profile.about) lines.push(profile.about.trim(), "");
  const facts = [
    profile.location && `Location: ${profile.location}`,
    profile.available && profile.availableText && `Availability: ${profile.availableText}`,
    contact.email && `Email: ${contact.email}`,
    `Website: ${SITE_URL}/`,
    ...profileLinks(c).map((u) => `Profile: ${u}`),
  ].filter(Boolean) as string[];
  lines.push(...facts.map((f) => `- ${f}`), "");

  if (sections.skills && skills.length) {
    lines.push("## Skills", "");
    for (const g of skills) lines.push(`- ${g.group}: ${g.items.map((i) => i.name).join(", ")}`);
    lines.push("");
  }
  if (sections.projects && projects.length) {
    lines.push("## Projects", "");
    for (const p of projects) {
      const link = p.liveUrl || p.repoUrl;
      lines.push(`### ${p.title}${p.year ? ` (${p.year})` : ""}`, "");
      if (p.summary) lines.push(p.summary, "");
      if (p.description) lines.push(p.description.trim(), "");
      if (p.tags.length) lines.push(`Tech: ${p.tags.join(", ")}`);
      if (link) lines.push(`Link: ${link}`);
      lines.push("");
    }
  }
  if (sections.experience && experience.length) {
    lines.push("## Experience", "");
    for (const e of experience) {
      lines.push(`- ${e.role}, ${e.company} (${e.start}–${e.current ? "present" : e.end})${e.description ? `: ${e.description}` : ""}`);
    }
    lines.push("");
  }
  if (sections.education && education.length) {
    lines.push("## Education", "");
    for (const e of education) lines.push(`- ${[e.degree, e.field].filter(Boolean).join(", ")}, ${e.institution} (${e.start}–${e.end})`);
    lines.push("");
  }
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
