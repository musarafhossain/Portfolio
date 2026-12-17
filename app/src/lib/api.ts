import type { Message, SiteContent } from "./content-types";
import { API_URL, withDefaults } from "./utils";

export class ApiError extends Error {
  status: number;
  fields?: Record<string, string>;
  constructor(message: string, status: number, fields?: Record<string, string>) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

const TOKEN_KEY = "portfolio-admin-token";

export const tokenStore = {
  get: () => (typeof window === "undefined" ? null : window.localStorage.getItem(TOKEN_KEY)),
  set: (token: string) => window.localStorage.setItem(TOKEN_KEY, token),
  clear: () => window.localStorage.removeItem(TOKEN_KEY),
};

type RequestOptions = { method?: string; body?: unknown; auth?: boolean; signal?: AbortSignal };

async function request<T>(path: string, { method = "GET", body, auth = false, signal }: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = {};
  let payload: BodyInit | undefined;
  if (body instanceof FormData) payload = body;
  else if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    payload = JSON.stringify(body);
  }
  if (auth) {
    const token = tokenStore.get();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  let res: Response;
  try {
    res = await fetch(API_URL + path, { method, headers, body: payload, signal, cache: "no-store" });
  } catch (err) {
    if ((err as Error).name === "AbortError") throw err;
    throw new ApiError("Could not reach the server. Check your connection and try again.", 0);
  }

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(json.message || `Request failed (${res.status}).`, res.status, json.errors);
  }
  return json as T;
}

/** Public content. Falls back to the seed if the API cannot be reached. */
export async function fetchContent(signal?: AbortSignal): Promise<SiteContent> {
  const res = await request<{ data: SiteContent }>("/content", { signal });
  return withDefaults(res.data);
}

export async function login(email: string, password: string) {
  const res = await request<{ token: string }>("/auth/login", { method: "POST", body: { email, password } });
  tokenStore.set(res.token);
  return res.token;
}

export const me = () => request<{ email: string }>("/auth/me", { auth: true });

export async function saveContent(content: SiteContent): Promise<SiteContent> {
  const res = await request<{ data: SiteContent }>("/content", { method: "PUT", body: content, auth: true });
  return withDefaults(res.data);
}

export async function uploadFile(file: File): Promise<string> {
  const form = new FormData();
  form.append("file", file);
  const res = await request<{ url: string }>("/uploads", { method: "POST", body: form, auth: true });
  return res.url;
}

export async function sendContact(data: { name: string; email: string; subject: string; message: string; website: string }) {
  return request<{ message: string }>("/contact", { method: "POST", body: data });
}

export async function listMessages(): Promise<Message[]> {
  const res = await request<{ data: Message[] }>("/messages", { auth: true });
  return res.data;
}

export const markMessage = (id: string, read: boolean) =>
  request(`/messages/${encodeURIComponent(id)}`, { method: "PATCH", body: { read }, auth: true });

export const deleteMessage = (id: string) =>
  request(`/messages/${encodeURIComponent(id)}`, { method: "DELETE", auth: true });
