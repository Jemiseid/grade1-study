#!/usr/bin/env bash
# Publish this folder to Netlify production (https://technology-study.netlify.app).
# Needs NETLIFY_AUTH_TOKEN in the environment.
set -euo pipefail
cd "$(dirname "$0")"

SITE_ID="9078ea12-7432-4855-b890-d898a14c77b1"
: "${NETLIFY_AUTH_TOKEN:?NETLIFY_AUTH_TOKEN is not set}"

TMP_ZIP="$(mktemp --suffix=.zip)"
rm -f "$TMP_ZIP"
trap 'rm -f "$TMP_ZIP"' EXIT

zip -qr "$TMP_ZIP" . \
  -x '.git/*' '.github/*' '.netlify/*' 'freebuff-sites-build/*' 'AGENTS.md' 'deploy.sh' '.gitignore'

RESULT="$(curl -sS -f -X POST "https://api.netlify.com/api/v1/sites/$SITE_ID/deploys" \
  -H "Authorization: Bearer $NETLIFY_AUTH_TOKEN" \
  -H "Content-Type: application/zip" \
  --data-binary "@$TMP_ZIP")"

echo "$RESULT" | node -e '
let s = "";
process.stdin.on("data", d => s += d).on("end", () => {
  const j = JSON.parse(s);
  console.log("Deploy id:", j.id);
  console.log("State:", j.state);
  console.log("URL:", j.ssl_url || j.url);
  if (j.state === "error") process.exit(1);
});
'
