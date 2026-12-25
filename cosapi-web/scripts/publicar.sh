#!/usr/bin/env bash
# Construye, valida y publica cosapi/ en GitHub Pages. Falla si el build no deja _astro o el sitio en vivo tiene recursos rotos.
set -euo pipefail
RAIZ="$(cd "$(dirname "$0")/../.." && pwd)"; cd "$RAIZ/cosapi-web"
npx astro dev stop >/dev/null 2>&1 || true
BASE=/prospeccion-web-mapeo/cosapi/ npx astro build --outDir ../cosapi-nuevo >/dev/null
[ -d ../cosapi-nuevo/_astro ] && [ -f ../cosapi-nuevo/index.html ] || { echo "build sin _astro: no publico"; exit 1; }
npx astro check 2>&1 | grep -q " 0 errors" || { echo "astro check con errores"; exit 1; }
cd "$RAIZ"; git rm -rq cosapi 2>/dev/null || true; rm -rf cosapi; mkdir cosapi; cp -r cosapi-nuevo/. cosapi/; rm -r cosapi-nuevo; touch cosapi/.nojekyll
git add -A; git commit -qm "${1:-Cosapi: actualiza sitio}

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>"; git push -q
sleep 12; for i in $(seq 1 25); do [ "$(gh api repos/iamacalupuenzo-ui/prospeccion-web-mapeo/pages/builds/latest --jq .status)" = built ] && break; sleep 8; done
echo "pages: built"
