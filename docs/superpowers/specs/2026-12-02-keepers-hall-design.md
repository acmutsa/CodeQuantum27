# Keeper's Hall (admin home) — Phase 1 design

Approved by Tri on 2026-12-02. Figma: file `9oqlic9CAVJ4uHbB8vb1C1`, page **Admin** (326:2): "Admin / Mobile — 1 Hall" (327:2), "Admin / Desktop — Hall" (331:2), "Admin / Mobile — 11 Not a Keeper" (330:427). Reference screenshots for implementers: `.superpowers/sdd/hall-ref/{hall,desk,notkeeper}.png`.

## Scope

Phase 1 only: the admin flow, the Hall frame and the Hall home page. **Read-only, no database changes.** The existing HackKit admin (`/admin/*`, its layout, sidebar and pages) is **not changed or deleted**; the Hall links into it for every tool. Later phases (restyled scanner, points ledger, keeper access) are out of scope.

## Flow and routes

| URL | Who | What |
|---|---|---|
| `/hall` | admins (`isUserAdmin`, role permission ADMIN) | Keeper's Hall home |
| `/hall` | signed in, not admin | "This hall is for Keepers" screen (Figma 11) |
| `/hall` | signed out | middleware sends to sign-in (not in `publicRoutes`) |
| `/admin/*` | admins | unchanged HackKit admin, linked from the Hall |

- Top nav (StoryNav): admins see **"Keeper's Hall"** → `/hall` instead of "Hacker Pass"/"Apply now". If the admin is also a registered hacker, the phone ☰ menu keeps their class card and adds a **"My Hacker Pass"** link; Sign out stays.
- Back to the regular site: the Hall's logo goes to `/`; the desktop sidebar footer has "Back to site" and Sign out (→ `/`).
- Every Hall page re-checks admin on the server (layout guard). Hiding links is never the protection.

## Frame

- **Phone:** top bar (crest + "CodeQuantum" → `/`, gold-outlined "Keeper" pill), parchment page, fixed bottom nav: Hall (`/hall`), Hackers (`/admin/users`), **Scan** (raised round gold button → `/admin/check-in`), Points (`/hall#top-questers`), Keepers (`/admin/roles`). `aria-current` on the active item.
- **Desktop (lg+):** plum sidebar 264px: crest + "CodeQuantum" + "KEEPER'S HALL"; items Hall, Scan passes (`/admin/check-in`), Manual check-in (`/admin/users`), Hackers (`/admin/users`), Points (`/hall#top-questers`), Events (`/admin/events`), Keepers (`/admin/roles`), then "Classic admin" (`/admin`) and "Back to site" (`/`); footer card with the keeper's photo/initial, name, role name, and a sign-out icon button.

## Hall page (`/hall`)

Kicker "Sat · Feb 20, 2027 · Quest day", h1 "Welcome back, {firstName}". Desktop header also has a search form (GET to `/admin/users`, field `search` only if that page reads it; otherwise just a link) and an "Open scanner" button (`/admin/check-in`).

1. **Live event card** (plum): the quest-day event that is live now, else the next one (same events as `/schedule` and the pass: `buildHackDay`). "LIVE NOW" pill only when live (else "UP NEXT"), location, title, "{start – end} · {+N points per check-in | Meal}", "{n} checked in" (scans for that event), progress bar only if a meaningful max exists (no capacity field: show the bar as share of all hackers), button "Scan for this event" → `/admin/scanner/{eventId}`. No event left: a short "No more events today" card.
2. **Stats** (4 cards): Checked in (`n` of `total` hackers, green bar), Points given (sum of all hackers' points, "all events"), Workshops (`finished / total` quest-day workshops, "finished"), Meals served (scans on Meal events, note "meals scanned").
3. **Quick actions** (phone list, desktop hidden or compact): Manual check-in → `/admin/users` ("Search by name, email or @handle"), Grant keeper access → `/admin/roles` ("Make a teammate an admin or volunteer"), Events → `/admin/events` ("Times, rooms and points per event"). (Award points is Phase 3 — omitted.)
4. **Recent check-ins** (phone: 3 rows + "See all" → desktop table anchor; desktop: "Live check-ins" table, up to 8): crest of the hacker's class, name, email (desktop only), event (or "Door check-in"), time, points label (`+50`, `+100`, "Meal"). No "Scanned by" column (not stored yet). "Export CSV" → `/api/admin/export`.
5. **Top questers** (id `top-questers`): top 4 by points with real names and class crest, crown for #1.

Points use the same rules as the pass (`components/pass/points.ts`: check-in 100, scans by event type).

## Security / privacy

Admin-only pages may show names and emails. Data is loaded in server components behind the layout guard; client components get only display strings. Nothing is cached across users except the existing 30 s board.

## Testing

Vitest for the pure Hall summary; tsc; Chrome: admin sees Keeper's Hall button → `/hall`, phone + desktop frames, links open existing `/admin` pages, non-admin sees the Keepers screen, back to site and sign out work, no console errors.
