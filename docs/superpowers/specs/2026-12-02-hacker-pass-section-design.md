# Hacker Pass section — design

Date: 2026-12-02 · Branch: `tri-hero` · Figma: file `9oqlic9CAVJ4uHbB8vb1C1`, page **Hackers** (`333:2`), flow row "How a hacker gets to their pass".

## Goal

Turn the existing tri-card pass (`/pass`) into a signed-in section with four tabs, reached from the site nav, as drawn in the Figma flow. Hacker flow is **Register → Hacker Pass**: no approval, no RSVP.

## Routes

| Route | Tab | Content |
|---|---|---|
| `/pass` | Pass | Quest scroll card with QR, stats row (points, rank, quests done), "Live now" card, Quest Log preview. `?welcome=1` shows the one-time welcome sheet. |
| `/pass/quests` | Quests | Every schedule event grouped Morning / Afternoon / Evening, filter chips (All, Workshops, Meals, Events) via `?type=` |
| `/pass/leaderboard` | Ranks | Orders race (class totals), top 10 by @tag with class crest, your own row pinned |
| `/pass/points` | Points | Every point earned and why, newest first, with the total |
| `/dash`, `/dash/*` | — | Temporary (307) redirect to `/pass` in `next.config.mjs`, so it can be undone without browsers caching it |
| `/register` | — | The form's success goes to `/pass?welcome=1` (welcome sheet); already-registered visitors go to `/pass` (no welcome) |

`app/pass/layout.tsx` runs the guards once for all tabs (signed out → `/sign-in`, not registered → `/register`), renders `StoryNav` and the tab bar (bottom bar on phones, row under the nav on desktop) and the page backdrop. Each tab is a server component page.

## Nav (`StoryNav`, every page)

- Desktop CTA: **Apply now** (signed out) → **Hacker Pass** → `/pass` (registered).
- Phone ☰ menu, registered: class card on top (crest, order name, "First Last · N points") with two shortcuts: **Quest Log** ("X of Y done") and **Leaderboard** ("See the Orders race"). Then the same site links, the **Hacker Pass** button, and **Sign out** (Clerk `SignOutButton`, redirect `/`).
- Tapping ☰ only opens the menu; leaving the pass happens by tapping a regular link. ✕ just closes.
- The menu card reads only this hacker's own scans (cheap). Rank is not shown there because it needs every hacker's points.
- `components/pass/PassNav.tsx` is removed.

## Points (no database change)

Points are computed on read, never stored:

| Source (existing table) | Points |
|---|---|
| `scans` row (one per hacker per event) | by the event's `type`: Workshop 50, Ceremony 50, Social 25, Other 25, Meal 0 |
| `userCommonData.checkinTimestamp` set | 100 (door check-in) |

- Values live in one map in `components/pass/points.ts`. Each event counts once (`scans.count` is ignored for points).
- Meal rows show the label "Meal" instead of "+0".
- Bonuses/corrections (Figma "+50 bonus", "−25 correction") are out of scope. Later: a `point_adjustments` table added to the same sum, with the admin page.

## Quests

- Same events as `/schedule`: `buildHackDay(getAllEvents())` (hidden removed, sorted, max 10).
- Each row: title, type label, time range, location, points label, status.
- Status (pure function of now, event times, scan): **Done** (scanned), **Live now** (now within start–end, not scanned), **Missed** (ended, not scanned), **Upcoming**.
- No events yet → an empty state ("Quests appear once the schedule is posted"). The old Figma placeholder rows are dropped: with statuses and points they would show quests the hacker never did.

## Leaderboard

- New db function `getPointsBoard()` in `packages/db/functions`: one query for every registered hacker (`hackerTag`, `group`, `isSearchable`, `checkinTimestamp`) plus all scans with their event type. Ranking is done in `points.ts`.
- Orders race: **total** points per class (Knight, Wizard, Archer by `hackerData.group`).
- Hacker IDs never reach the browser: the cached board keeps a private `positions` map (Clerk ID → row index) used on the server to find the viewer's row; rendered rows carry only rank, @tag, class and points.
- Top 10 by points (ties share a rank, ordered by @tag). Non-searchable hackers show as "Hidden hacker". Only @tag, class and points are exposed: no names, emails or IDs.
- The viewer's own row is pinned under the list when outside the top 10.
- The board is cached on the server for 30 seconds (shared by everyone) to keep Turso row reads low; a hacker's own points and quests on the other tabs stay live.
- Expected size: about 200 hackers, at most ~2,000 scan rows, so one board read is ~2,200 rows.

## Units

| File | Purpose |
|---|---|
| `components/pass/points.ts` (+ test) | Point values, quest status, quest rows, per-hacker totals, ranking, Orders race. Pure, no I/O. |
| `packages/db/functions/points.ts` | `getPointsBoard()` query |
| `components/pass/load.ts` | `getPassData(userId)`: hacker, class, events, scans; shared by layout and tabs (`cache()` so one request reads once) |
| `components/pass/PassTabs.tsx` | Tab bar (client only for active-tab highlighting via `usePathname`) |
| `components/pass/WelcomeSheet.tsx` | One-time welcome, closes by removing `?welcome` |
| Tab pages under `app/pass/` | Thin: load data, render existing/new pieces |
| `StoryNav` / `StoryNavMenu` | CTA label and menu card |

## Security

- Guards run on the server in the layout and again in each page's data loader (`auth()`); middleware keeps `/pass` out of public routes.
- QR payload unchanged (`createQRpayload`), so the admin scanner keeps working.
- The leaderboard query selects only the columns it needs.

## Testing

- Vitest for `points.ts`: values per type, check-in, once per event, statuses at boundaries, ranking ties, hidden hackers, Orders race totals.
- `tsc`, lint, `next build`.
- Visual check in Chrome at 390 and 1440 wide against the Figma Hackers page.

## Not touched

- Untracked `app/pass/preview/` (not ours); only its imports are updated if a change breaks it.
- Admin page, point adjustments, RSVP removal in other pages.
