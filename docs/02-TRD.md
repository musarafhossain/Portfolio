# 02 — Technical Requirements Document (TRD)

| | |
|---|---|
| **Product** | Portfolio (musaraf.org.in) |
| **Version** | 0.1 (draft) |
| **Owner** | Musaraf Hossain |
| **Status** | Planning |
| **Related** | [01-PRD](01-PRD.md) · [07-API-Reference](07-API-Reference.md) · [09-Deployment](09-Deployment.md) |

---

## 1. Architecture

```
Browser ──HTTPS──► nginx (musaraf.org.in)
                    ├── /            → app/out  (static HTML/JS/CSS from next build)
                    ├── /admin       → app/out/admin.html (admin panel, noindex)
                    ├── /uploads/*   → backend/uploads (photos, logos, resume)
                    └── /api/v1/*    → 127.0.0.1:3336  Express (PM2: portfolio-api)
                                              ├── backend/data/content.json   site content
                                              ├── backend/data/messages.json  contact inbox
                                              └── SMTP (Gmail, 465) → my inbox (optional)
```

The static HTML is built with the content at build time (from the API, or `seed.json` if it is down), then the page fetches `GET /api/v1/content` in the browser, so admin edits show without a rebuild. If the API is down the site still shows the built-in content; only the contact form and admin stop working.

## 2. Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | **Next.js 16** (App Router) with `output: 'export'` | Static HTML, great DX, file-based routing, `generateStaticParams` for case studies |
| Language | **TypeScript** (strict) | Typed content catches mistakes at build time |
| Styling | **Tailwind CSS v4** | Fast to build, small CSS, easy dark mode |
| Motion | **Motion** (`motion/react`) + **GSAP** | Scroll reveals and small transitions; respects reduced motion |
| UI effects | **[React Bits](https://reactbits.dev)** (TS + Tailwind flavour) via the shadcn CLI | Modern animated text, backgrounds and cards; code is copied into `app/src/components/react-bits/`, so no runtime library |
| Icons | **lucide-react** + simple-icons SVGs for tech logos | Tree-shakeable |
| Theme | `next-themes` | Dark/light without a flash |
| Fonts | `next/font` (self-hosted at build) | No layout shift, no third-party request |
| Images | Static files in `app/public/`; `images.unoptimized: true` (no image server in export); pre-sized WebP/AVIF | Export cannot use the Next image optimiser |
| Backend | **Node 24 + Express 5** (ESM) | Same as Physio; tiny |
| Mail | **nodemailer** over SMTP | Free with Gmail app password |
| Rate limit | **express-rate-limit** | 5 / hour / IP on `/contact` |
| Process | **PM2** | Same as other projects on the VPS |
| Web server | **nginx** + certbot | Static files + reverse proxy + HTTPS |
| CI | GitHub Actions | Backend syntax check; app lint, type-check and build |

## 3. Repository layout

```
My Portfolio/
├── app/                     Next.js site
│   ├── public/              images/, resume.pdf, og images, favicon
│   └── src/
│       ├── app/             routes: page.tsx, projects/, projects/[slug]/, resume/, not-found.tsx
│       ├── app/admin/       /admin route (client-only admin panel)
│       ├── components/
│       │   ├── site/        home page sections (Hero, About, Skills, Timeline, Projects, Contact, Navbar, Footer)
│       │   ├── admin/       admin panel (login, editors, messages, form fields)
│       │   └── react-bits/  vendored React Bits components
│       ├── content/         seed.json: default content (see 05-Content-Model)
│       └── lib/             content types, api client, build-time content, utils
├── backend/                 Express API: content, admin auth, uploads, contact, messages
│   ├── data/                live content + messages (not in git)
│   ├── uploads/             uploaded files (not in git)
│   ├── index.js
│   └── src/ app.js · routes/ · controllers/ · services/
├── deploy/                  deploy.sh · publish-site.sh · nginx-portfolio.conf
├── docs/                    this folder
└── .github/workflows/ci.yml
```

## 4. Configuration

### app (`app/.env.local`, build-time only)

| Variable | Example | Use |
|----------|---------|-----|
| `NEXT_PUBLIC_API_URL` | `http://localhost:3336/api/v1` | Contact form endpoint |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Canonical URLs, sitemap, OG |

### backend (`backend/.env`, never committed)

| Variable | Example | Use |
|----------|---------|-----|
| `PORT` | `3336` | Listen port (bound to 127.0.0.1) |
| `TZ` | `Asia/Kolkata` | Timestamps in mail |
| `CORS_ORIGINS` | `http://localhost:3000,https://musaraf.org.in,https://www.musaraf.org.in` | Allowed origins |
| `SMTP_HOST` / `SMTP_PORT` | `smtp.gmail.com` / `465` | Mail server |
| `SMTP_USER` / `SMTP_PASS` | Gmail address / **app password** | Auth |
| `CONTACT_TO` | my inbox | Where messages go (mail is optional; messages are always saved) |
| `ADMIN_EMAIL` | my login email | Admin panel login |
| `ADMIN_PASSWORD_HASH` | from `npm run hash-password` | scrypt hash of the admin password |
| `JWT_SECRET` | from `npm run hash-password` | Signs admin login tokens (7 days) |
| `DATA_DIR` / `UPLOAD_DIR` / `SEED_FILE` | optional | Override `data/`, `uploads/`, seed path |

## 5. Technical rules

1. **Static export only.** No server-only Next features (no route handlers, no ISR, no `cookies()`, no middleware). `next build` must pass with `output: 'export'`.
2. **Content is data, edited in `/admin`.** Its shape is `SiteContent` in `src/lib/content-types.ts`; the API checks the shape on save. Default content is `src/content/seed.json`. See [05-Content-Model](05-Content-Model.md).
3. **Server components by default.** `'use client'` only for interactive parts (theme toggle, contact form, nav, motion wrappers).
4. **Performance budget.** First-load JS on Home ≤ 150 KB gzipped; LCP image ≤ 150 KB; no layout shift from fonts or images (always set width/height).
5. **Accessibility.** Semantic landmarks, one `h1` per page, labelled form fields, focus rings, `prefers-reduced-motion` respected.
6. **API envelope.** Every API response is `{ status: boolean, message: string, ... }` (same as Physio).
7. **Secrets** live only in `backend/.env` on the server and are never committed.
8. **Line endings** LF (`.gitattributes`).
9. **React Bits is vendored.** Add components with `npx shadcn@latest add @react-bits/<Name>-TS-TW` (registry is set in `app/components.json`). Do not edit files in `src/components/react-bits/`; wrap them in our own components instead, so they can be re-added from the registry. ESLint relaxes three rules (`react-hooks/refs`, `react-hooks/set-state-in-effect`, `no-img-element`) for that folder only.
10. **Heavy effects are lazy.** WebGL/canvas components (e.g. Aurora) load with `next/dynamic` and `ssr: false`, at most one per page, and are replaced by a static gradient when `prefers-reduced-motion: reduce` is set.
11. **Admin security.** One admin; password stored only as a scrypt hash; JWT in `localStorage`; login rate limited (10 / 15 min); uploads limited to images + PDF ≤ 5 MB with random file names, SVG refused; `/uploads/` served with a locked-down CSP and `nosniff`.

## 6. Browser support

Last 2 versions of Chrome, Edge, Firefox, Safari; Android Chrome; iOS Safari 16+.
