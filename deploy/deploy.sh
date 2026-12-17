#!/usr/bin/env bash
# Update the contact API on the VPS from GitHub main.
#   bash /var/www/workspace/Portfolio/deploy/deploy.sh
# The site is built on a PC and uploaded to app/out (deploy/publish-site.sh,
# see docs/09-Deployment.md). The backend is plain JavaScript: no build step.
set -euo pipefail

ROOT=/var/www/workspace/Portfolio
export NVM_DIR=/root/.nvm
. "$NVM_DIR/nvm.sh" >/dev/null

cd "$ROOT"
git pull --ff-only

cd backend
[ -f .env ] || { echo "backend/.env missing (copy .env.example and fill it in)"; exit 1; }
npm ci --omit=dev --no-audit --no-fund

if pm2 describe portfolio-api >/dev/null 2>&1; then
  pm2 reload ecosystem.config.cjs --update-env
else
  pm2 start ecosystem.config.cjs
fi
pm2 save

sleep 2
curl -fsS http://127.0.0.1:3336/api/v1/health && echo && echo "Deployed."
