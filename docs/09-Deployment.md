# 09 — Deployment

| | |
|---|---|
| **Product** | Portfolio (musaraf.org.in) |
| **Version** | 0.2 (draft) |
| **Owner** | Musaraf Hossain |
| **Status** | Not deployed |
| **Related** | [02-TRD](02-TRD.md) · [07-API-Reference](07-API-Reference.md) |

---

## 1. Overview

| Item | Value |
|------|-------|
| Domain | `musaraf.org.in` (+ `www` → 301 to bare domain) |
| Server | VPS `musaraf-vps` (Ubuntu, 2 GB RAM), same as the other projects |
| Code path | `/var/www/workspace/Portfolio` |
| Site | static files in `/var/www/workspace/Portfolio/app/out`, served by nginx |
| API | Express on `127.0.0.1:3336`, PM2 name `portfolio-api` |
| Live data | `backend/data/` (content, messages) and `backend/uploads/` (photos, PDFs): **not in git, back them up** |
| Admin | `https://musaraf.org.in/admin` |
| Node | 24 via nvm (`/root/.nvm`) |
| nginx config | `deploy/nginx-portfolio.conf` → `/etc/nginx/sites-available/musaraf.org.in` |

Ports already used on the VPS: 3333, 3334, 3335 (other projects). The portfolio uses **3336**.

## 2. DNS

At the domain registrar / DNS panel:

| Type | Name | Value |
|------|------|-------|
| A | `@` | VPS IP |
| A | `www` | VPS IP (or CNAME `www` → `musaraf.org.in`) |

Check: `nslookup musaraf.org.in` returns the VPS IP.

## 3. First-time setup on the VPS

```bash
# 1. Deploy key for this repo
ssh-keygen -t ed25519 -f ~/.ssh/github-portfolio -N "" -C "portfolio deploy"
cat ~/.ssh/github-portfolio.pub      # add as a read-only Deploy key on GitHub
cat >> ~/.ssh/config <<'EOF'
Host github-portfolio
  HostName github.com
  User git
  IdentityFile ~/.ssh/github-portfolio
  IdentitiesOnly yes
EOF

# 2. Clone
cd /var/www/workspace
git clone git@github-portfolio:musarafhossain/Portfolio.git Portfolio

# 3. Backend env
cd Portfolio/backend
npm ci --omit=dev
npm run hash-password -- 'a-strong-password'   # prints ADMIN_PASSWORD_HASH and JWT_SECRET
cp .env.example .env && nano .env    # ADMIN_EMAIL, ADMIN_PASSWORD_HASH, JWT_SECRET, CORS_ORIGINS
                                     # optional: SMTP_USER, SMTP_PASS (Gmail app password), CONTACT_TO
chmod 600 .env
mkdir -p data uploads && chmod 700 data

# 4. API with PM2
bash /var/www/workspace/Portfolio/deploy/deploy.sh

# 5. nginx
cp /var/www/workspace/Portfolio/deploy/nginx-portfolio.conf /etc/nginx/sites-available/musaraf.org.in
ln -s /etc/nginx/sites-available/musaraf.org.in /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx

# 6. HTTPS
certbot --nginx -d musaraf.org.in -d www.musaraf.org.in
```

Put the hash in single quotes in `.env` if your editor or shell would touch the `$` signs. To change the password later, run `hash-password` again, replace `ADMIN_PASSWORD_HASH` and `pm2 reload portfolio-api` (keep `JWT_SECRET` to stay logged in, change it to log out everywhere).

Gmail (optional, for email copies of contact messages): turn on 2-step verification and create an **App password** for `SMTP_PASS`; the normal password will not work.

## 4. Publishing the site (from the PC)

```bash
bash deploy/publish-site.sh
```

It builds `app/` with the production `NEXT_PUBLIC_*` values, uploads `out/` as a tarball and swaps it in atomically. No restart is needed.

Content edits made in `/admin` are live without this step. Run it after code changes, or after changing **SEO** in Settings (the build reads the live content from the API so the HTML and meta tags match).

## 5. Updating the API

```bash
git push                                         # from the PC
ssh musaraf-vps "bash /var/www/workspace/Portfolio/deploy/deploy.sh"
```

`deploy.sh` pulls, installs production dependencies, reloads PM2 and checks `/api/v1/health`.

## 6. Checks after deploy

```bash
curl -I https://musaraf.org.in/                      # 200
curl -I https://www.musaraf.org.in/                  # 301 → https://musaraf.org.in/
curl https://musaraf.org.in/api/v1/health            # {"status":true,...}
curl https://musaraf.org.in/api/v1/content | head -c 200   # site content
curl -I https://musaraf.org.in/admin                 # 200, X-Robots-Tag: noindex
pm2 logs portfolio-api --lines 50
```

Then log in at `/admin`, upload a photo, save, and check the home page shows it. Send one real message through the contact form and check it appears under **Messages**.

## 7. Rollback

- **Site:** check out the previous commit on the PC and run `publish-site.sh` again.
- **API:** on the VPS `git checkout <previous-sha>` in the repo, then `npm ci --omit=dev && pm2 reload portfolio-api`.
- **Content:** restore `backend/data/content.json` from a backup (see below). The admin has no undo.

## 8. Backups

`backend/data/` and `backend/uploads/` are the only things not in git. Daily cron on the VPS, keep 14 days:

```bash
mkdir -p /root/backups/portfolio
crontab -e
# 30 3 * * * tar czf /root/backups/portfolio/$(date +\%F).tgz -C /var/www/workspace/Portfolio/backend data uploads && find /root/backups/portfolio -name '*.tgz' -mtime +14 -delete
```

Copy one to the PC now and then: `scp musaraf-vps:/root/backups/portfolio/<date>.tgz .`
