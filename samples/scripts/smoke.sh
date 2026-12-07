#!/usr/bin/env bash
set -euo pipefail
url="${1:?Pass the HTTPS site URL}"
[[ "$url" == https://* ]] || { echo 'HTTPS required' >&2; exit 1; }
headers="$(mktemp)"; body="$(mktemp)"; trap 'rm -f "$headers" "$body"' EXIT
curl --fail --silent --show-error --retry 5 --retry-delay 5 --retry-all-errors -D "$headers" -o "$body" "${url%/}/"
grep -q '<title>AWS Blueprint' "$body"
for h in 'content-security-policy:' 'x-content-type-options: nosniff' 'referrer-policy: no-referrer' 'strict-transport-security:'; do
  grep -iq "$h" "$headers" || { echo "Missing header: $h" >&2; exit 1; }
done
grep -iq "frame-ancestors 'none'" "$headers"
for path in js/app.js css/styles.css design/system/tokens.css js/vendor/js-yaml.min.js lessons/aws-hierarchy.js lessons-es/aws-hierarchy.js fonts/ibm-plex-sans-latin-400-normal.woff2; do
  curl --fail --silent --show-error --retry 3 -o /dev/null "${url%/}/$path"
done
echo "Smoke check passed: $url"
