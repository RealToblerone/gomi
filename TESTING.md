# Testing Procedure

Numbered, copy-paste, no jargon. Run in order.

## 1. Landing Page Load
**Action:** Open the deployed URL (or `http://localhost:5173`)
**Success:** Page renders in < 1.2s on throttled 3G (DevTools Network tab). Title shows "Gomi — down the chute". Chute-mouth favicon visible. No console errors.
**Failure:** Check network waterfall for blocking resources. Verify service worker registered in Application tab.

## 2. Self-Test
**Action:** Navigate to `/selftest` (or `#/selftest` on Pages)
**Success:** Every row shows PASS or SKIP with explanation. No FAIL rows. Copy Report button works.
**Failure:** Run individual failing probes manually. Check `/diag` for details.

## 3. Proxy — Discord Login Persistence
**Action:** Go to `/proxy`. Enter `https://discord.com`. Log in. Reload page.
**Success:** Discord loads, login succeeds, reload keeps you logged in (no re-auth).
**Failure:** Check `/diag` → Transport. Verify passthrough mode auto-selected for discord.com. Check cookie vault in IndexedDB.

## 4. Arcade — Game Save Persistence
**Action:** Go to `/games`. Launch any game. Play for 30 seconds. Reload page.
**Success:** Game loads, progress saved to localStorage, reload restores save slot.
**Failure:** Check localStorage for `gomi-saves`. Verify game manifest has `saveSlots > 0`.

## 5. Movies — Provider Auto-Failover
**Action:** Go to `/movies`. Open a movie page. It should play within 5s. In `/diag`, force a provider failure.
**Success:** Movie plays. Forced failure triggers auto-advance to next provider without user action.
**Failure:** Check provider chain in movie manifest. Verify `onerror` handler with 3s timeout.

## 6. Panic Key
**Action:** On any proxied page (e.g., `/proxy` with discord.com loaded), press `Escape`.
**Success:** Tab navigates to `about:blank`. Press `Escape` again — returns to proxied page.
**Failure:** Check `window.name` stores encoded URL. Verify `beforeunload` guard only active during proxy session.

## 7. Cross-Device Cookie Sync
**Action:** Sign in on Device A (proxy discord.com, log in). Sign in on Device B with same gate password.
**Success:** Device B loads discord.com through proxy — already logged in.
**Failure:** Check `cookie_vault` table in Supabase. Verify 60s debounce + encryption. Check IndexedDB on Device B.

## 8. Node Failover
**Action:** In `/admin` (or `/diag`), kill the active Wisp node. Navigate to a new proxied page.
**Success:** Next navigation loads using failover node (no visible error, < 10s delay).
**Failure:** Check `/diag` → Transport shows new active node. Verify boot probe picked top 3.

## 9. Gate Lockout
**Action:** Go to `/gate`. Enter wrong password 6 times.
**Success:** Lockout message appears with countdown timer (10 minutes). Correct password still rejected until timer expires.
**Failure:** Check `gate` table in Supabase. Verify `attempts` counter and `locked_until` timestamp.

## 10. Lighthouse Audit
**Action:** Run Lighthouse (Desktop) on landing page, `/games`, `/proxy`, `/settings`.
**Success:** Accessibility ≥ 95, Performance ≥ 85 on desktop. No failing audits for contrast, focus, ARIA.
**Failure:** Fix reported issues (color contrast, focus indicators, alt text, heading order).

---

## Additional Checks

- **Mobile:** Test at 390px width — dock collapses to sheet, rail becomes drawer, address bar thumb-reachable
- **Reduced Motion:** Enable `prefers-reduced-motion` — all animations disabled
- **Light Theme:** Toggle in `/settings` — not an inversion, proper light palette
- **Offline:** Open `portal.html` from `file://` — shell renders, shows "direct mode only" notice
