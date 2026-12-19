# Hacker Pass

Login-only Hacker Pass, built from the Figma file "CodeQuantum 27 – Schedule", pages "Cards" (the card) and "Hackers" (tabs, menu, flow), restyled to the dusk sky of page 537:18 "Signed in · Dusk v2" (file `9oqlic9CAVJ4uHbB8vb1C1`). Written by Tri Nguyen.

## Routes

| Route | File | Shows |
|---|---|---|
| `/pass` | `app/pass/(tabs)/page.tsx` | Card with QR (locked until RSVP), stats, live/next event, Quest Log preview. `?welcome=1` adds the one-time welcome (from RegisterForm), `?rsvp=1` the RSVP sheet. |
| `/pass/quests` | `app/pass/(tabs)/quests/page.tsx` | Every schedule event by part of day, `?type=all\|workshop\|meal\|event` |
| `/pass/leaderboard` | `app/pass/(tabs)/leaderboard/page.tsx` | Orders race (total points per class), top 10 by @tag, your row pinned |
| `/pass/points` | `app/pass/(tabs)/points/page.tsx` | Every point and why |
| `/dash`, `/dash/*` | `next.config.mjs` | 307 redirect to `/pass` |
| `/rsvp` | `next.config.mjs` | 307 redirect to `/pass?rsvp=1` |

All four share `app/pass/(tabs)/layout.tsx`: it runs `requirePass` (signed out → `/sign-in`, not registered → `/register`), draws `StoryNav`, the tab bar (`PassTabs.tsx`) and the backdrop (`PassBackdrop.tsx`). `middleware.ts` also keeps `/pass/*` sign-in only (not in `publicRoutes`). `app/pass/(tabs)/loading.tsx` shows a skeleton the moment a tab is clicked and lets Next prefetch each tab's shell; `loadPass` sends its three reads in one round trip.

Flow: Apply now → `/register` → `/pass?welcome=1` → RSVP (`/pass?rsvp=1`) to unlock the QR. No approval. The nav button says "Hacker Pass" once registered, and the phone ☰ menu shows a class card with Quest Log and Leaderboard shortcuts plus Sign out (`StoryNav.tsx`, `StoryNavMenu.tsx`).

## Where things live

-   `load.ts` (server only): `loadPass` (hacker, class, quests, points; one read per request via `cache`), `requirePass` (the guard), `getBoard` (leaderboard, cached 30 s).
-   `points.ts`: all point math, pure and unit tested (`points.test.ts`).
-   `QuestScroll.tsx` is the card, `ClassPanel.tsx` the panel next to it, `QuestList.tsx` the quest rows, `PassQr.tsx` the QR dialog and PNG download. `Sheet.tsx` is the bottom sheet shared by `WelcomeSheet.tsx` and `RsvpSheet.tsx`.
-   Class copy, colors and art are in `classes.ts`. Static text is in `content.ts`. Tab icons are in `icons.tsx`.
-   Card art is in `apps/web/public/img/pass`. Peaks, clouds and dragons are shared from `apps/web/public/img/schedule`.

## Look

Same Dusk v2 look as the landing page, so signing in does not change the sky.

-   Page: `from-cq-dusk-1 via-cq-dusk-2 to-cq-dusk-4` with cream text. Tab bars use `bg-cq-night` (`#2E2B4C`, a new token in `tailwind.config.js`, one step darker than the sky) with rolegold borders. Cards are `cq-dusk-7` with rolegold borders; one parchment card per screen (live event, QR card, how to earn) is `#FFF9EC` with dusk ink. Titles use Metamorphous, names and ranks Gotisch, numbers rolegold.
-   Backdrop: the landing meadow (`SCROLL_ART.meadow`) pinned to the bottom, plus the class dragon. The old peaks and cloud images are gone.
-   The pass card reuses the About scroll from the landing page: `QuestScroll.tsx` draws `SCROLL_ART.rollTop`, `parchment` and `rollBottom` (`components/storybook/assets.ts`, same as `landing/AboutSection.tsx`). The parchment stretches to fit the content; there is no unroll animation. The old `scroll-top/middle/bottom` images were deleted.
-   Class art: the v4 crests (316 px) and wax seals (296 px) in `public/img/pass`, referenced from `classes.ts`. The Keeper's Hall emblem is `public/img/hall/keeper-emblem.webp`.
-   `classes.ts` has a `bar` color per class: a lighter version of `accent` for the Orders race bars on the leaderboard, because the deep accents sink into the dark card.
-   Page titles use `ChapterHeading` with `dusk` and `as="h1"` (default is `h2`, as on the landing page), so each tab has one h1.
-   QR: `#3E3A63` modules on `#FFF9EC` (`PassQr.tsx`; the saved PNG border uses the same cream). It is dark on light on purpose: scanners need dark modules on a light background, so the QR never sits straight on dusk and nothing overlaps it. The full-screen dialog is a dusk panel with the QR on a parchment card.

## RSVP

The pass works right after registering, but the check-in QR stays locked until the hacker RSVPs. Quests, Leaderboard and Points stay open. Spec: `docs/superpowers/specs/2026-12-02-pass-rsvp-design.md`.

| State | When | Card (`RsvpLock.tsx`) | `?rsvp=1` sheet (`RsvpSheet.tsx`) |
|---|---|---|---|
| `going` | `userCommonData.isRSVPed` | QR as before, plus a quiet cancel link until check-in (`RsvpCancel.tsx`) | "You're going!" + See my QR |
| `open` | not RSVP'd, RSVPs on, taken < limit | "RSVP to get your QR" + RSVP now | Spots bar, two checkboxes, Confirm |
| `full` | taken ≥ limit | "The venue is full" + Discord for walk-ins | same message |
| `closed` | RSVPs turned off | "RSVPs are closed" + Discord for walk-ins | same message |

-   `rsvp.ts` picks the state (pure, `rsvp.test.ts`); `load.ts` `loadRsvp` reads it for the Pass tab only. A banner sits above the stats and the phone ☰ menu says "RSVP to unlock your QR" while locked. The welcome sheet's button opens `?rsvp=1` when not RSVP'd yet.
-   Server rules (`actions/rsvp.ts` `setMyRsvp`): signed in and registered; no cancelling after check-in; confirming is refused when RSVPs are off, and the limit check and the save are one `UPDATE … WHERE (count) < limit`, so the last spot can't be taken twice. It revalidates `/pass`.
-   The server only creates the QR payload when the state is `going`; a locked pass never sends a QR to the browser (card, Show QR and Save pass are all hidden).
-   Admin toggles: `/admin/toggles/registration` turns RSVPs on or off and sets the limit (Redis `config:registration:allowRSVPs` / `maxRSVPs`, default `rsvpDefaultLimit` in `packages/config/hackkit.config.ts`). The admin home counts RSVPs.
-   Door: if a hacker somehow reaches check-in without an RSVP, the check-in scanner (`components/admin/scanner/CheckinScanner.tsx`) shows "Is not RSVP'd" with a "Check In Anyways" button.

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
