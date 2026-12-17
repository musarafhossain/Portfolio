"use client";

import { ArrowUpRight01Icon, Download04Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import BlurText from "@/components/react-bits/BlurText";
import RotatingText from "@/components/react-bits/RotatingText";
import ShinyText from "@/components/react-bits/ShinyText";
import StarBorder from "@/components/react-bits/StarBorder";
import type { SiteContent } from "@/lib/content-types";
import { safeUrl } from "@/lib/utils";
import { SocialIcon } from "./icons";

// WebGL background: loaded after the page so it never blocks first paint.
const Aurora = dynamic(() => import("@/components/react-bits/Aurora"), { ssr: false });

export function Hero({ content }: { content: SiteContent }) {
  const { profile, socials, theme, sections } = content;
  const reduceMotion = useReducedMotion();
  const roles = profile.roles.filter(Boolean);
  const resume = safeUrl(profile.resumeUrl);

  return (
    <section id="top" className="relative isolate flex min-h-svh items-center overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-60" aria-hidden>
        {!reduceMotion && theme.auroraColors.length >= 2 && (
          <Aurora colorStops={theme.auroraColors} amplitude={1} blend={0.5} speed={0.6} />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 pt-24 pb-16">
        {profile.available && profile.availableText && (
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-sm backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            <ShinyText text={profile.availableText} speed={3} />
          </div>
        )}

        <p className="text-lg text-muted sm:text-xl">{profile.greeting}</p>
        <h1 className="mt-2 text-5xl font-bold tracking-tight sm:text-7xl">
          <BlurText key={profile.name} text={profile.name} animateBy="letters" delay={40} trigger="load" />
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-2xl font-medium sm:text-3xl">
          {roles.length > 1 && !reduceMotion ? (
            <RotatingText
              key={roles.join("|")}
              texts={roles}
              mainClassName="overflow-hidden rounded-lg bg-accent/15 px-3 py-1 text-accent ring-1 ring-accent/30"
              rotationInterval={2600}
              staggerDuration={0.02}
              splitBy="characters"
            />
          ) : (
            <span className="rounded-lg bg-accent/15 px-3 py-1 text-accent ring-1 ring-accent/30">
              {roles[0] || profile.role}
            </span>
          )}
        </div>

        {profile.tagline && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{profile.tagline}</p>}

        <div className="mt-10 flex flex-wrap items-center gap-4">
          {(sections.projects || sections.contact) && (
            <StarBorder
              as="a"
              href={sections.projects ? "#projects" : "#contact"}
              color="var(--accent)"
              duration={5}
              className="font-medium"
            >
              <span className="inline-flex items-center gap-2">
                {sections.projects ? "See my work" : "Get in touch"}
                <HugeiconsIcon icon={ArrowUpRight01Icon} size={18} />
              </span>
            </StarBorder>
          )}
          {resume && (
            <a
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              <HugeiconsIcon icon={Download04Icon} size={18} />
              Resume
            </a>
          )}
        </div>

        {socials.length > 0 && (
          <ul className="mt-10 flex flex-wrap gap-3">
            {socials.map((s, i) => {
              const href = safeUrl(s.url);
              if (!href) return null;
              return (
                <li key={`${s.icon}-${i}`}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="grid size-11 place-items-center rounded-full border border-border bg-surface/60 text-muted backdrop-blur transition-colors hover:border-accent hover:text-accent"
                  >
                    <SocialIcon name={s.icon} />
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
