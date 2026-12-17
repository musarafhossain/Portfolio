"use client";

import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  ArrowUpRight01Icon,
  Cancel01Icon,
  Github01Icon,
  Image02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { TiltCard } from "./TiltCard";
import { projectImages, type Project, type SiteContent } from "@/lib/content-types";
import { assetUrl, cn, safeUrl } from "@/lib/utils";
import { Reveal, Section } from "./Section";

const ALL = "All";

function ProjectImage({ project, className }: { project: Project; className?: string }) {
  const img = assetUrl(project.image);
  return (
    <div className={cn("aspect-video overflow-hidden bg-surface-2", className)}>
      {img ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={img}
          alt={`${project.title} — screenshot`}
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-top"
        />
      ) : (
        <div className="grid size-full place-items-center bg-gradient-to-br from-accent/30 to-transparent text-4xl font-bold text-foreground/30">
          {project.title.slice(0, 2)}
        </div>
      )}
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const live = safeUrl(project.liveUrl);
  const repo = safeUrl(project.repoUrl);
  if (!live && !repo) return null;
  return (
    <div className="flex gap-4 text-sm font-medium">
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
  );
}

function Tags({ tags }: { tags: string[] }) {
  const list = tags.filter(Boolean);
  if (!list.length) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {list.map((t) => (
        <li key={t} className="rounded-full bg-surface-2 px-3 py-1 text-xs text-foreground/80">
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Screenshot viewer: main image, arrows, thumbnails, arrow-key navigation. */
function Gallery({ project, onClose }: { project: Project; onClose: () => void }) {
  const images = projectImages(project);
  const [index, setIndex] = useState(0);
  const count = images.length;
  const go = useCallback((d: number) => setIndex((i) => (i + d + count) % count), [count]);

  useEffect(() => {
    if (count < 2) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count, go]);

  const close = (
    <button
      type="button"
      onClick={onClose}
      aria-label="Close"
      className="absolute top-3 right-3 z-10 grid size-10 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition-colors hover:bg-black/80"
    >
      <HugeiconsIcon icon={Cancel01Icon} size={18} />
    </button>
  );

  if (count === 0) {
    return (
      <div className="relative">
        <ProjectImage project={project} />
        {close}
      </div>
    );
  }

  const arrow = "absolute top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition-colors hover:bg-black/80";
  return (
    <div>
      <div className="relative aspect-video overflow-hidden bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={images[index]}
          src={assetUrl(images[index])}
          alt={`${project.title} — screenshot ${index + 1} of ${count}`}
          className="size-full animate-[fade-in_.3s_ease] object-contain"
        />
        {close}
        {count > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous screenshot" className={cn(arrow, "left-3")}>
              <HugeiconsIcon icon={ArrowLeft01Icon} size={18} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next screenshot" className={cn(arrow, "right-3")}>
              <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
            </button>
            <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 font-mono text-xs text-white backdrop-blur">
              {index + 1} / {count}
            </span>
          </>
        )}
      </div>
      {count > 1 && (
        <ul className="flex gap-2 overflow-x-auto border-b border-border bg-surface-2/50 p-3" aria-label="Screenshots">
          {images.map((src, i) => (
            <li key={`${src}-${i}`} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show screenshot ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  "block h-14 w-24 overflow-hidden rounded-md border-2 transition",
                  i === index ? "border-accent" : "border-transparent opacity-60 hover:opacity-100",
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={assetUrl(src)} alt="" loading="lazy" className="size-full object-cover object-top" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) d.showModal();
    if (!project && d.open) d.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-labelledby="project-dialog-title"
      className="m-auto w-[min(100%-2rem,48rem)] max-h-[90svh] overflow-y-auto rounded-2xl border border-border bg-surface p-0 text-foreground backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      {project && (
        <article>
          <Gallery key={project.id} project={project} onClose={onClose} />
          <div className="space-y-5 p-6 sm:p-8">
            <div className="flex items-start justify-between gap-3">
              <h3 id="project-dialog-title" className="text-2xl font-semibold">
                {project.title}
              </h3>
              <span className="font-mono text-sm text-muted">
                {project.featured && <span className="mr-2 text-accent">★</span>}
                {project.year}
              </span>
            </div>
            {project.summary && <p className="text-lg leading-relaxed text-muted">{project.summary}</p>}
            {project.description && (
              <p className="whitespace-pre-line leading-relaxed text-foreground/80">{project.description}</p>
            )}
            <Tags tags={project.tags} />
            <ProjectLinks project={project} />
          </div>
        </article>
      )}
    </dialog>
  );
}

export function Projects({ content }: { content: SiteContent }) {
  const [filter, setFilter] = useState(ALL);
  const [open, setOpen] = useState<Project | null>(null);

  const projects = useMemo(
    () => [...content.projects].sort((a, b) => Number(b.featured) - Number(a.featured)),
    [content.projects],
  );

  // Offer the tags used by two or more projects as filters (max 8).
  const filters = useMemo(() => {
    const count = new Map<string, number>();
    for (const p of projects) for (const t of new Set(p.tags.filter(Boolean))) count.set(t, (count.get(t) ?? 0) + 1);
    const tags = [...count].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([t]) => t);
    return tags.length ? [ALL, ...tags] : [];
  }, [projects]);

  const active = filters.includes(filter) ? filter : ALL;
  const shown = active === ALL ? projects : projects.filter((p) => p.tags.includes(active));

  return (
    <Section id="projects" eyebrow="Selected work" title="Things I have built">
      {filters.length > 0 && (
        <div role="group" aria-label="Filter projects" className="-mt-4 mb-10 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={active === f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition-colors",
                active === f
                  ? "border-accent bg-accent/15 text-accent"
                  : "border-border text-muted hover:border-accent/60 hover:text-foreground",
              )}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {shown.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.08}>
            <TiltCard max={7}>
            <SpotlightCard
              spotlightColor="color-mix(in srgb, var(--accent) 25%, transparent)"
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <button
                type="button"
                onClick={() => setOpen(p)}
                aria-label={`Open details for ${p.title}`}
                className="group block overflow-hidden text-left"
              >
                <span className="relative block">
                  <ProjectImage project={p} className="transition-transform duration-500 group-hover:scale-[1.03]" />
                  {projectImages(p).length > 1 && (
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1 text-xs text-white backdrop-blur">
                      <HugeiconsIcon icon={Image02Icon} size={14} />
                      {projectImages(p).length} screens
                    </span>
                  )}
                </span>
              </button>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-semibold">
                    <button type="button" onClick={() => setOpen(p)} className="text-left hover:text-accent">
                      {p.title}
                    </button>
                  </h3>
                  <span className="font-mono text-xs text-muted">
                    {p.featured && <span className="mr-2 text-accent">★</span>}
                    {p.year}
                  </span>
                </div>
                <p className="mt-3 leading-relaxed text-muted">{p.summary}</p>
                <div className="mt-5">
                  <Tags tags={p.tags} />
                </div>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
                  <ProjectLinks project={p} />
                  {(p.description || projectImages(p).length > 1) && (
                    <button
                      type="button"
                      onClick={() => setOpen(p)}
                      className="text-sm font-medium text-muted underline-offset-4 hover:text-foreground hover:underline"
                    >
                      {projectImages(p).length > 1 ? "Details & screens" : "Details"}
                    </button>
                  )}
                </div>
              </div>
            </SpotlightCard>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </Section>
  );
}
