"use client";

import { Call02Icon, Location01Icon, Mail01Icon, WhatsappIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useState, type FormEvent } from "react";
import { ApiError, sendContact } from "@/lib/api";
import type { SiteContent } from "@/lib/content-types";
import { cn } from "@/lib/utils";
import { Reveal, Section } from "./Section";

type Status = { kind: "idle" | "sending" | "ok" | "error"; message?: string };

const inputClass =
  "w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-foreground placeholder:text-muted/60 outline-none transition-colors focus:border-accent";

export function Contact({ content }: { content: SiteContent }) {
  const c = content.contact;
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const phoneDigits = c.phone.replace(/[^\d+]/g, "");
  const waDigits = c.whatsapp.replace(/\D/g, "");
  const items = [
    c.email && { icon: Mail01Icon, label: "Email", value: c.email, href: `mailto:${c.email}` },
    c.phone && { icon: Call02Icon, label: "Phone", value: c.phone, href: `tel:${phoneDigits}` },
    waDigits && { icon: WhatsappIcon, label: "WhatsApp", value: c.whatsapp, href: `https://wa.me/${waDigits}` },
    c.location && { icon: Location01Icon, label: "Location", value: c.location, href: undefined },
  ].filter(Boolean) as { icon: typeof Mail01Icon; label: string; value: string; href?: string }[];

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus({ kind: "sending" });
    setFieldErrors({});
    try {
      await sendContact({
        name: data.name ?? "",
        email: data.email ?? "",
        subject: data.subject ?? "",
        message: data.message ?? "",
        website: data.website ?? "",
      });
      form.reset();
      setStatus({ kind: "ok", message: "Thanks! Your message was sent. I will reply soon." });
    } catch (err) {
      if (err instanceof ApiError && err.fields) setFieldErrors(err.fields);
      setStatus({
        kind: "error",
        message: err instanceof Error ? err.message : "Could not send the message. Please try again.",
      });
    }
  }

  return (
    <Section id="contact" eyebrow="Contact" title={c.heading || "Let's work together"}>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          {c.text && <p className="text-lg leading-relaxed text-muted">{c.text}</p>}
          <ul className="mt-8 space-y-4">
            {items.map((it) => {
              const inner = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent">
                    <HugeiconsIcon icon={it.icon} size={20} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-muted">{it.label}</span>
                    <span className="block truncate text-foreground">{it.value}</span>
                  </span>
                </>
              );
              const cls = "flex items-center gap-4 rounded-2xl border border-border bg-surface p-4";
              return (
                <li key={it.label}>
                  {it.href ? (
                    <a
                      href={it.href}
                      target={it.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className={cn(cls, "transition-colors hover:border-accent")}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>

        {c.formEnabled && (
          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-2xl border border-border bg-surface p-6 sm:p-8">
              {/* Honeypot: hidden from people, bots fill it in. */}
              <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" error={fieldErrors.name}>
                  <input name="name" required maxLength={100} autoComplete="name" className={inputClass} />
                </Field>
                <Field label="Email" error={fieldErrors.email}>
                  <input name="email" type="email" required maxLength={200} autoComplete="email" className={inputClass} />
                </Field>
              </div>
              <Field label="Subject" error={fieldErrors.subject}>
                <input name="subject" maxLength={150} className={inputClass} />
              </Field>
              <Field label="Message" error={fieldErrors.message}>
                <textarea name="message" required rows={5} maxLength={5000} className={cn(inputClass, "resize-y")} />
              </Field>
              <button
                type="submit"
                disabled={status.kind === "sending"}
                className="w-full rounded-xl bg-accent px-6 py-3 font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {status.kind === "sending" ? "Sending…" : "Send message"}
              </button>
              {status.message && (
                <p
                  role="status"
                  className={cn("text-sm", status.kind === "ok" ? "text-emerald-400" : "text-red-400")}
                >
                  {status.message}
                </p>
              )}
            </form>
          </Reveal>
        )}
      </div>
    </Section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm text-muted">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-400">{error}</span>}
    </label>
  );
}
