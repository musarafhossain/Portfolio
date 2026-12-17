# 07 — API Reference

| | |
|---|---|
| **Product** | Portfolio API (`backend/`) |
| **Version** | 0.2 |
| **Owner** | Musaraf Hossain |
| **Status** | Implemented, smoke-tested locally (untested on production) |
| **Related** | [02-TRD](02-TRD.md) · [09-Deployment](09-Deployment.md) |

---

**Base URL:** `https://musaraf.org.in/api/v1` (production) · `http://localhost:3336/api/v1` (local)

Every response is JSON with the envelope `{ "status": boolean, "message": string, ... }`.

**Admin endpoints** (marked 🔒) need `Authorization: Bearer <token>` from `/auth/login`. Missing, wrong or expired token → `401 { "status": false, "message": "Please log in again." }`. If `ADMIN_EMAIL` / `ADMIN_PASSWORD_HASH` / `JWT_SECRET` are not set → `503 "Admin login is not set up on the server."`

| Method | Path | Auth | Purpose |
|--------|------|------|---------|
| GET | `/health` | – | Liveness |
| POST | `/auth/login` | – | Get a token |
| GET | `/auth/me` | 🔒 | Check the token |
| GET | `/content` | – | Site content |
| PUT | `/content` | 🔒 | Replace site content |
| POST | `/uploads` | 🔒 | Upload an image or PDF |
| POST | `/contact` | – | Contact form |
| GET | `/messages` | 🔒 | Inbox |
| PATCH | `/messages/:id` | 🔒 | Mark read / unread |
| DELETE | `/messages/:id` | 🔒 | Delete a message |

## GET `/health`

Liveness check used by `deploy/deploy.sh`.

```json
200 { "status": true, "message": "OK", "time": "2026-12-17T10:00:00.000Z" }
```

## POST `/auth/login`

**Rate limit:** 10 per 15 minutes per IP → `429 "Too many login attempts. Try again in 15 minutes."`

```json
{ "email": "admin@example.com", "password": "…" }
200 { "status": true, "token": "<JWT, valid 7 days>" }
401 { "status": false, "message": "Wrong email or password." }
```

## GET `/auth/me` 🔒

```json
200 { "status": true, "email": "admin@example.com" }
```

## GET `/content`

Public. Returns the whole `SiteContent` document (shape: [05-Content-Model](05-Content-Model.md)). On first run it is created from `app/src/content/seed.json`; missing keys are filled from the seed.

```json
200 { "status": true, "data": { "profile": { … }, "socials": [ … ], "skills": [ … ], …, "updatedAt": "…" } }
```

## PUT `/content` 🔒

Body: the full `SiteContent` (max 1 MB). The server checks the shape and sets `updatedAt`.

```json
200 { "status": true, "message": "Saved.", "data": { … } }
422 { "status": false, "message": "<what is wrong, e.g. projects must be a list>" }
```

## POST `/uploads` 🔒

`multipart/form-data` with one field `file`. JPG, PNG, WebP, GIF, AVIF or PDF, max 5 MB (SVG refused). Saved under a random name in `backend/uploads/`, served by nginx at `/uploads/<name>`.

```bash
curl -H "Authorization: Bearer $TOKEN" -F "file=@photo.jpg" http://localhost:3336/api/v1/uploads
200 { "status": true, "url": "/uploads/3f9c…a1.jpg", "name": "3f9c…a1.jpg" }
400 { "status": false, "message": "Choose a file to upload." }   # or wrong type
413 { "status": false, "message": "File is larger than 5 MB." }
```

Old files are not deleted when a field changes; clean `backend/uploads/` by hand if needed.

## GET `/messages` 🔒

Newest first.

```json
200 { "status": true, "data": [ { "id": "…", "name": "Rahim", "email": "rahim@example.com", "subject": "", "message": "…", "read": false, "createdAt": "…" } ] }
```

## PATCH `/messages/:id` 🔒

Body `{ "read": true }` → `200 { "status": true, "data": { …message } }`. Unknown id → `404 "Message not found."`

## DELETE `/messages/:id` 🔒

`200 { "status": true, "message": "Deleted." }` · unknown id → `404 "Message not found."`

## POST `/contact`

Saves the visitor's message to the admin inbox (`backend/data/messages.json`). If SMTP is configured it is also emailed to `CONTACT_TO` (reply-to = visitor); a mail failure does not lose the message.

**Rate limit:** 5 requests per hour per IP (headers `RateLimit` / `RateLimit-Policy`, draft-8).

### Request body

| Field | Type | Rules |
|-------|------|-------|
| `name` | string | required, 2–100 chars |
| `email` | string | required, valid email, ≤ 200 chars |
| `subject` | string | optional, ≤ 150 chars |
| `message` | string | required, 10–5000 chars |
| `website` | string | **honeypot** — hidden in the form, must stay empty |

```json
{ "name": "Rahim", "email": "rahim@example.com", "subject": "App project", "message": "Hi, I need an app for my shop…", "website": "" }
```

### Responses

| Code | Body | When |
|------|------|------|
| 200 | `{ "status": true, "message": "Thanks! Your message has been sent." }` | Saved (also returned when the honeypot is filled, so bots learn nothing) |
| 422 | `{ "status": false, "message": "Please fix the highlighted fields.", "errors": { "email": "…" } }` | Invalid fields |
| 429 | `{ "status": false, "message": "Too many messages. Please try again in an hour." }` | Rate limit hit |
| 500 | `{ "status": false, "message": "Something went wrong. Please try again later." }` | Server error |

### Example

```bash
curl -X POST http://localhost:3336/api/v1/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Hello from curl!"}'
```

## Errors

Unknown route → `404 { "status": false, "message": "Not found" }`. Body too large → `413 "Request is too large."` Bad JSON → `400 "Invalid JSON."` Unhandled error → `500 { "status": false, "message": "Something went wrong. Please try again later." }`.
