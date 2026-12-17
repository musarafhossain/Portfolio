# 08 — SEO & Performance Plan

| | |
|---|---|
| **Product** | Portfolio (musaraf.org.in) |
| **Version** | 0.1 (draft) |
| **Owner** | Musaraf Hossain |
| **Status** | Planning |
| **Related** | [01-PRD](01-PRD.md) · [02-TRD](02-TRD.md) |

---

## 1. Targets

| Metric | Target (mobile) |
|--------|-----------------|
| Lighthouse Performance / Accessibility / Best Practices / SEO | ≥ 95 each |
| LCP | < 2.0 s |
| CLS | < 0.05 |
| INP | < 200 ms |
| First-load JS (Home) | ≤ 150 KB gzip |

## 2. Metadata

- Root `layout.tsx` sets `metadataBase` from `NEXT_PUBLIC_SITE_URL`, a title template `%s · Musaraf Hossain`, default description, Open Graph and Twitter card.
- Every page exports its own `metadata` (or `generateMetadata` for case studies, from the projects in site content).
- Canonical URL on every page; `www` redirects to the bare domain in nginx.

| Page | Title | Description source |
|------|-------|--------------------|
| `/` | Musaraf Hossain — Full-stack & mobile developer | `site.tagline` |
| `/projects` | Projects | static |
| `/projects/[slug]` | `<project.name>` — Case study | `project.summary` |
| `/resume` | Resume | static |

## 3. Social cards

1200×630 PNG in `public/og/`: `default.png` plus one per project. Referenced from metadata `openGraph.images`.

## 4. Structured data

JSON-LD `Person` on Home (name, jobTitle, url, sameAs = socials, image). `CreativeWork` / `SoftwareApplication` on case studies.

## 5. Crawling

- `app/src/app/sitemap.ts` and `robots.ts` with `export const dynamic = 'force-static'` → `sitemap.xml`, `robots.txt` in the export.
- After launch: add the domain to Google Search Console and submit the sitemap.

## 6. Performance practices

- Static HTML from nginx, gzip on, `/_next/static/` cached 1 year, HTML `no-cache`.
- Fonts with `next/font` (self-hosted, `display: swap`).
- Images: WebP, explicit width/height, `loading="lazy"` below the fold, `fetchPriority="high"` on the hero image only.
- Keep client components small; Motion loaded only in client wrappers.
- No third-party scripts in v1.

## 7. How to check

```bash
cd app && npm run build && npx serve out   # then Lighthouse in Chrome DevTools (mobile)
```
