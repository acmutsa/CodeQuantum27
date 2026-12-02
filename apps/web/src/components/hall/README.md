# Keeper's Hall

Admin home at `/hall`, built from the Figma file "CodeQuantum 27 – Schedule", page "Admin" (frames "Admin / Mobile — 1 Hall", "Admin / Desktop — Hall", "Admin / Mobile — 11 Not a Keeper"). It works alongside the HackKit admin (`/admin/*`), which is not changed: the Hall only links into it. Written by Tri Nguyen.

Spec: `docs/superpowers/specs/2026-12-02-keepers-hall-design.md`. Plan: `docs/superpowers/plans/2026-12-02-keepers-hall.md`.

## Routes

| Route | File | Shows |
|---|---|---|
| `/hall` | `app/hall/page.tsx` | Keeper's Hall home (admins) |
| `/hall` | `app/hall/layout.tsx` → `NotKeeper.tsx` | "This hall is for Keepers" (signed in, not admin) |

Where each Hall button goes (all hrefs live in `HALL_ROUTES` / `HALL_LINKS` in `content.ts`):

| Button | Goes to |
|---|---|
| Hall | `/hall` |
| Scan passes (sidebar), Scan (phone) | `/admin/check-in` |
| Manual check-in, Hackers | `/admin/users` |
| Points | `/hall#top-questers` |
| Events | `/admin/events` |
| Keepers | `/admin/roles` |
| Classic admin | `/admin` |
| Back to site, logo | `/` |
| Sign out (sidebar) | Clerk sign out → `/` |
| Not a Keeper: Back to my pass | `/pass` |
| Not a Keeper: Switch account | Clerk sign out → `/sign-in` |

The storybook nav (`components/storybook/StoryNav.tsx`) shows admins a "Keeper's Hall" button (`/hall`) instead of "Hacker Pass" / "Apply now". Admins who also registered keep their class card in the phone menu, with an extra "My Hacker Pass" row.

## Guard

- `middleware.ts` keeps `/hall` sign-in only (it is not in `publicRoutes`).
- `app/hall/layout.tsx` calls `currentKeeper()` (`load.ts`): signed out → `/sign-in`, then `getUser` + `isUserAdmin` (role has the ADMIN permission). Non-admins see `NotKeeper` instead of the page.
- Every page calls `currentKeeper()` again and renders nothing without a keeper, because pages render alongside the layout. `getKeeper` is wrapped in React `cache`, so the layout, page and StoryNav share one read.
- Client components (`HallNav.tsx`) get no user data. The frame only gets display strings (name, role name, photo URL), never Clerk IDs.

## Where things live

- `load.ts` (server only): `getKeeper` / `currentKeeper` (the guard), `loadHall` (everything the home page shows).
- `hall.ts`: pure Hall summary (live event, stats, recent activity), unit tested in `hall.test.ts`. Data comes from `packages/db/functions/hall.ts`, the same events as `/schedule` (`buildHackDay`) and the same points as the pass (`components/pass/points.ts`).
- `HallFrame.tsx`: phone top bar and desktop sidebar with the keeper card. `HallNav.tsx`: sidebar links and the phone bottom nav (marks the current page). `NotKeeper.tsx`: the not-admin screen.
- All copy and links are in `content.ts`.

## Phases left

- Restyled scanner in the Hall (today Scan opens `/admin/check-in`).
- Points ledger and awarding points.
- Keeper access management in the Hall (today Keepers opens `/admin/roles`).
