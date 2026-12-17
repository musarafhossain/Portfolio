"use client";

import CountUp from "@/components/react-bits/CountUp";
import ProfileCard from "@/components/react-bits/ProfileCard";
import type { SiteContent } from "@/lib/content-types";
import { assetUrl } from "@/lib/utils";
import { Reveal, Section } from "./Section";

export function About({ content }: { content: SiteContent }) {
  const { profile, sections } = content;
  const photo = assetUrl(profile.photo);
  const paragraphs = profile.about.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);

  return (
    <Section id="about" eyebrow="About me" title="A little about who I am">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,380px)_1fr]">
        <Reveal className="mx-auto w-full max-w-sm">
          <ProfileCard
            avatarUrl={photo || undefined}
            name={profile.name}
            title={profile.role}
            handle={profile.location}
            status={profile.available ? "Available" : "Busy"}
            statusColor={profile.available ? "#34d399" : "#f59e0b"}
            contactText="Contact"
            showUserInfo={sections.contact}
            onContactClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            enableTilt
          />
        </Reveal>

        <div>
          <Reveal delay={0.1}>
            <div className="space-y-5 text-lg leading-relaxed text-muted">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>

          {profile.stats.length > 0 && (
            <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {profile.stats.map((s, i) => (
                <Reveal key={`${s.label}-${i}`} delay={0.15 + i * 0.05}>
                  <div className="rounded-2xl border border-border bg-surface p-5">
                    <dd className="text-3xl font-semibold text-foreground">
                      <CountUp to={Number(s.value) || 0} duration={2} separator="," />
                      <span className="text-accent">{s.suffix}</span>
                    </dd>
                    <dt className="mt-1 text-sm text-muted">{s.label}</dt>
                  </div>
                </Reveal>
              ))}
            </dl>
          )}
        </div>
      </div>
    </Section>
  );
}
