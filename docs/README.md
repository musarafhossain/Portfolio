# Portfolio — Documentation

The personal portfolio site of Musaraf Hossain at **https://musaraf.org.in**. It is a fast static site that presents my projects as case studies, with a small API behind the contact form.

| # | Document | What it answers |
|---|----------|-----------------|
| 01 | [PRD](01-PRD.md) | Why the site exists, who it is for, what is in v1 and what is not |
| 02 | [TRD](02-TRD.md) | The stack, the architecture and the technical rules |
| 03 | [App Flow](03-AppFlow.md) | The site map, page sections and visitor journeys |
| 04 | [UI/UX Design Brief](04-UI-UX-Design-Brief.md) | Look and feel, type, colour, motion and accessibility |
| 05 | [Content Model](05-Content-Model.md) | The typed content files that drive the site, and the project case studies |
| 06 | [Implementation Plan](06-Implementation-Plan.md) | Build steps in order, with status |
| 07 | [API Reference](07-API-Reference.md) | The `health` and `contact` endpoints |
| 08 | [SEO & Performance Plan](08-SEO-Performance-Plan.md) | Metadata, social cards, sitemap and Lighthouse targets |
| 09 | [Deployment](09-Deployment.md) | DNS, VPS, PM2, nginx, HTTPS and how to publish |

## Read order

New to the project: **01 → 03 → 05 → 06**. Building UI: **04 → 05**. Shipping: **07 → 09**.

## Key decisions

- **Static first.** Next.js with `output: 'export'`. Every page is plain HTML served by nginx; no Node server renders pages.
- **Edit everything in `/admin`.** Profile, photo, skills, education, experience, projects, contact, SEO and theme are one JSON document stored by the API (`backend/data/content.json`); photos go to `backend/uploads/`. No database: JSON files are enough for one admin.
- **One small API.** Express on `127.0.0.1:3336`: content, admin login (JWT), uploads, contact form (saved to an inbox, optional mail) and messages.
- **Build on the PC.** The 2 GB VPS does not run `next build`; `deploy/publish-site.sh` uploads the built `app/out`.
- **React Bits for effects.** Modern animated components are copied in from reactbits.dev with the shadcn CLI (see 02 and 04).
- **Root domain.** `musaraf.org.in` is the portfolio; the other projects keep their subdomains (flyash., physio., hisaabchat., sendora.).

## Keeping docs current

- Change a decision → update the doc it lives in and the **Key decisions** list above.
- Finish a step → mark it ✅ in [06-Implementation-Plan.md](06-Implementation-Plan.md).
- Add or change an endpoint → update [07-API-Reference.md](07-API-Reference.md) in the same commit.
- Add a project to the site → **/admin → Projects**. Change the content shape → update [05-Content-Model.md](05-Content-Model.md), `content-types.ts`, `seed.json` and the backend shape check together.
