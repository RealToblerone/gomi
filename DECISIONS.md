# Architectural Decisions

## 2026-11-30: Monorepo with pnpm + Turborepo
**Context:** Need to share types/config between frontend and server
**Options:** Separate repos / Single repo with workspaces / Nx
**Decision:** pnpm workspaces + Turborepo
**Consequences:** Single CI pipeline, shared tooling, easier refactoring
**Reversibility:** Easy

## 2026-11-30: Hash Router for GitHub Pages
**Context:** GitHub Pages cannot do server-side rewrites
**Options:** Hash router / 404.html SPA fallback / Cloudflare Workers
**Decision:** Hash router (`react-router-dom` with `HashRouter`)
**Consequences:** URLs have `#/`, but works reliably on Pages
**Reversibility:** Hard (requires hosting change)

## 2026-11-30: Two-Layer Auth (Gate + Identity)
**Context:** School networks may block Supabase; need shared access + optional identity
**Options:** Supabase only / Shared password only / Two layers
**Decision:** Layer 1 = shared password (Argon2id, 5-attempt lockout), Layer 2 = display name + PIN (optional)
**Consequences:** Gate works offline, identity enables sync/features
**Reversibility:** Medium

## 2026-11-30: Epoxy/Wisp as Primary Transport
**Context:** Latency is first-class feature; fetch-based Bare too slow
**Options:** Bare fetch / Bare HTTP/2 / Epoxy/Wisp / WebTransport
**Decision:** Epoxy TLS (WASM in SW) over Wisp WebSocket as rung 1
**Consequences:** TLS terminates in SW, no per-request server round-trip
**Reversibility:** Hard (core architecture)

## 2026-11-30: Passthrough Domain List
**Context:** Gaming/streaming sites break with HTML rewriting
**Options:** Heuristic detection / Static list / User toggle
**Decision:** Static `passthrough.json` seeded with known domains, per-domain toggle persisted
**Consequences:** No rewrite = no cookie rewriting = logins work
**Reversibility:** Easy

## 2026-11-30: Cookie Sync via Encrypted IndexedDB
**Context:** Proxied logins must persist across devices
**Options:** Server-side jar / Client-side encrypted / No sync
**Decision:** IndexedDB jar, 60s debounce, encrypt with gate-session key, upsert to `cookie_vault`
**Consequences:** Logins restore on new device, 200KB cap
**Reversibility:** Medium

## 2026-11-30: Self-Hosted Emulator Cores
**Context:** CDN cores blocked on school networks
**Options:** CDN / Self-hosted / Both with fallback
**Decision:** Self-hosted in `/public/cores`, ROM source URL per console, manual paste fallback
**Consequences:** Larger repo, but works offline/blocked
**Reversibility:** Easy

## 2026-11-30: Design Tokens as CSS Variables
**Context:** Need consistent theming, light/dark, no hardcoded values
**Options:** Tailwind config / CSS Modules / CSS Variables
**Decision:** CSS variables in `tokens.css`, imported by `globals.css`, Tailwind reads via `var()`
**Consequences:** Single source of truth, easy theming, no build-time coupling
**Reversibility:** Easy
