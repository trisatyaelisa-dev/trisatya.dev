---
title: 'The 415 MB layer that would not download'
description: 'A routine deploy hung for an hour. The cause was half network, half my Dockerfile, and one of my fixes turned out not to be the fix at all.'
pubDate: '2026-12-01'
tags: ['incident', 'docker', 'cdn', 'github-actions']
---

I added four small plugins to workbench, my MCP tool server, and pushed. The
build went green, the deploy job started, and then nothing happened for half an
hour. The old container kept serving, so nobody noticed but me.

## What the logs said

The GitHub Actions job died first:

```
[deploy] target:  73d3416…
 web Pulling
Read from remote host …: Connection reset by peer
client_loop: send disconnect: Broken pipe
```

On the server, `deploy.sh` was still running, orphaned, stuck inside
`docker compose pull -q`. The quiet flag meant minutes of silence on the SSH
session, and something along the way decided an idle session was a dead one.

The pull itself was crawling: 6 to 20 KB/s on a single connection to the
registry CDN. A plain `curl` of the same blob, on the same machine, at the same
minute, sometimes did 7 MB/s.

## Not the network, not exactly

The interesting part was in the CDN's own response headers:

| Layer | `x-cache` | speed |
|---|---|---|
| Chromium, 415 MB | `MISS, MISS` via `IAD`, then `SIN` | stalls |
| another layer, 84 MB | `MISS, HIT`, `age: 116` | 4.3 MB/s |

Fastly lists the shield first and the edge second. So the VPS talks to an edge
in Singapore; when the object is not cached there, Singapore asks a shield in
Ashburn, Virginia, which asks GitHub's storage. That trans-Pacific miss path
was slow that night. Cached objects were fine.

And the Chromium layer was always a miss, because of my Dockerfile:

```dockerfile
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages/plugins ./plugins
RUN npx playwright install --with-deps chromium
```

Docker's cache is a chain: once a step changes, every step after it is rebuilt.
Adding a plugin changed the `plugins` layer, so Chromium was reinstalled, got a
new digest, and every deploy had to fetch a brand-new 415 MB object that no
cache anywhere had seen. Two weeks earlier the same thing happened on every
deploy too; the miss path was simply fast then.

## The fix that worked

Move the heavy, rarely-changing steps above the app code:

```dockerfile
FROM node:26-bookworm-slim
RUN npm install -g tsx
COPY --from=builder /app/node_modules/playwright/package.json /tmp/pw.json
RUN npx -y "playwright@$(node -p "require('/tmp/pw.json').version")" \
      install --with-deps chromium
# app code and plugins only after this point
```

Only Playwright's `package.json` reaches that step, so the layer keeps its
digest until the Playwright version changes. I also pruned dev dependencies
(node_modules went from 357 MB to 179 MB) and made PulseAudio optional.

The next two builds produced identical 18-layer images, and a deploy after a
plugin change took about a minute: only the small layers moved.

## The fix that did not

While waiting, I tried to "warm" the CDN by fetching the cold layer in 10 MiB
range requests from the VPS. Chunks started completing, the deploy went
through, and I happily called it a cache-warming trick.

Then I checked. Range requests were still `MISS, MISS`; only a full download
showed `MISS, HIT`. Fastly caches range requests only when the service owner
turns on Segmented Caching, and GitHub's evidently does not. What really
happened is duller: the slow path recovered around midnight, which my own
retry log shows as chunks going from fourteen attempts to one.

## What changed for good

- The deploy script bounds each pull with a timeout and one retry, and skips
  the pull entirely when the image is already on disk.
- The SSH session to the server sends keepalives.
- Only a Node or Playwright upgrade rebuilds the Chromium layer now, so only
  those deploys can meet a cold CDN path again.
- I write down what I measured before I write down what I think it means.
