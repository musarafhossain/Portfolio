# 03 — App Flow & Site Map

| | |
|---|---|
| **Product** | Portfolio (musaraf.org.in) |
| **Version** | 0.1 (draft) |
| **Owner** | Musaraf Hossain |
| **Status** | Planning |
| **Related** | [01-PRD](01-PRD.md) · [04-UI-UX-Design-Brief](04-UI-UX-Design-Brief.md) |

---

## 1. Site map

```
/                       Home (single long page with sections)
  #about
  #projects             featured (3–4)
  #skills
  #experience
  #contact
/projects               all projects, filterable
/projects/flyash        case study
/projects/physio        case study
/projects/hisaabchat    case study
/projects/sendora       case study
/resume                 summary + PDF download (/resume.pdf)
/404                    not found
/sitemap.xml  /robots.txt
```

## 2. Header & footer

- **Header (sticky):** logo/name → `/`; links About · Projects · Skills · Experience · Contact (on Home they scroll to sections, elsewhere they go to `/#section`); theme toggle; "Resume" button. On mobile: menu button opens a full-screen sheet.
- **Footer:** short line, social icons, email, "Built with Next.js · Source" link, © year.

## 3. Home page order

1. **Hero** — greeting, name, role, 1–2 line pitch, CTAs `View projects` (→ #projects) and `Contact me` (→ #contact), small "Available for work" badge, social icons.
2. **About** — photo, bio, quick facts (location, focus, years building).
3. **Featured projects** — cards → case study; "All projects" → `/projects`.
4. **Skills** — grouped chips with icons.
5. **Experience** — vertical timeline (work + education).
6. **Contact** — form + direct email + socials.

## 4. Visitor journeys

### Recruiter (≈ 60 s)
Home hero → scrolls featured projects → opens one case study → back → **Resume** → downloads PDF.

### Client
Home → Featured "FlyAsh" (real business) → reads problem/result → **Contact** → sends form → sees success message → receives my reply by email.

### Developer
`/projects` → filter "Mobile" → HisaabChat case study → stack & architecture → GitHub link.

## 5. Contact form states

```
idle ──submit──► validating ──invalid──► idle (field errors shown)
                     │valid
                     ▼
                  sending ──200──► success ("Thanks! I'll reply within 24–48 h") ─► reset form
                     │422 → field errors from server
                     │429 → "Too many messages, try again later"
                     └other/network → error + "email me directly at …"
```

## 6. Case study page layout

Header (title, one-liner, tags, live/repo buttons) → cover image → Overview / My role / Duration → Problem → Solution & key features → Screenshots gallery → Tech stack → Challenges & learnings → Results → "Next project" link.

## 7. Admin panel (`/admin`)

Only the owner uses it. It is not linked from the site and is `noindex`.

```
/admin ──► token in localStorage? ──no──► Login (email + password)
              │yes                            │ POST /auth/login
              ▼                               │ 401 → "Wrong email or password"
         GET /auth/me ──401──► Login ◄────────┘ 429 → "Try again in 15 minutes"
              │ok
              ▼
         GET /content → editor (one draft for the whole site)
```

**Tabs:** Profile · Socials · Skills · Experience · Education · Projects · Contact · Messages · Settings.

| Tab | What I change |
|-----|---------------|
| Profile | Name, role, rotating roles, greeting, tagline, about, photo, resume, location, availability badge, stats |
| Socials | Links and icons in hero/footer |
| Skills | Groups and skills (name + level), add/remove/reorder |
| Experience / Education | Timeline entries, with logo upload |
| Projects | Title, summary, description, image upload, tags, links, featured, year |
| Contact | Heading, text, email, phone, WhatsApp, location, form on/off |
| Messages | Inbox from the contact form: read/unread, reply by email, delete |
| Settings | SEO title/description/OG image, accent and Aurora colours, show/hide each section |

**Editing:**
- Changes stay in the draft; the header shows "Unsaved changes" and the browser warns before leaving.
- **Save** → `PUT /content` → "Saved." The live site shows it on next load, with no rebuild. SEO tags only change after `deploy/publish-site.sh`.
- **Upload** (photo, logo, project image, resume PDF) → `POST /uploads` → the returned `/uploads/…` URL is put in the field. Save to keep it.
- Any `401` (token expired after 7 days) → back to Login; the draft on screen is lost, so save first.
- **Sign out** clears the token (asks first if there are unsaved changes).
