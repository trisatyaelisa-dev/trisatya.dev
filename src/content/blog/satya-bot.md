---
title: 'A Telegram bot that borrows its hands'
description: 'satya-bot started as an uptime pager and became a Claude assistant. The design choice I like most: it owns almost no tools, and the ones it borrows are read-only.'
pubDate: '2026-12-01'
tags: ['go', 'claude', 'mcp', 'telegram']
---

satya-bot began with one job: tell me on Telegram when something on this VPS
goes down. It reads the same `status.json` this site reads, compares it with
the last reading, and sends `DOWN keycloak` or `UP keycloak (pulih)` only when
something changes. That part is deliberately boring, and it does not depend on
anything else on the box, so it can still report when the rest is broken.

## Then it learned to talk

`/ask` sends a question to Claude through an Anthropic-compatible endpoint.
Conversations live in SQLite, one row per message, stored exactly as the API
received them, because tool calls and thinking blocks must be sent back
unchanged. A question three hours after the last one starts a fresh
conversation, so yesterday's chat does not ride along on every request.

It reads photos and PDFs, has a slower `/riset` mode that splits a question,
searches from several angles and states how confident it is, and `/usage`
shows what is left of every API quota it depends on.

## It owns almost no tools

The bot is an MCP client of workbench, my tool server. Web search, exchange
rates, a calculator, a forecaster and this VPS's status are workbench plugins,
so Claude Code or any other agent can use them too. The bot itself keeps none.

The catch: workbench also holds my logged-in browser profile and OAuth tokens,
and the bot reads untrusted web pages. A page that says "click send" must not
be able to make it click send. So before any tool runs, the bot asks workbench
for that tool's side-effect label and allows only `read` tools, plus opening,
navigating and closing a browser tab. Clicking, typing, sending email and
deploying are refused before the request ever reaches workbench.

## What I got wrong along the way

- **A timid prompt.** "You have no internet except these tools" made the
  model refuse anything the tools did not cover. Telling it to answer stable
  topics from its own knowledge, and to search for anything that changes,
  fixed most of that.
- **Wikipedia first.** With a Wikipedia tool and a web search tool, the model
  kept picking Wikipedia, and a search failure early in a conversation made it
  avoid search for the rest of it. I removed the Wikipedia tool; the web
  search finds Wikipedia anyway.
- **Trusting a usage API.** The search provider's usage endpoint reported 0
  credits while its dashboard showed 9. The bot now counts its own spend from
  the published rates and labels the provider's number as such.

## What it is not

It runs on the smallest Claude model, because that is what my plan includes.
Better tools make it know more; they do not make it reason like a bigger
model. For hard questions I still open the Claude app.
