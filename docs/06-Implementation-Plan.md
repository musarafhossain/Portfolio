# 06 — Implementation Plan

| | |
|---|---|
| **Product** | Portfolio (musaraf.org.in) |
| **Version** | 0.1 (draft) |
| **Owner** | Musaraf Hossain |
| **Status** | In progress |
| **Related** | [01-PRD](01-PRD.md) · [02-TRD](02-TRD.md) · [09-Deployment](09-Deployment.md) |

---

Status: ✅ done · 🔄 in progress · ⏳ not started

## Phase 0 — Setup

| # | Step | Status |
|---|------|--------|
| 0.1 | Project structure (app/, backend/, deploy/, docs/), README, .gitignore, .gitattributes | ✅ |
| 0.2 | Docs 01–09 | ✅ |
| 0.3 | Next.js app scaffold (TS, Tailwind, ESLint, src/, static export) | ✅ |
| 0.4 | Express contact API skeleton (health, contact, rate limit, honeypot, SMTP) | ✅ |
| 0.5 | Deploy scripts and nginx config | ✅ |
| 0.6 | CI workflow | ✅ |
| 0.6b | React Bits registry (`components.json`) + 11 components in `src/components/react-bits/`, ESLint override | ✅ |
| 0.7 | `git init`, create GitHub repo, first push | ✅ |

## Phase 1 — Foundation

| # | Step | Status |
|---|------|--------|
| 1.1 | Content types (`content-types.ts`) + `seed.json` placeholder content | ✅ |
| 1.1b | Backend: content store, admin auth (scrypt + JWT), uploads, messages inbox; smoke-tested | ✅ |
| 1.1c | Admin panel `/admin`: Profile, Skills, Experience, Education, Projects, Contact, Messages, Settings | ✅ |
| 1.1d | Real content entered through `/admin` (bio, photo, resume, projects, screenshots) | ⏳ |
| 1.2 | Design tokens (CSS variables), Geist fonts, dark theme; accent colour set from `/admin` (light theme dropped) | ✅ |
| 1.3 | Layout: header (sticky, mobile menu), footer, skip link | ✅ |
| 1.4 | Base components: `Section`/`Reveal` + React Bits (StarBorder, SpotlightCard, …) | ✅ |

## Phase 2 — Pages

| # | Step | Status |
|---|------|--------|
| 2.1 | Home: Hero | ✅ |
| 2.2 | Home: About | ✅ |
| 2.3 | Home: Featured projects | ✅ |
| 2.4 | Home: Skills | ✅ |
| 2.5 | Home: Experience + Education timeline | ✅ |
| 2.6 | Home: Contact form (client validation, states, API call) | ✅ |
| 2.7 | Projects grid with tag filter (on Home) | ✅ |
| 2.8 | Project details in a modal (content is live from the API, so no static `/projects/[slug]`) | ✅ |
| 2.9 | Resume: PDF uploaded in `/admin`, Resume button in Hero | ✅ |
| 2.10 | 404 page | ✅ |

## Phase 3 — Polish

| # | Step | Status |
|---|------|--------|
| 3.1 | Motion (scroll reveal, hover), reduced-motion support | ✅ |
| 3.2 | SEO: metadata, OG image, sitemap, robots, JSON-LD, manifest | ✅ |
| 3.3 | Favicon set ✅; uploaded images are served as-is (upload WebP where possible) | 🔄 |
| 3.4 | Accessibility: skip link, labels, keyboard dialog, reduced motion | ✅ |
| 3.5 | Lighthouse ≥ 95 (mobile) on Home and a case study | ⏳ |

## Phase 4 — Launch

| # | Step | Status |
|---|------|--------|
| 4.1 | DNS: `musaraf.org.in` + `www` → VPS | ✅ |
| 4.2 | VPS: clone repo, `backend/.env`, PM2 `portfolio-api` | ✅ |
| 4.3 | nginx site + certbot HTTPS | ✅ |
| 4.4 | Publish site (`deploy/publish-site.sh`) | ✅ |
| 4.5 | End-to-end test on production: admin login, edit + upload, contact form → inbox | ⏳ |
| 4.5b | Backup of `backend/data/` and `backend/uploads/` (cron, daily 03:30, 14 days) | ✅ |
| 4.6 | Submit sitemap to Google Search Console | ⏳ |

## Later (v2 ideas)

Blog with MDX · Bangla version · privacy-friendly analytics · "Now" page · project view counts.
