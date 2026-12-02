# Hacker Pass

Login-only Hacker Pass, built from the Figma file "CodeQuantum 27 – Schedule", pages "Cards" (the card) and "Hackers" (tabs, menu, flow). Written by Tri Nguyen.

## Routes

| Route | File | Shows |
|---|---|---|
| `/pass` | `app/pass/(tabs)/page.tsx` | Card with QR, stats, live/next event, Quest Log preview. `?welcome=1` adds the one-time welcome (from RegisterForm). |
| `/pass/quests` | `app/pass/(tabs)/quests/page.tsx` | Every schedule event by part of day, `?type=all\|workshop\|meal\|event` |
| `/pass/leaderboard` | `app/pass/(tabs)/leaderboard/page.tsx` | Orders race (total points per class), top 10 by @tag, your row pinned |
| `/pass/points` | `app/pass/(tabs)/points/page.tsx` | Every point and why |
| `/dash`, `/dash/*` | `next.config.mjs` | 307 redirect to `/pass` |

All four share `app/pass/(tabs)/layout.tsx`: it runs `requirePass` (signed out → `/sign-in`, not registered → `/register`), draws `StoryNav`, the tab bar (`PassTabs.tsx`) and the backdrop. `middleware.ts` also keeps `/pass/*` sign-in only (not in `publicRoutes`). `app/pass/(tabs)/loading.tsx` shows a skeleton the moment a tab is clicked and lets Next prefetch each tab's shell; `loadPass` sends its three reads in one round trip.

Flow: Apply now → `/register` → `/pass?welcome=1`. No approval, no RSVP. The nav button says "Hacker Pass" once registered, and the phone ☰ menu shows a class card with Quest Log and Leaderboard shortcuts plus Sign out (`StoryNav.tsx`, `StoryNavMenu.tsx`).

## Where things live

-   `load.ts` (server only): `loadPass` (hacker, class, quests, points; one read per request via `cache`), `requirePass` (the guard), `getBoard` (leaderboard, cached 30 s).
-   `points.ts`: all point math, pure and unit tested (`points.test.ts`).
-   `QuestScroll.tsx` is the card, `ClassPanel.tsx` the panel next to it, `QuestList.tsx` the quest rows, `PassQr.tsx` the QR dialog and PNG download.
-   Class copy, colors and art are in `classes.ts`. Static text is in `content.ts`. Tab icons are in `icons.tsx`.
-   Card art is in `apps/web/public/img/pass`. Peaks, clouds and dragons are shared from `apps/web/public/img/schedule`.

## Points (nothing stored)

Points are added up on every read, never saved: each row in `scans` (one per hacker per event, added by the admin scanner) earns its event type's value, plus 100 when `userCommonData.checkinTimestamp` is set.

| Type | Points |
|---|---|
| Workshop, Ceremony | 50 |
| Social, Other (and unknown types) | 25 |
| Meal | 0 (shown as "Meal") |
| Door check-in | 100 |

Change values in `POINTS_BY_TYPE` / `CHECKIN_POINTS` (`points.ts`). Each event counts once. Bonuses and corrections are not supported yet; a future `point_adjustments` table would be added to the same sums. To investigate a total, open the hacker's Points tab: it lists exactly the rows the total is built from.

## Leaderboard privacy

The board only exposes rank, @tag, class and points. Hackers with "searchable" off in `/settings` show as "Hidden hacker". Clerk IDs stay on the server (`Board.positions`); rows are never keyed by them.

## Classes

A hacker's class is `hackerData.group`: 0 Knight, 1 Wizard, 2 Archer, the same order as `groups` in `packages/config/hackkit.config.ts`. Registration hands them out in turn.

## Quests

Quests are the same events as `/schedule` (`buildHackDay`: hidden removed, sorted, max 10). Status: Done (scanned), Live now, Missed (ended, not scanned), Coming up. Until events exist in `/admin/events`, the tabs show an empty state.

## Sizes

The card is at most 366 px wide and uses `cqw` units so the art and content shrink together. Desktop layout starts at 1024 px (`lg`). Phones keep 112 px of bottom padding for the fixed tab bar.
