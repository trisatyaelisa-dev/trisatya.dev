#!/usr/bin/env bash
# Prints the allow lines for nginx/00-cloudflare-only.conf from Cloudflare's
# published ranges, so a refresh is a diff you can review:
#   scripts/cloudflare-ips.sh | diff - <(grep '^allow' nginx/00-cloudflare-only.conf | grep -v -e 127.0.0.1 -e '::1')
set -euo pipefail
for v in 4 6; do
  curl -fsS "https://www.cloudflare.com/ips-v$v" | sed 's/^/allow /; s/$/;/'
  echo
done | grep .
