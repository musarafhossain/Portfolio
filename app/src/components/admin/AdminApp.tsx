"use client";

import { FloppyDiskIcon, Logout01Icon, ViewIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import type { SiteContent } from "@/lib/content-types";
import { ApiError, fetchContent, login, me, saveContent, tokenStore } from "@/lib/api";
import { cn } from "@/lib/utils";
import {
  ContactEditor,
  EducationEditor,
  ExperienceEditor,
  ProfileEditor,
  ProjectsEditor,
  SettingsEditor,
  SkillsEditor,
  SocialsEditor,
} from "./editors";
import { buttonClass, inputClass } from "./fields";
import MessagesPanel from "./MessagesPanel";

const TABS = [
  ["profile", "Profile"],
  ["socials", "Socials"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["education", "Education"],
  ["projects", "Projects"],
  ["contact", "Contact"],
  ["messages", "Messages"],
  ["settings", "Settings"],
] as const;
type Tab = (typeof TABS)[number][0];

type Auth = "checking" | "out" | "in";

export default function AdminApp() {
  const [auth, setAuth] = useState<Auth>("checking");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const check = tokenStore.get() ? me() : Promise.reject(new Error("no token"));
    check
      .then((r) => {
        setEmail(r.email);
        setAuth("in");
      })
      .catch(() => {
        tokenStore.clear();
        setAuth("out");
      });
  }, []);

  const signOut = useCallback(() => {
    tokenStore.clear();
    setAuth("out");
  }, []);

  if (auth === "checking") return <Centered>Loading…</Centered>;
  if (auth === "out")
    return (
      <LoginForm
        onDone={(mail) => {
          setEmail(mail);
          setAuth("in");
        }}
      />
    );
  return <Dashboard email={email} onSignOut={signOut} />;
}

function Centered({ children }: { children: React.ReactNode }) {
  return <div className="grid min-h-screen place-items-center px-4 text-sm text-muted">{children}</div>;
}

function LoginForm({ onDone }: { onDone: (email: string) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await login(email, password);
      onDone(email);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center px-4">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-2xl border border-border bg-surface p-6">
        <div>
          <h1 className="text-xl font-semibold">Portfolio admin</h1>
          <p className="mt-1 text-sm text-muted">Sign in to edit your site.</p>
        </div>
        <label className="block space-y-1.5">
          <span className="text-sm text-muted">Email</span>
          <input
            className={inputClass}
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm text-muted">Password</span>
          <input
            className={inputClass}
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}

function Dashboard({ email, onSignOut }: { email: string; onSignOut: () => void }) {
  const [saved, setSaved] = useState<SiteContent | null>(null);
  const [draft, setDraft] = useState<SiteContent | null>(null);
  const [loadError, setLoadError] = useState("");
  const [tab, setTab] = useState<Tab>("profile");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    const ctrl = new AbortController();
    fetchContent(ctrl.signal)
      .then((c) => {
        setSaved(c);
        setDraft(c);
      })
      .catch((err) => {
        if (!ctrl.signal.aborted) setLoadError(err instanceof Error ? err.message : "Could not load content");
      });
    return () => ctrl.abort();
  }, []);

  const dirty = !!draft && !!saved && JSON.stringify(draft) !== JSON.stringify(saved);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  useEffect(() => {
    if (!status) return;
    const t = setTimeout(() => setStatus(null), 4000);
    return () => clearTimeout(t);
  }, [status]);

  async function save() {
    if (!draft) return;
    setSaving(true);
    try {
      const next = await saveContent(draft);
      setSaved(next);
      setDraft(next);
      setStatus({ kind: "ok", text: "Saved. The site is updated." });
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setStatus({ kind: "error", text: "Session expired. Sign in again (your changes stay on this page until you leave)." });
        onSignOut();
        return;
      }
      setStatus({ kind: "error", text: err instanceof Error ? err.message : "Save failed" });
    } finally {
      setSaving(false);
    }
  }

  function signOut() {
    if (dirty && !confirm("You have unsaved changes. Sign out anyway?")) return;
    onSignOut();
  }

  const set = <K extends keyof SiteContent>(key: K) => (value: SiteContent[K]) =>
    setDraft((d) => (d ? { ...d, [key]: value } : d));

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
          <div className="min-w-0 flex-1">
            <p className="font-semibold">Portfolio admin</p>
            <p className="truncate text-xs text-muted">{email}</p>
          </div>
          {dirty && <span className="hidden text-xs text-amber-400 sm:inline">Unsaved changes</span>}
          <a href="/" target="_blank" rel="noreferrer" className={buttonClass}>
            <HugeiconsIcon icon={ViewIcon} size={16} />
            <span className="hidden sm:inline">View site</span>
          </a>
          <button
            type="button"
            onClick={save}
            disabled={!dirty || saving}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            <HugeiconsIcon icon={FloppyDiskIcon} size={16} />
            {saving ? "Saving…" : "Save"}
          </button>
          <button type="button" onClick={signOut} className={buttonClass} aria-label="Sign out">
            <HugeiconsIcon icon={Logout01Icon} size={16} />
          </button>
        </div>
        <nav className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-4 pb-2" aria-label="Sections">
          {TABS.map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              aria-current={tab === key ? "page" : undefined}
              className={cn(
                "shrink-0 rounded-lg px-3 py-1.5 text-sm transition-colors",
                tab === key ? "bg-surface-2 text-foreground" : "text-muted hover:text-foreground",
              )}
            >
              {label}
              {key === "messages" && unread > 0 && (
                <span className="ml-1.5 rounded-full bg-accent px-1.5 text-xs text-white">{unread}</span>
              )}
            </button>
          ))}
        </nav>
      </header>

      {status && (
        <div
          role="status"
          className={cn(
            "fixed bottom-4 left-1/2 z-30 -translate-x-1/2 rounded-lg border px-4 py-2 text-sm shadow-lg",
            status.kind === "ok"
              ? "border-emerald-500/40 bg-emerald-950 text-emerald-200"
              : "border-red-500/40 bg-red-950 text-red-200",
          )}
        >
          {status.text}
        </div>
      )}

      <main className="mx-auto max-w-5xl px-4 py-6">
        {loadError && (
          <p className="rounded-xl border border-red-500/40 bg-red-950/40 p-4 text-sm text-red-200">
            Could not load content: {loadError}. Is the backend running?
          </p>
        )}
        {!draft && !loadError && <p className="text-sm text-muted">Loading content…</p>}
        {tab === "messages" ? (
          <MessagesPanel onUnauthorized={onSignOut} onCount={setUnread} />
        ) : (
          draft && (
            <>
              {tab === "profile" && <ProfileEditor value={draft.profile} onChange={set("profile")} />}
              {tab === "socials" && <SocialsEditor value={draft.socials} onChange={set("socials")} />}
              {tab === "skills" && <SkillsEditor value={draft.skills} onChange={set("skills")} />}
              {tab === "experience" && <ExperienceEditor value={draft.experience} onChange={set("experience")} />}
              {tab === "education" && <EducationEditor value={draft.education} onChange={set("education")} />}
              {tab === "projects" && <ProjectsEditor value={draft.projects} onChange={set("projects")} />}
              {tab === "contact" && <ContactEditor value={draft.contact} onChange={set("contact")} />}
              {tab === "settings" && (
                <SettingsEditor
                  seo={draft.seo}
                  theme={draft.theme}
                  sections={draft.sections}
                  onSeo={set("seo")}
                  onTheme={set("theme")}
                  onSections={set("sections")}
                />
              )}
            </>
          )
        )}
      </main>
    </div>
  );
}
