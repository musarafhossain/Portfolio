"use client";

import { ArrowUpRight01Icon, Github01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import type { SiteContent } from "@/lib/content-types";
import { assetUrl, safeUrl } from "@/lib/utils";
import { Reveal, Section } from "./Section";

export function Projects({ content }: { content: SiteContent }) {
  const projects = [...content.projects].sort((a, b) => Number(b.featured) - Number(a.featured));

  return (
    <Section id="projects" eyebrow="Selected work" title="Things I have built">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => {
          const img = assetUrl(p.image);
          const live = safeUrl(p.liveUrl);
          const repo = safeUrl(p.repoUrl);
          return (
            <Reveal key={p.id} delay={(i % 2) * 0.08}>
              <SpotlightCard
                spotlightColor="rgba(139, 92, 246, 0.25)"
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface"
              >
                <div className="aspect-video overflow-hidden bg-surface-2">
                  {img ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={img} alt={p.title} loading="lazy" className="size-full object-cover" />
                  ) : (
                    <div className="grid size-full place-items-center bg-gradient-to-br from-accent/30 to-transparent text-4xl font-bold text-foreground/30">
                      {p.title.slice(0, 2)}
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-semibold">{p.title}</h3>
                    <span className="font-mono text-xs text-muted">
                      {p.featured && <span className="mr-2 text-accent">★</span>}
                      {p.year}
                    </span>
                  </div>
                  <p className="mt-3 leading-relaxed text-muted">{p.summary}</p>
                  {p.description && <p className="mt-3 text-sm leading-relaxed text-muted/80">{p.description}</p>}
                  {p.tags.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {p.tags.filter(Boolean).map((t) => (
                        <li key={t} className="rounded-full bg-surface-2 px-3 py-1 text-xs text-foreground/80">
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                  {(live || repo) && (
                    <div className="mt-auto flex gap-4 pt-6 text-sm font-medium">
                      {live && (
                        <a href={live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-accent hover:underline">
                          Live <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} />
                        </a>
                      )}
                      {repo && (
                        <a href={repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-foreground">
                          <HugeiconsIcon icon={Github01Icon} size={16} /> Code
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
