#!/usr/bin/env bash
# Publish the site from the PC (docs/09-Deployment.md).
#
#   bash deploy/publish-site.sh
#
# The static Next.js export (app/out) is built here, uploaded and swapped in
# atomically on the VPS (the 2 GB VPS does not build).
set -euo pipefail

HOST=musaraf-vps
SITE=https://musaraf.org.in
REMOTE=/var/www/workspace/Portfolio
export NEXT_PUBLIC_API_URL=$SITE/api/v1
export NEXT_PUBLIC_SITE_URL=$SITE

cd "$(dirname "$0")/../app"
VERSION=$(node -p "require('./package.json').version")
echo "Publishing site $VERSION (API $NEXT_PUBLIC_API_URL)…"

npm run build
tar czf /tmp/portfolio-web.tgz -C out .
scp /tmp/portfolio-web.tgz "$HOST:/tmp/"
ssh "$HOST" "W=$REMOTE/app/out; rm -rf \$W.new && mkdir -p \$W.new && \
  tar xzf /tmp/portfolio-web.tgz -C \$W.new && rm -rf \$W && mv \$W.new \$W && rm /tmp/portfolio-web.tgz"
rm /tmp/portfolio-web.tgz

curl -fsSI "$SITE/" | head -1
echo "Done."
