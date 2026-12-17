# My Portfolio

Personal portfolio of Musaraf Hossain: who I am, what I build, and case studies of the apps I have shipped (FlyAsh, Physio, HisaabChat, Sendora).

- **Website**: Next.js 16 (static export), TypeScript, Tailwind CSS. Live at https://musaraf.org.in (planned)
- **Backend**: small Express 5 API: site content, admin login, photo uploads, contact form and inbox
- **Admin panel**: `/admin` to edit everything (profile, photo, skills, education, experience, projects, contact, theme)

## Structure

```
app/        Next.js site → app/out (static files)
backend/    Express API (port 3336); data/ and uploads/ hold live content (not in git)
deploy/     deploy.sh (VPS), publish-site.sh (PC → VPS), nginx config
docs/       product, technical, content and deployment docs
```

## Quick start

```bash
# Backend
cd backend
cp .env.example .env    # ADMIN_EMAIL + output of the next command; SMTP optional
npm install
npm run hash-password -- "a-strong-password"   # prints ADMIN_PASSWORD_HASH and JWT_SECRET
npm run dev             # http://localhost:3336

# Website (second terminal)
cd app
cp .env.example .env    # NEXT_PUBLIC_API_URL=http://localhost:3336/api/v1
npm install
npm run dev             # http://localhost:3000, admin: http://localhost:3000/admin
```

## Docs

Start at [docs/README.md](docs/README.md). What goes on the site: [docs/05-Content-Model.md](docs/05-Content-Model.md). Deployment: [docs/09-Deployment.md](docs/09-Deployment.md).
