# Gomi — down the chute

Unblocked portal for school. Built with UV v3 + Epoxy/Wisp transport ladder.

## Quick Start

```bash
pnpm install
pnpm dev
```

## Architecture

- **Frontend**: `@gomi/web` — Vite + React 18 + TypeScript + Tailwind (GitHub Pages)
- **Server**: `@gomi/server` — Wisp + Epoxy TLS (Fly.io)
- **Auth**: Supabase (Postgres + RLS + Realtime)
- **Proxy**: Ultraviolet v3 service worker + 7-rung transport ladder

## Transport Ladder (Highest → Lowest)

1. Epoxy over Wisp/WebSocket (WASM in SW)
2. libcurl.js over Wisp/WebSocket
3. Epoxy over WebTransport
4. Bare over HTTP/2 streaming
5. Bare over XHR long-poll
6. Public community nodes
7. Direct (no proxy)

## Features

- **Proxy**: Browse any site with passthrough mode for gaming/discord
- **Arcade**: HTML5 games with cloud saves + leaderboards
- **Media**: Movies with provider fallback, music with persistent dock
- **Ports**: Discord/Spotify clones, notepad, code pad (all local)
- **Study**: Pomodoro, grade tracker, SM-2 flashcards
- **Stealth**: Tab cloak, panic key (Escape), beforeunload guard
- **Resilience**: Circuit breakers, mirror failover, self-test

## Deployment

Push to `main` triggers:
- GitHub Pages (primary frontend)
- Cloudflare Pages (mirror 1)
- Netlify (mirror 2)
- Fly.io (Wisp server)
- Cron pings every 10min (keeps nodes warm)
- Cron health-checks public nodes every 15min
- Tag push builds `portal.html` (self-contained offline shell)

## Configuration

Required secrets:
- `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
- `FLY_API_TOKEN`, `FLY_REGION`, `FLY_APP_NAME`
- `CF_PAGES_API_TOKEN`, `CF_ACCOUNT_ID`
- `NETLIFY_AUTH_TOKEN`, `NETLIFY_SITE_ID`

## Copyright

- HTML5 games: redistributed with attribution in manifest (`author`, `source`, `license`)
- ROMs: not bundled, fetched from public archives at runtime
- Media: embedded via third-party providers, never rehosted
- Unknown licenses tagged `license: "unknown"` with source link visible

## License

MIT — see LICENSE file
# Deploy trigger
