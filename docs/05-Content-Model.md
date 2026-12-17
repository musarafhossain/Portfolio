# 05 — Content Model

| | |
|---|---|
| **Product** | Portfolio (musaraf.org.in) |
| **Version** | 0.2 |
| **Owner** | Musaraf Hossain |
| **Status** | Implemented |
| **Related** | [02-TRD](02-TRD.md) · [07-API-Reference](07-API-Reference.md) |

---

## 1. Where content lives

All site content (text, photo, skills, education, experience, projects, contact, SEO, theme) is **one JSON document** edited in the admin panel at `/admin`.

| What | Where |
|------|-------|
| Live content | `backend/data/content.json` on the VPS (written by the API, not in git) |
| Default / first-run content | `app/src/content/seed.json` (in git) |
| Contact messages | `backend/data/messages.json` (not in git) |
| Uploaded photos, logos, resume | `backend/uploads/`, served at `/uploads/<file>` (not in git) |
| TypeScript types | `app/src/lib/content-types.ts` |

On first start the API copies the seed into `content.json`. Later, keys that the seed has but the stored file lacks are filled in from the seed, so new fields show up without losing saved data.

The site reads content from `GET /api/v1/content` in the browser; saves in `/admin` go live immediately, with no rebuild. Only the page `<title>`/meta tags baked into the static HTML need `deploy/publish-site.sh` after an SEO change.

**Keep in step:** `content-types.ts`, `seed.json` and the shape check in `backend/src/services/content.service.js`.

## 2. Shape (`SiteContent`)

| Key | Type | Edited in admin tab |
|-----|------|------|
| `profile` | name, role, `roles[]` (rotating text), greeting, tagline, about, photo, resumeUrl, location, available, availableText, `stats[]` `{label, value, suffix}` | Profile |
| `socials` | `[{label, url, icon}]` | Profile |
| `skills` | `[{group, items: [{name, level 0–100}]}]` | Skills |
| `experience` | `[{id, company, role, type, location, start, end, current, description, highlights[], logo}]` | Experience |
| `education` | `[{id, institution, degree, field, start, end, grade, description, logo}]` | Education |
| `projects` | `[{id, title, summary, description, image, tags[], liveUrl, repoUrl, featured, year}]` | Projects |
| `contact` | heading, text, email, phone, whatsapp, location, formEnabled | Contact |
| `seo` | title, description, ogImage | Settings |
| `theme` | accent, `auroraColors[]` | Settings |
| `sections` | about, skills, experience, education, projects, contact: booleans to show/hide | Settings |
| `updatedAt` | ISO time, set by the API on save | — |

Messages (`Message`): `{id, name, email, subject, message, read, createdAt}`; shown in **/admin → Messages**.

## 3. Images and files

- Upload from any image/file field in the admin. Allowed: JPG, PNG, WebP, GIF, AVIF, PDF (resume); max 5 MB. SVG is refused (it can carry scripts).
- The field stores the returned path, e.g. `/uploads/3f9c…a1.webp`. A full `https://…` URL also works.
- Uploaded files are never deleted automatically; old files stay on disk until removed by hand.
- Every image is shown with alt text made from its name/title.

## 4. Project drafts

These come from the existing repos on `F:\`. Enter them in **/admin → Projects** once the wording, numbers and links are confirmed.

### FlyAsh — `flyash`
- **Summary:** Sales, labour and expense management for a fly ash brick factory.
- **Kinds:** mobile, desktop, web, backend · **Live:** https://flyash.musaraf.org.in
- **Stack:** Flutter (Android, Web, Windows), AdonisJS, MySQL, nginx, PM2.
- **Problem:** The factory tracked sales, labour wages and expenses on paper, so dues and profit were hard to see.
- **Solution:** One app for the owner and staff: sales and customer dues, labour attendance and payments, expenses, and reports.

### Physio — `physio`
- **Summary:** Clinic management for a physiotherapy practice.
- **Kinds:** web, mobile, backend · **Live:** https://physio.musaraf.org.in
- **Stack:** Next.js (static export) + MUI, Express 5, MySQL, Capacitor Android app, nginx, PM2.
- **Problem:** Patient records, sessions and payments were scattered across notebooks and chats.
- **Solution:** Patients, appointments/sessions, billing and reports in one web app, also packaged as an Android app.

### HisaabChat — `hisaabchat`
- **Summary:** A WhatsApp-style expense tracker: record spending by chatting.
- **Kinds:** mobile, backend · **Live:** https://hisaabchat.musaraf.org.in
- **Stack:** Flutter + Riverpod, AdonisJS 7, MariaDB.
- **Problem:** Expense apps feel like forms; people stop using them.
- **Solution:** A chat interface where each message becomes an entry, with summaries per person and category.

### Sendora — `sendora`
- **Summary:** "Messaging made programmable" — a developer-first messaging API platform.
- **Kinds:** web, backend · **Live:** https://sendora.musaraf.org.in
- **Stack:** Web dashboard, AdonisJS-style API, MySQL.
- **Problem:** Sending messages from apps needs simple APIs, keys and logs.
- **Solution:** API keys, send endpoints, delivery logs and a dashboard for developers.

## 5. Rules

- Ids (`experience`, `education`, `projects`) are made by the admin; don't edit them by hand in JSON.
- Feature 3 or 4 projects (`featured: true`); they lead the Projects section.
- Don't link private repos; leave `repoUrl` empty.
- Keep the contact email a public address (seed uses `hello@musaraf.org.in`), not a personal inbox.
- Back up `backend/data/` and `backend/uploads/` (see [09-Deployment](09-Deployment.md)).
