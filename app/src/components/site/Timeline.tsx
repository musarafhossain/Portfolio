import { Briefcase01Icon, MortarboardIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { SiteContent } from "@/lib/content-types";
import { assetUrl } from "@/lib/utils";
import { Reveal, Section } from "./Section";

function Logo({ src, fallback }: { src: string; fallback: typeof Briefcase01Icon }) {
  const url = assetUrl(src);
  return (
    <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl border border-border bg-surface-2 text-accent">
      {url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt="" className="size-full object-cover" />
      ) : (
        <HugeiconsIcon icon={fallback} size={22} />
      )}
    </span>
  );
}

function Period({ start, end, current }: { start: string; end: string; current?: boolean }) {
  const to = current ? "Present" : end;
  return (
    <span className="font-mono text-xs text-muted">
      {start}
      {to && ` — ${to}`}
    </span>
  );
}

export function Experience({ content }: { content: SiteContent }) {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I have worked">
      <ol className="relative space-y-6 border-l border-border pl-6 sm:pl-8">
        {content.experience.map((e, i) => (
          <li key={e.id} className="relative">
            <span className="absolute top-6 -left-[29px] size-3 rounded-full bg-accent ring-4 ring-background sm:-left-[37px]" />
            <Reveal delay={i * 0.05}>
              <article className="rounded-2xl border border-border bg-surface p-6">
                <div className="flex flex-wrap items-start gap-4">
                  <Logo src={e.logo} fallback={Briefcase01Icon} />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-semibold">{e.role}</h3>
                    <p className="text-muted">
                      {e.company}
                      {e.type && ` · ${e.type}`}
                      {e.location && ` · ${e.location}`}
                    </p>
                  </div>
                  <Period start={e.start} end={e.end} current={e.current} />
                </div>
                {e.description && <p className="mt-4 leading-relaxed text-muted">{e.description}</p>}
                {e.highlights.filter(Boolean).length > 0 && (
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-muted marker:text-accent">
                    {e.highlights.filter(Boolean).map((h, hi) => (
                      <li key={hi}>{h}</li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Education({ content }: { content: SiteContent }) {
  return (
    <Section id="education" eyebrow="Education" title="What I have studied">
      <div className="grid gap-6 md:grid-cols-2">
        {content.education.map((e, i) => (
          <Reveal key={e.id} delay={i * 0.05}>
            <article className="h-full rounded-2xl border border-border bg-surface p-6">
              <div className="flex items-start gap-4">
                <Logo src={e.logo} fallback={MortarboardIcon} />
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-semibold">{e.degree}</h3>
                  {e.field && <p className="text-accent">{e.field}</p>}
                  <p className="text-muted">{e.institution}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <Period start={e.start} end={e.end} />
                {e.grade && (
                  <span className="rounded-full bg-accent/15 px-3 py-1 text-xs text-accent">{e.grade}</span>
                )}
              </div>
              {e.description && <p className="mt-4 leading-relaxed text-muted">{e.description}</p>}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
