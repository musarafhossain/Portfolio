"use client";

import { useCallback, useEffect, useState } from "react";
import type { Message } from "@/lib/content-types";
import { ApiError, deleteMessage, listMessages, markMessage } from "@/lib/api";
import { cn } from "@/lib/utils";
import { buttonClass, Card } from "./fields";

export default function MessagesPanel({
  onUnauthorized,
  onCount,
}: {
  onUnauthorized: () => void;
  onCount: (unread: number) => void;
}) {
  const [messages, setMessages] = useState<Message[] | null>(null);
  const [error, setError] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  const handle = useCallback(
    (err: unknown) => {
      if (err instanceof ApiError && err.status === 401) onUnauthorized();
      else setError(err instanceof Error ? err.message : "Something went wrong");
    },
    [onUnauthorized],
  );

  const load = useCallback(async () => {
    setError("");
    try {
      setMessages(await listMessages());
    } catch (err) {
      handle(err);
    }
  }, [handle]);

  useEffect(() => {
    let alive = true;
    listMessages()
      .then((list) => alive && setMessages(list))
      .catch((err) => alive && handle(err));
    return () => {
      alive = false;
    };
  }, [handle]);

  useEffect(() => {
    if (messages) onCount(messages.filter((m) => !m.read).length);
  }, [messages, onCount]);

  async function toggleRead(m: Message, read = !m.read) {
    try {
      await markMessage(m.id, read);
      setMessages((list) => list?.map((x) => (x.id === m.id ? { ...x, read } : x)) ?? null);
    } catch (err) {
      handle(err);
    }
  }

  async function remove(m: Message) {
    if (!confirm(`Delete the message from ${m.name}?`)) return;
    try {
      await deleteMessage(m.id);
      setMessages((list) => list?.filter((x) => x.id !== m.id) ?? null);
    } catch (err) {
      handle(err);
    }
  }

  function expand(m: Message) {
    const next = open === m.id ? null : m.id;
    setOpen(next);
    if (next && !m.read) void toggleRead(m, true);
  }

  return (
    <Card
      title="Messages from the contact form"
      actions={
        <button type="button" onClick={load} className={buttonClass}>
          Refresh
        </button>
      }
    >
      {error && <p className="text-sm text-red-400">{error}</p>}
      {!messages && !error && <p className="text-sm text-muted">Loading…</p>}
      {messages?.length === 0 && <p className="text-sm text-muted">No messages yet.</p>}
      <ul className="space-y-2">
        {messages?.map((m) => (
          <li key={m.id} className="rounded-xl border border-border bg-surface-2">
            <button
              type="button"
              onClick={() => expand(m)}
              className="flex w-full items-center gap-3 px-4 py-3 text-left"
              aria-expanded={open === m.id}
            >
              <span className={cn("size-2 shrink-0 rounded-full", m.read ? "bg-transparent" : "bg-accent")} />
              <span className="min-w-0 flex-1">
                <span className={cn("block truncate text-sm", !m.read && "font-semibold")}>
                  {m.name} <span className="font-normal text-muted">· {m.subject || "(no subject)"}</span>
                </span>
                <span className="block truncate text-xs text-muted">{m.message}</span>
              </span>
              <time className="shrink-0 text-xs text-muted" dateTime={m.createdAt}>
                {new Date(m.createdAt).toLocaleDateString(undefined, { day: "numeric", month: "short" })}
              </time>
            </button>
            {open === m.id && (
              <div className="space-y-3 border-t border-border px-4 py-4 text-sm">
                <p className="text-muted">
                  From{" "}
                  <a className="text-accent hover:underline" href={`mailto:${m.email}`}>
                    {m.email}
                  </a>{" "}
                  · {new Date(m.createdAt).toLocaleString()}
                </p>
                <p className="whitespace-pre-wrap leading-relaxed">{m.message}</p>
                <div className="flex flex-wrap gap-2">
                  <a
                    className={buttonClass}
                    href={`mailto:${m.email}?subject=${encodeURIComponent("Re: " + (m.subject || "your message"))}`}
                  >
                    Reply by email
                  </a>
                  <button type="button" className={buttonClass} onClick={() => toggleRead(m)}>
                    Mark as {m.read ? "unread" : "read"}
                  </button>
                  <button
                    type="button"
                    className={cn(buttonClass, "text-red-400 hover:border-red-400")}
                    onClick={() => remove(m)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
}
