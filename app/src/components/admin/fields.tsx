"use client";

import {
  Add01Icon,
  ArrowDown01Icon,
  ArrowUp01Icon,
  Delete02Icon,
  Upload01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useId, useRef, useState, type ReactNode } from "react";
import { uploadFile } from "@/lib/api";
import { assetUrl, cn } from "@/lib/utils";

export const inputClass =
  "w-full rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm text-foreground placeholder:text-muted/60 outline-none transition-colors focus:border-accent";

export const buttonClass =
  "inline-flex items-center gap-2 rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm text-foreground transition-colors hover:border-accent disabled:opacity-50";

export function Card({ title, children, actions }: { title?: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-5">
      {(title || actions) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h3 className="font-semibold">{title}</h3>}
          {actions}
        </div>
      )}
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export function Grid({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2">{children}</div>;
}

function Label({ label, hint, htmlFor }: { label: string; hint?: string; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm text-muted">
      {label}
      {hint && <span className="ml-2 text-xs text-muted/70">{hint}</span>}
    </label>
  );
}

type TextProps = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  hint?: string;
  type?: string;
};

export function TextField({ label, value, onChange, placeholder, hint, type = "text" }: TextProps) {
  const id = useId();
  return (
    <div>
      <Label label={label} hint={hint} htmlFor={id} />
      <input
        id={id}
        type={type}
        value={value ?? ""}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      />
    </div>
  );
}

export function NumberField({
  label,
  value,
  onChange,
  min,
  max,
  hint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  hint?: string;
}) {
  const id = useId();
  return (
    <div>
      <Label label={label} hint={hint} htmlFor={id} />
      <input
        id={id}
        type="number"
        value={Number.isFinite(value) ? value : 0}
        min={min}
        max={max}
        onChange={(e) => onChange(Number(e.target.value))}
        className={inputClass}
      />
    </div>
  );
}

export function TextArea({ label, value, onChange, placeholder, hint, rows = 4 }: TextProps & { rows?: number }) {
  const id = useId();
  return (
    <div>
      <Label label={label} hint={hint} htmlFor={id} />
      <textarea
        id={id}
        rows={rows}
        value={value ?? ""}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={cn(inputClass, "resize-y")}
      />
    </div>
  );
}

export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full transition-colors",
          checked ? "bg-accent" : "bg-border",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 size-5 rounded-full bg-white transition-transform",
            checked && "translate-x-5",
          )}
        />
      </button>
      {label}
    </label>
  );
}

export function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  const id = useId();
  return (
    <div>
      <Label label={label} htmlFor={id} />
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={inputClass}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const id = useId();
  const valid = /^#[0-9a-f]{6}$/i.test(value);
  return (
    <div>
      <Label label={label} htmlFor={id} />
      <div className="flex gap-2">
        <input
          type="color"
          aria-label={`${label} picker`}
          value={valid ? value : "#8b5cf6"}
          onChange={(e) => onChange(e.target.value)}
          className="h-9 w-12 cursor-pointer rounded-lg border border-border bg-surface-2"
        />
        <input id={id} value={value} onChange={(e) => onChange(e.target.value)} className={inputClass} />
      </div>
    </div>
  );
}

/** Comma or Enter separated list of short strings (tags, roles, highlights). */
export function TagInput({
  label,
  value,
  onChange,
  placeholder = "Type and press Enter",
  hint,
}: {
  label: string;
  value: string[];
  onChange: (v: string[]) => void;
  placeholder?: string;
  hint?: string;
}) {
  const id = useId();
  const [draft, setDraft] = useState("");
  const add = () => {
    const parts = draft
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length) onChange([...value, ...parts]);
    setDraft("");
  };
  return (
    <div>
      <Label label={label} hint={hint} htmlFor={id} />
      <div className="flex flex-wrap gap-2 rounded-lg border border-border bg-surface-2 p-2">
        {value.map((t, i) => (
          <span key={`${t}-${i}`} className="inline-flex items-center gap-1 rounded-md bg-accent/15 px-2 py-1 text-xs text-foreground">
            {t}
            <button
              type="button"
              aria-label={`Remove ${t}`}
              onClick={() => onChange(value.filter((_, j) => j !== i))}
              className="text-muted hover:text-red-400"
            >
              ×
            </button>
          </span>
        ))}
        <input
          id={id}
          value={draft}
          placeholder={placeholder}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              add();
            } else if (e.key === "Backspace" && !draft && value.length) {
              onChange(value.slice(0, -1));
            }
          }}
          onBlur={add}
          className="min-w-32 flex-1 bg-transparent px-1 text-sm outline-none"
        />
      </div>
    </div>
  );
}

/** One line per item, for longer lists such as highlights. */
export function LinesField({
  label,
  value,
  onChange,
  hint = "One per line",
}: {
  label: string;
  value: string[];
  onChange: (v: string[]) => void;
  hint?: string;
}) {
  return (
    <TextArea
      label={label}
      hint={hint}
      value={value.join("\n")}
      onChange={(v) => onChange(v.split("\n"))}
      rows={Math.max(3, value.length + 1)}
    />
  );
}

/** Uploads a file to the API and stores the returned path; a URL can be pasted instead. */
export function ImageField({
  label,
  value,
  onChange,
  accept = "image/*",
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  accept?: string;
  hint?: string;
}) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const isImage = accept.startsWith("image");
  const src = assetUrl(value);

  async function onFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      onChange(await uploadFile(file));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <Label label={label} hint={hint} htmlFor={id} />
      <div className="flex items-start gap-3">
        {isImage && (
          <div className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-lg border border-border bg-surface-2 text-xs text-muted">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, any origin */}
            {src ? <img src={src} alt="" className="size-full object-cover" /> : "None"}
          </div>
        )}
        <div className="min-w-0 flex-1 space-y-2">
          <input
            id={id}
            value={value ?? ""}
            placeholder="Upload a file or paste a URL"
            onChange={(e) => onChange(e.target.value)}
            className={inputClass}
          />
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={busy} onClick={() => inputRef.current?.click()} className={buttonClass}>
              <HugeiconsIcon icon={Upload01Icon} size={16} />
              {busy ? "Uploading…" : "Upload"}
            </button>
            {value && (
              <button type="button" onClick={() => onChange("")} className={buttonClass}>
                <HugeiconsIcon icon={Delete02Icon} size={16} />
                Remove
              </button>
            )}
            {value && !isImage && src && (
              <a href={src} target="_blank" rel="noopener noreferrer" className={buttonClass}>
                Open
              </a>
            )}
          </div>
          {error && <p className="text-xs text-red-400">{error}</p>}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => onFile(e.target.files?.[0])}
        />
      </div>
    </div>
  );
}

/** Several images: upload many at once, reorder, remove, or paste a URL. */
export function GalleryField({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: string[];
  onChange: (v: string[]) => void;
  hint?: string;
}) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [url, setUrl] = useState("");
  const list = value ?? [];

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    setError("");
    const added: string[] = [];
    try {
      for (const [i, file] of [...files].entries()) {
        setBusy(`Uploading ${i + 1}/${files.length}…`);
        added.push(await uploadFile(file));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      if (added.length) onChange([...list, ...added]);
      setBusy("");
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= list.length) return;
    const next = [...list];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  return (
    <div>
      <Label label={label} hint={hint} htmlFor={id} />
      {list.length > 0 && (
        <ul className="mb-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {list.map((src, i) => (
            <li key={`${src}-${i}`} className="overflow-hidden rounded-lg border border-border bg-surface-2">
              {/* eslint-disable-next-line @next/next/no-img-element -- static export, any origin */}
              <img src={assetUrl(src)} alt="" className="aspect-video w-full object-cover" />
              <div className="flex items-center justify-between px-1 py-1">
                <span className="px-1 font-mono text-xs text-muted">{i + 1}</span>
                <div className="flex">
                  <IconButton label="Move earlier" icon={ArrowUp01Icon} onClick={() => move(i, -1)} disabled={i === 0} />
                  <IconButton label="Move later" icon={ArrowDown01Icon} onClick={() => move(i, 1)} disabled={i === list.length - 1} />
                  <IconButton label="Remove" icon={Delete02Icon} danger onClick={() => onChange(list.filter((_, j) => j !== i))} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap gap-2">
        <button type="button" disabled={!!busy} onClick={() => inputRef.current?.click()} className={buttonClass}>
          <HugeiconsIcon icon={Upload01Icon} size={16} />
          {busy || "Upload screenshots"}
        </button>
        <input
          id={id}
          value={url}
          placeholder="…or paste an image URL and press Enter"
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== "Enter" || !url.trim()) return;
            e.preventDefault();
            onChange([...list, url.trim()]);
            setUrl("");
          }}
          className={cn(inputClass, "min-w-0 flex-1")}
        />
      </div>
      {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => onFiles(e.target.files)}
      />
    </div>
  );
}

/** Ordered list of items with add, remove and move controls. */
export function ListEditor<T>({
  items,
  onChange,
  create,
  title,
  addLabel = "Add",
  render,
}: {
  items: T[];
  onChange: (items: T[]) => void;
  create: () => T;
  title: (item: T, index: number) => string;
  addLabel?: string;
  render: (item: T, update: (patch: Partial<T>) => void, index: number) => ReactNode;
}) {
  const [open, setOpen] = useState<number | null>(items.length ? 0 : null);

  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
    if (open === i) setOpen(j);
  };

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className="rounded-xl border border-border bg-surface">
            <div className="flex items-center gap-2 p-3">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="min-w-0 flex-1 truncate text-left font-medium hover:text-accent"
              >
                <span className="mr-2 text-muted">{isOpen ? "▾" : "▸"}</span>
                {title(item, i) || <span className="text-muted">Untitled</span>}
              </button>
              <IconButton label="Move up" icon={ArrowUp01Icon} onClick={() => move(i, -1)} disabled={i === 0} />
              <IconButton
                label="Move down"
                icon={ArrowDown01Icon}
                onClick={() => move(i, 1)}
                disabled={i === items.length - 1}
              />
              <IconButton
                label="Delete"
                icon={Delete02Icon}
                danger
                onClick={() => {
                  if (!confirm(`Delete "${title(item, i) || "this item"}"?`)) return;
                  onChange(items.filter((_, j) => j !== i));
                  setOpen(null);
                }}
              />
            </div>
            {isOpen && (
              <div className="space-y-4 border-t border-border p-4">
                {render(item, (patch) => onChange(items.map((it, j) => (j === i ? { ...it, ...patch } : it))), i)}
              </div>
            )}
          </div>
        );
      })}
      <button
        type="button"
        onClick={() => {
          onChange([...items, create()]);
          setOpen(items.length);
        }}
        className={buttonClass}
      >
        <HugeiconsIcon icon={Add01Icon} size={16} />
        {addLabel}
      </button>
    </div>
  );
}

export function IconButton({
  label,
  icon,
  onClick,
  disabled,
  danger,
}: {
  label: string;
  icon: typeof Add01Icon;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "grid size-8 place-items-center rounded-md text-muted transition-colors hover:bg-surface-2 disabled:opacity-30",
        danger ? "hover:text-red-400" : "hover:text-foreground",
      )}
    >
      <HugeiconsIcon icon={icon} size={16} />
    </button>
  );
}
