"use client";

import type {
  Contact,
  Education,
  Experience,
  Profile,
  Project,
  Sections,
  Seo,
  SkillGroup,
  Social,
  Stat,
  Theme,
} from "@/lib/content-types";
import { newId } from "@/lib/utils";
import { SOCIAL_ICONS } from "../site/icons";
import {
  Card,
  ColorField,
  Grid,
  GalleryField,
  ImageField,
  LinesField,
  ListEditor,
  NumberField,
  SelectField,
  TagInput,
  TextArea,
  TextField,
  Toggle,
} from "./fields";

type Editor<T> = { value: T; onChange: (v: T) => void };

export function ProfileEditor({ value: p, onChange }: Editor<Profile>) {
  const set = (patch: Partial<Profile>) => onChange({ ...p, ...patch });
  return (
    <div className="space-y-6">
      <Card title="Basics">
        <Grid>
          <TextField label="Full name" value={p.name} onChange={(name) => set({ name })} />
          <TextField label="Main role" value={p.role} onChange={(role) => set({ role })} placeholder="Full-stack Developer" />
          <TextField label="Greeting" value={p.greeting} onChange={(greeting) => set({ greeting })} placeholder="Hi, I'm" />
          <TextField label="Location" value={p.location} onChange={(location) => set({ location })} />
        </Grid>
        <TagInput
          label="Rotating roles"
          hint="Shown one after another in the hero"
          value={p.roles}
          onChange={(roles) => set({ roles })}
        />
        <TextArea label="Tagline" rows={2} value={p.tagline} onChange={(tagline) => set({ tagline })} />
        <TextArea
          label="About me"
          hint="Leave a blank line between paragraphs"
          rows={7}
          value={p.about}
          onChange={(about) => set({ about })}
        />
      </Card>

      <Card title="Photo and resume">
        <ImageField label="Profile photo" value={p.photo} onChange={(photo) => set({ photo })} />
        <ImageField
          label="Resume / CV"
          hint="PDF"
          accept="application/pdf"
          value={p.resumeUrl}
          onChange={(resumeUrl) => set({ resumeUrl })}
        />
      </Card>

      <Card title="Availability">
        <Toggle label="Open to work" checked={p.available} onChange={(available) => set({ available })} />
        <TextField
          label="Badge text"
          value={p.availableText}
          onChange={(availableText) => set({ availableText })}
          placeholder="Available for freelance work"
        />
      </Card>

      <Card title="Stats">
        <ListEditor<Stat>
          items={p.stats}
          onChange={(stats) => set({ stats })}
          create={() => ({ label: "", value: 0, suffix: "+" })}
          title={(s) => (s.label ? `${s.value}${s.suffix} ${s.label}` : "")}
          addLabel="Add stat"
          render={(s, update) => (
            <div className="grid gap-4 sm:grid-cols-3">
              <TextField label="Label" value={s.label} onChange={(label) => update({ label })} placeholder="Projects done" />
              <NumberField label="Number" value={s.value} onChange={(value) => update({ value })} min={0} />
              <TextField label="Suffix" value={s.suffix} onChange={(suffix) => update({ suffix })} placeholder="+" />
            </div>
          )}
        />
      </Card>
    </div>
  );
}

const ICON_OPTIONS = Object.keys(SOCIAL_ICONS).map((k) => ({ value: k, label: k[0].toUpperCase() + k.slice(1) }));

export function SocialsEditor({ value, onChange }: Editor<Social[]>) {
  return (
    <Card title="Social links">
      <ListEditor<Social>
        items={value}
        onChange={onChange}
        create={() => ({ label: "", url: "", icon: "github" })}
        title={(s) => s.label || s.url}
        addLabel="Add link"
        render={(s, update) => (
          <div className="grid gap-4 sm:grid-cols-3">
            <SelectField label="Icon" value={s.icon} options={ICON_OPTIONS} onChange={(icon) => update({ icon })} />
            <TextField label="Label" value={s.label} onChange={(label) => update({ label })} placeholder="GitHub" />
            <TextField label="URL" value={s.url} onChange={(url) => update({ url })} placeholder="https://…" />
          </div>
        )}
      />
    </Card>
  );
}

export function SkillsEditor({ value, onChange }: Editor<SkillGroup[]>) {
  return (
    <Card title="Skill groups">
      <ListEditor<SkillGroup>
        items={value}
        onChange={onChange}
        create={() => ({ group: "", items: [] })}
        title={(g) => (g.group ? `${g.group} (${g.items.length})` : "")}
        addLabel="Add group"
        render={(g, update) => (
          <>
            <TextField label="Group name" value={g.group} onChange={(group) => update({ group })} placeholder="Frontend" />
            <div>
              <p className="mb-2 text-sm text-muted">Skills (level 0–100 sets the bar)</p>
              <div className="space-y-2">
                {g.items.map((s, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input
                      aria-label="Skill name"
                      value={s.name}
                      placeholder="React"
                      onChange={(e) =>
                        update({ items: g.items.map((it, j) => (j === i ? { ...it, name: e.target.value } : it)) })
                      }
                      className="min-w-0 flex-1 rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm outline-none focus:border-accent"
                    />
                    <input
                      aria-label="Level"
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={s.level}
                      onChange={(e) =>
                        update({
                          items: g.items.map((it, j) => (j === i ? { ...it, level: Number(e.target.value) } : it)),
                        })
                      }
                      className="w-28 accent-[var(--accent)]"
                    />
                    <span className="w-9 text-right text-xs text-muted">{s.level}</span>
                    <button
                      type="button"
                      aria-label="Remove skill"
                      onClick={() => update({ items: g.items.filter((_, j) => j !== i) })}
                      className="px-2 text-muted hover:text-red-400"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => update({ items: [...g.items, { name: "", level: 80 }] })}
                className="mt-3 text-sm text-accent hover:underline"
              >
                + Add skill
              </button>
            </div>
          </>
        )}
      />
    </Card>
  );
}

export function ExperienceEditor({ value, onChange }: Editor<Experience[]>) {
  return (
    <Card title="Work experience">
      <ListEditor<Experience>
        items={value}
        onChange={onChange}
        create={() => ({
          id: newId("exp"),
          company: "",
          role: "",
          type: "Full-time",
          location: "",
          start: "",
          end: "",
          current: false,
          description: "",
          highlights: [],
          logo: "",
        })}
        title={(e) => [e.role, e.company].filter(Boolean).join(" · ")}
        addLabel="Add experience"
        render={(e, update) => (
          <>
            <Grid>
              <TextField label="Role / title" value={e.role} onChange={(role) => update({ role })} />
              <TextField label="Company" value={e.company} onChange={(company) => update({ company })} />
              <TextField label="Type" value={e.type} onChange={(type) => update({ type })} placeholder="Full-time, Freelance…" />
              <TextField label="Location" value={e.location} onChange={(location) => update({ location })} placeholder="Remote" />
              <TextField label="Start" value={e.start} onChange={(start) => update({ start })} placeholder="Jan 2024" />
              {!e.current && <TextField label="End" value={e.end} onChange={(end) => update({ end })} placeholder="Dec 2025" />}
            </Grid>
            <Toggle label="I currently work here" checked={e.current} onChange={(current) => update({ current })} />
            <TextArea label="Description" value={e.description} onChange={(description) => update({ description })} />
            <LinesField label="Highlights" value={e.highlights} onChange={(highlights) => update({ highlights })} />
            <ImageField label="Company logo" value={e.logo} onChange={(logo) => update({ logo })} />
          </>
        )}
      />
    </Card>
  );
}

export function EducationEditor({ value, onChange }: Editor<Education[]>) {
  return (
    <Card title="Education">
      <ListEditor<Education>
        items={value}
        onChange={onChange}
        create={() => ({
          id: newId("edu"),
          institution: "",
          degree: "",
          field: "",
          start: "",
          end: "",
          grade: "",
          description: "",
          logo: "",
        })}
        title={(e) => [e.degree, e.institution].filter(Boolean).join(" · ")}
        addLabel="Add education"
        render={(e, update) => (
          <>
            <Grid>
              <TextField label="Degree" value={e.degree} onChange={(degree) => update({ degree })} placeholder="B.Tech" />
              <TextField label="Field of study" value={e.field} onChange={(field) => update({ field })} />
              <TextField label="Institution" value={e.institution} onChange={(institution) => update({ institution })} />
              <TextField label="Grade / CGPA" value={e.grade} onChange={(grade) => update({ grade })} />
              <TextField label="Start" value={e.start} onChange={(start) => update({ start })} placeholder="2020" />
              <TextField label="End" value={e.end} onChange={(end) => update({ end })} placeholder="2024 or Present" />
            </Grid>
            <TextArea label="Description" value={e.description} onChange={(description) => update({ description })} />
            <ImageField label="Logo" value={e.logo} onChange={(logo) => update({ logo })} />
          </>
        )}
      />
    </Card>
  );
}

export function ProjectsEditor({ value, onChange }: Editor<Project[]>) {
  return (
    <Card title="Projects / works">
      <ListEditor<Project>
        items={value}
        onChange={onChange}
        create={() => ({
          id: newId("prj"),
          title: "",
          summary: "",
          description: "",
          image: "",
          images: [],
          tags: [],
          liveUrl: "",
          repoUrl: "",
          featured: false,
          year: String(new Date().getFullYear()),
        })}
        title={(p) => (p.featured ? `★ ${p.title}` : p.title)}
        addLabel="Add project"
        render={(p, update) => (
          <>
            <Grid>
              <TextField label="Title" value={p.title} onChange={(title) => update({ title })} />
              <TextField label="Year" value={p.year} onChange={(year) => update({ year })} />
            </Grid>
            <TextField label="Short summary" value={p.summary} onChange={(summary) => update({ summary })} />
            <TextArea label="Description" value={p.description} onChange={(description) => update({ description })} />
            <TagInput label="Tech / tags" value={p.tags} onChange={(tags) => update({ tags })} />
            <Grid>
              <TextField label="Live URL" value={p.liveUrl} onChange={(liveUrl) => update({ liveUrl })} placeholder="https://…" />
              <TextField label="Code URL" value={p.repoUrl} onChange={(repoUrl) => update({ repoUrl })} placeholder="https://github.com/…" />
            </Grid>
            <ImageField label="Cover image" value={p.image} onChange={(image) => update({ image })} hint="Shown on the card." />
            <GalleryField
              label="More screenshots"
              value={p.images ?? []}
              onChange={(images) => update({ images })}
              hint="Shown in the project popup after the cover. Select many files at once; use the arrows to reorder."
            />
            <Toggle label="Featured (shown first)" checked={p.featured} onChange={(featured) => update({ featured })} />
          </>
        )}
      />
    </Card>
  );
}

export function ContactEditor({ value: c, onChange }: Editor<Contact>) {
  const set = (patch: Partial<Contact>) => onChange({ ...c, ...patch });
  return (
    <Card title="Contact section">
      <TextField label="Heading" value={c.heading} onChange={(heading) => set({ heading })} />
      <TextArea label="Text" rows={3} value={c.text} onChange={(text) => set({ text })} />
      <Grid>
        <TextField label="Email" type="email" value={c.email} onChange={(email) => set({ email })} />
        <TextField label="Phone" value={c.phone} onChange={(phone) => set({ phone })} placeholder="+91 …" />
        <TextField
          label="WhatsApp"
          hint="With country code"
          value={c.whatsapp}
          onChange={(whatsapp) => set({ whatsapp })}
          placeholder="+91 …"
        />
        <TextField label="Location" value={c.location} onChange={(location) => set({ location })} />
      </Grid>
      <Toggle label="Show the contact form" checked={c.formEnabled} onChange={(formEnabled) => set({ formEnabled })} />
      <p className="text-xs text-muted">Leave a field empty to hide it. Form messages arrive in the Messages tab.</p>
    </Card>
  );
}

const SECTION_LABELS: Record<keyof Sections, string> = {
  about: "About",
  skills: "Skills",
  experience: "Experience",
  education: "Education",
  projects: "Projects",
  contact: "Contact",
};

export function SettingsEditor({
  seo,
  theme,
  sections,
  onSeo,
  onTheme,
  onSections,
}: {
  seo: Seo;
  theme: Theme;
  sections: Sections;
  onSeo: (v: Seo) => void;
  onTheme: (v: Theme) => void;
  onSections: (v: Sections) => void;
}) {
  return (
    <div className="space-y-6">
      <Card title="Sections shown on the site">
        <div className="grid gap-3 sm:grid-cols-3">
          {(Object.keys(SECTION_LABELS) as (keyof Sections)[]).map((k) => (
            <Toggle
              key={k}
              label={SECTION_LABELS[k]}
              checked={sections[k]}
              onChange={(v) => onSections({ ...sections, [k]: v })}
            />
          ))}
        </div>
      </Card>

      <Card title="Theme">
        <ColorField label="Accent color" value={theme.accent} onChange={(accent) => onTheme({ ...theme, accent })} />
        <div>
          <p className="mb-2 text-sm text-muted">Hero background (Aurora) colors</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <ColorField
                key={i}
                label={`Color ${i + 1}`}
                value={theme.auroraColors[i] ?? "#8b5cf6"}
                onChange={(v) => {
                  const next = [...theme.auroraColors];
                  next[i] = v;
                  onTheme({ ...theme, auroraColors: next });
                }}
              />
            ))}
          </div>
        </div>
      </Card>

      <Card title="SEO (search and link previews)">
        <TextField
          label="Page title"
          hint={`${seo.title.length}/60`}
          value={seo.title}
          onChange={(title) => onSeo({ ...seo, title })}
        />
        <TextArea
          label="Description"
          hint={`${seo.description.length}/160`}
          rows={3}
          value={seo.description}
          onChange={(description) => onSeo({ ...seo, description })}
        />
        <TextArea
          label="Keywords"
          hint="comma separated"
          rows={2}
          value={seo.keywords ?? ""}
          onChange={(keywords) => onSeo({ ...seo, keywords })}
        />
        <ImageField
          label="Share image"
          hint="1200×630 · empty = auto-generated card"
          value={seo.ogImage}
          onChange={(ogImage) => onSeo({ ...seo, ogImage })}
        />
        <TextField
          label="X / Twitter handle"
          placeholder="@yourname"
          value={seo.twitter ?? ""}
          onChange={(twitter) => onSeo({ ...seo, twitter })}
        />
        <TextField
          label="Google Search Console code"
          hint="content value of the HTML tag"
          value={seo.googleVerification ?? ""}
          onChange={(googleVerification) => onSeo({ ...seo, googleVerification })}
        />
        <TextField
          label="Bing Webmaster code"
          hint="content value of msvalidate.01"
          value={seo.bingVerification ?? ""}
          onChange={(bingVerification) => onSeo({ ...seo, bingVerification })}
        />
        <p className="text-xs text-muted">
          Search engines read these from the built page, so SEO changes go live after the next publish (deploy/publish-site.sh).
          Everything else updates as soon as you save.
        </p>
      </Card>
    </div>
  );
}
