# Portfolio — site (`app/`)

The public website for https://musaraf.org.in. Built with Next.js (App Router), React, TypeScript and Tailwind CSS, and exported as static files (`out/`) that nginx serves.

## Run locally

```bash
cp .env.example .env.local   # then edit if needed
npm install
npm run dev                  # http://localhost:3000
```

The contact form calls the backend at `NEXT_PUBLIC_API_URL` (run `../backend` with `npm run dev` on port 3336).

## Scripts

| Script | What it does |
|--------|--------------|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Static export to `out/` |
| `npm run lint` | ESLint |

## React Bits components

Animated components come from [React Bits](https://reactbits.dev) and live in `src/components/react-bits/`.
To add one (TypeScript + Tailwind flavour):

```bash
npx shadcn@latest add @react-bits/<Name>-TS-TW   # e.g. @react-bits/SplitText-TS-TW
```

`components.json` points the CLI at `src/components/react-bits/`; if a file lands elsewhere, move it there.
Don't edit these files; wrap them in our own components instead. See `docs/04-UI-UX-Design-Brief.md` for where each one is used.

## Layout

```
src/
  app/         routes (pages, layout, sitemap, robots)
  app/admin/   /admin: admin panel to edit all content
  components/
    site/        home page sections (hero, about, skills, timeline, projects, contact)
    admin/       admin panel UI
    react-bits/  vendored React Bits components (don't edit)
  content/     seed.json: default content used on first run / when the API is down
  lib/         content types, api client, helpers
public/
  images/projects/  project screenshots
  og/               Open Graph images
```

Docs: [../docs/README.md](../docs/README.md). Deploy: [../docs/09-Deployment.md](../docs/09-Deployment.md).
