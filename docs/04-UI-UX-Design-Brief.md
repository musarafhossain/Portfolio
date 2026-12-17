# 04 — UI/UX Design Brief

| | |
|---|---|
| **Product** | Portfolio (musaraf.org.in) |
| **Version** | 0.1 (draft) |
| **Owner** | Musaraf Hossain |
| **Status** | Planning |
| **Related** | [03-AppFlow](03-AppFlow.md) · [05-Content-Model](05-Content-Model.md) |

---

## 1. Personality

**Clean, confident, engineer-made.** Plenty of white space, sharp type, one accent colour, real screenshots doing the talking. No stock illustrations, no gimmicks that slow the page down.

Keywords: *calm · precise · modern · trustworthy*.

## 2. Layout

- Max content width **1120 px**; reading width for text **~68 ch**.
- 4 px spacing scale (Tailwind default). Sections: `py-24` desktop, `py-16` mobile.
- 12-column grid on desktop; single column under 768 px.
- Breakpoints: Tailwind defaults (`sm 640`, `md 768`, `lg 1024`, `xl 1280`).

## 3. Typography

| Use | Font | Size (desktop / mobile) |
|-----|------|------------------------|
| Display (hero name) | **Geist** (sans) 700 | 64 / 40 px |
| H2 section titles | Geist 600 | 36 / 28 px |
| H3 card titles | Geist 600 | 20 px |
| Body | Geist 400 | 17 / 16 px, line-height 1.65 |
| Code, tags, small labels | **Geist Mono** | 13–14 px |

Loaded with `next/font` (already set up by create-next-app).

## 4. Colour

Neutral base + one accent. Defined as CSS variables so both themes share tokens.

| Token | Light | Dark |
|-------|-------|------|
| `--bg` | `#ffffff` | `#0a0a0b` |
| `--surface` | `#f6f7f9` | `#141417` |
| `--border` | `#e5e7eb` | `#26262b` |
| `--text` | `#0f172a` | `#ededef` |
| `--muted` | `#5b6474` | `#9a9aa3` |
| `--accent` | `#4f46e5` (indigo) | `#818cf8` |
| `--accent-fg` | `#ffffff` | `#0a0a0b` |

All text/background pairs must pass **WCAG AA** (4.5:1 body, 3:1 large).

## 5. Components

Button (primary / outline / ghost) · Card (project) · Tag/Chip (tech) · Section heading (eyebrow + title + intro) · Timeline item · Input / Textarea with error text · Toast/inline alert · Theme toggle · Mobile menu sheet · Image gallery with lightbox (case study).

Radius: 12 px cards, 8 px inputs/buttons, full for chips. Shadows: very soft in light mode, none in dark (use border).

### React Bits components

Modern effects come from [React Bits](https://reactbits.dev), installed in `app/src/components/react-bits/`.

| Section | Component | Use |
|---------|-----------|-----|
| Hero background | `Aurora` | Soft animated gradient behind the hero (WebGL, lazy loaded, hero only) |
| Hero name / headings | `BlurText`, `GradientText` | Name reveals word by word; accent words in gradient |
| Hero role line | `RotatingText` | "Full-stack developer / Next.js / Node.js ..." |
| Primary CTA | `StarBorder` | "View my work" / "Contact" button border |
| Section reveal | `AnimatedContent` | Fade-up on scroll (replaces hand-written reveal) |
| Stats strip | `CountUp` | Years, projects shipped, etc. |
| Project cards | `SpotlightCard` | Cursor spotlight on hover |
| Tech stack | `LogoLoop` | Infinite strip of tech logos |
| About | `ProfileCard` | Photo card with tilt |
| Badges / eyebrow text | `ShinyText` | "Available for work" badge |

Rules: use each effect where it helps, not everywhere; one WebGL background per page; colours come from our design tokens via props; everything must still read well with motion off.

## 6. Motion

- Sections fade-up 16 px on first view (300 ms, ease-out), children staggered 60 ms.
- Card hover: lift 2 px + border accent, image zoom 1.03.
- Theme change: no animated flash.
- **`prefers-reduced-motion: reduce` → no transforms, opacity only or none.** React Bits effects render their final state (text shown, numbers at final value, static background).

## 7. Imagery

- Project covers 1600×1000 (16:10), WebP, ≤ 150 KB. Phone screenshots shown in a simple device frame.
- Profile photo square, ≥ 800 px, WebP.
- OG image 1200×630 per page (generated at build or designed once per project).
- Source/raw design files go in `design/raw/` (ignored by git).

## 8. Accessibility checklist

Skip-to-content link · visible focus ring (`--accent`, 2 px offset) · all images have meaningful `alt` (decorative → `alt=""`) · form errors linked with `aria-describedby` · menu sheet traps focus and closes on Esc · tap targets ≥ 44 px.
