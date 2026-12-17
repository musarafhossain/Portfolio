"use client";

import { useReducedMotion } from "motion/react";
import LogoLoop from "@/components/react-bits/LogoLoop";
import SkillSphere from "@/components/three/SkillSphere";
import { TiltCard } from "./TiltCard";
import type { SiteContent } from "@/lib/content-types";
import { Reveal, Section } from "./Section";

export function Skills({ content }: { content: SiteContent }) {
  const groups = content.skills.filter((g) => g.items.length > 0);
  const names = Array.from(new Set(groups.flatMap((g) => g.items.map((i) => i.name)))).filter(Boolean);

  const reduceMotion = useReducedMotion() ?? false;

  return (
    <Section id="skills" eyebrow="Skills" title="Tools and technologies I work with">
      {names.length > 5 && (
        <Reveal className="mb-10">
          <SkillSphere names={names.slice(0, 40)} reduceMotion={reduceMotion} />
          <p className="mt-2 text-center text-xs text-muted">Drag to spin</p>
        </Reveal>
      )}

      {names.length > 2 && (
        <div className="mb-14 -mx-5 sm:mx-0">
          <LogoLoop
            logos={names.map((n) => ({
              node: (
                <span className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground">
                  {n}
                </span>
              ),
              title: n,
            }))}
            speed={60}
            logoHeight={40}
            gap={16}
            pauseOnHover
            fadeOut
            fadeOutColor="#07060b"
            ariaLabel="Skills"
          />
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((g, gi) => (
          <Reveal key={`${g.group}-${gi}`} delay={gi * 0.05}>
            <TiltCard max={6}>
            <div className="glass h-full rounded-2xl border border-border p-6">
              <h3 className="text-lg font-semibold">{g.group}</h3>
              <ul className="mt-5 space-y-4">
                {g.items.map((s, i) => {
                  const level = Math.max(0, Math.min(100, Number(s.level) || 0));
                  return (
                    <li key={`${s.name}-${i}`}>
                      <div className="flex justify-between text-sm">
                        <span>{s.name}</span>
                        {level > 0 && <span className="text-muted">{level}%</span>}
                      </div>
                      {level > 0 && (
                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2">
                          <div className="h-full rounded-full bg-accent" style={{ width: `${level}%` }} />
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
