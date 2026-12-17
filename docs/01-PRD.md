# 01 — Product Requirements Document (PRD)

| | |
|---|---|
| **Product** | Portfolio (musaraf.org.in) |
| **Version** | 0.1 (draft) |
| **Owner** | Musaraf Hossain |
| **Status** | Planning |
| **Related** | [02-TRD](02-TRD.md) · [03-AppFlow](03-AppFlow.md) · [05-Content-Model](05-Content-Model.md) |

---

## 1. Summary

A personal portfolio site that shows who I am, what I build and how to reach me. Its centre is **real shipped work**: FlyAsh, Physio, HisaabChat and Sendora, each presented as a short case study (problem → what I built → stack → result). Rather than a list of buzzwords, a visitor should leave convinced that I can take a product from idea to a running server.

## 2. Goals

| ID | Goal | Measure |
|----|------|---------|
| G1 | Make a strong first impression in under 10 seconds | The hero says who I am, what I do and has a clear call to action, above the fold on mobile |
| G2 | Prove skill with real projects | Every featured project has a case study page with screenshots, stack and links |
| G3 | Make contact effortless | Contact form + email + social links; form works and replies reach my inbox |
| G4 | Be fast and findable | Lighthouse ≥ 95 in all four categories; good title, description and social card on every page |
| G5 | Be cheap and easy to keep up to date | Everything (text, photo, skills, education, experience, projects, contact) is edited in the browser at `/admin`; no code change or rebuild |

## 3. Audience

| Visitor | Wants | What we show first |
|---------|-------|--------------------|
| **Recruiter / hiring manager** | Can this person do the job? Quickly. | Role, skills, featured projects, resume download |
| **Freelance client / small business** | Can he build my app, and has he done it before? | Case studies for real businesses (brick factory, clinic), contact form |
| **Developer / peer** | How is it built? | Stack, architecture notes, GitHub links |

## 4. Scope — v1

### 4.1 Pages

| ID | Page | Requirement |
|----|------|-------------|
| HOME-1 | Home `/` — Hero | Name, one-line role, short pitch, primary CTA (View projects), secondary CTA (Contact / Resume) |
| HOME-2 | Home — About | Short bio, photo, location, what I enjoy building |
| HOME-3 | Home — Featured projects | 3–4 cards: cover image, name, one-line summary, tech tags, link to case study |
| HOME-4 | Home — Skills | Grouped: Frontend, Mobile, Backend, Database, DevOps/Tools |
| HOME-5 | Home — Experience | Timeline of work and education |
| HOME-6 | Home — Contact | Form (name, email, subject, message) + email + socials |
| PROJ-1 | Projects `/projects` | All projects as a grid, filter by type (Web / Mobile / Backend) |
| PROJ-2 | Case study `/projects/[slug]` | Overview, problem, my role, features, stack, screenshots, challenges & learnings, links (live / repo if public), next project link |
| RES-1 | Resume `/resume` | Downloadable PDF + short HTML summary |
| ERR-1 | 404 | Friendly page with links home and to projects |

### 4.2 Site-wide

| ID | Requirement |
|----|-------------|
| SITE-1 | Responsive from 360 px phones to wide desktops |
| SITE-2 | Dark and light theme, follows the system by default, toggle remembers the choice |
| SITE-3 | Sticky header with section links; smooth scroll; active section highlighted |
| SITE-4 | Subtle motion on scroll; respects `prefers-reduced-motion` |
| SITE-5 | Accessible: keyboard navigation, visible focus, alt text, contrast AA |
| SITE-6 | SEO: per-page title/description, Open Graph image, sitemap.xml, robots.txt, JSON-LD Person |

### 4.3 Contact form

| ID | Requirement |
|----|-------------|
| CON-1 | Client-side validation with clear messages; server validates again |
| CON-2 | Sends an email to me with reply-to set to the visitor |
| CON-3 | Spam protection: honeypot field and 5 messages / hour / IP |
| CON-4 | Shows sending, success and error states; on API failure shows my email as fallback |

## 5. Out of scope (v1)

- Blog (planned for v2 with MDX files in the repo)
- Multi-user admin, roles, or a real database (one admin, JSON files are enough)
- Multiple languages (English only in v1; Bangla possible later)
- Analytics beyond a privacy-friendly counter (decide in v2)
- Comments, newsletter, auth

## 6. Content needed from the owner

| Item | Status |
|------|--------|
| Professional photo (square, ≥ 800 px) | ⏳ |
| Short bio (2–3 sentences) and one-line role | ⏳ |
| Resume PDF | ⏳ |
| Social links (GitHub, LinkedIn, X, etc.) and public email | ⏳ |
| Screenshots of each project (phone + desktop) | ⏳ |
| Work / education timeline | ⏳ |
| Which repos can be linked publicly | ⏳ |

## 7. Success criteria for launch

All v1 requirements done, Lighthouse ≥ 95 on Home and one case study (mobile), contact form tested end to end on production, and the site live at https://musaraf.org.in over HTTPS.
