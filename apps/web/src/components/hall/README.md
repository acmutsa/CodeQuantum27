# Keeper's Hall (the admin section)

The Hall is the whole `/admin` section: its frame (desktop plum sidebar, phone top bar and bottom nav) wraps every `/admin` page, and its home is `/admin`. Built from the Figma file "CodeQuantum 27 – Schedule", page "Admin" (frames "Admin / Mobile — 1 Hall", "Admin / Desktop — Hall", "Admin / Mobile — 11 Not a Keeper"). The HackKit admin tools (users, events, roles, toggles, scanners) keep their own data loading, server actions and permission checks; only the frame around them changed. `/hall` redirects to `/admin` (307, `next.config.mjs`). Written by Tri Nguyen.

Spec: `docs/superpowers/specs/2026-12-02-keepers-hall-design.md`. Plans: `docs/superpowers/plans/2026-12-02-keepers-hall.md`, `docs/superpowers/plans/2026-12-02-admin-merge.md`.

## Routes

Every route below renders inside `app/admin/layout.tsx` (Hall frame + admin guard). The permission column is the page's own extra check on top of the admin guard.

| Route | File | Shows | Extra permission |
|---|---|---|---|
| `/admin` | `app/admin/page.tsx` | Keeper's Hall home (stats, live event, check-ins, top questers) | none |
| `/admin` (not admin) | `app/admin/layout.tsx` → `NotKeeper.tsx` | "This hall is for Keepers" | n/a |
| `/admin/users` | `app/admin/users/page.tsx` | Hackers table, CSV export | `VIEW_USERS` |
| `/admin/users/[slug]` | `app/admin/users/[slug]/page.tsx` | One hacker (role, ban and more) | `VIEW_USERS` (+ `CHANGE_USER_ROLES`, `BAN_USERS` for those buttons) |
| `/admin/events` | `app/admin/events/page.tsx` | Events table | `VIEW_EVENTS` |
| `/admin/events/new` | `app/admin/events/new/page.tsx` | New event form | `CREATE_EVENTS` |
| `/admin/events/edit/[slug]` | `app/admin/events/edit/[slug]/page.tsx` | Edit event form | `EDIT_EVENTS` |
| `/admin/roles` | `app/admin/roles/page.tsx` | Keeper roles and permissions | `VIEW_ROLES` |
| `/admin/toggles` | `app/admin/toggles/page.tsx` (+ `toggles/layout.tsx`) | Settings home (toggles menu on the left) | `MANAGE_NAVLINKS` |
| `/admin/toggles/landing` | `app/admin/toggles/landing/page.tsx` | Landing page nav links | `MANAGE_NAVLINKS` |
| `/admin/toggles/registration` | `app/admin/toggles/registration/page.tsx` | Registration and RSVP switches | `MANAGE_REGISTRATION` |
| `/admin/toggles/dashboard` | `app/admin/toggles/dashboard/page.tsx` | Dashboard toggles | `MANAGE_NAVLINKS` |
| `/admin/check-in` | `app/admin/check-in/page.tsx` | Door check-in scanner | `CHECK_IN` |
| `/admin/scanner/[id]` | `app/admin/scanner/[id]/page.tsx` | Scanner for one event | `CREATE_SCANS` |
| `/hall`, `/hall/*` | `next.config.mjs` | 307 to `/admin` | n/a |

Where each Hall button goes (all hrefs live in `HALL_ROUTES` / `HALL_LINKS` / `HALL_ACTIONS` in `content.ts`):

| Button | Goes to |
|---|---|
| Hall | `/admin` |
| Scan passes (sidebar), Scan (phone), Open scanner | `/admin/check-in` |
| Hackers (search and check-in), search box | `/admin/users` |
| Points | `/admin#top-questers` |
| Events | `/admin/events` |
| Keepers, Grant keeper access | `/admin/roles` |
| Settings (sidebar, phone Quick actions) | `/admin/toggles` |
| Scan for this event (live card) | `/admin/scanner/[id]` |
| Export hackers | `/api/admin/export` |
| Export attendance | `/api/admin/export/attendance` |
| Back to site, logo | `/` |
| Sign out | Clerk sign out → `/` |
| Not a Keeper: Back to my pass | `/pass` |
| Not a Keeper: Switch account | Clerk sign out → `/sign-in` |

The storybook nav (`components/storybook/StoryNav.tsx`) shows admins a "Keeper's Hall" button (`/admin`, `ROUTES.admin`) instead of "Hacker Pass" / "Apply now". Admins who also registered keep their class card in the phone menu, with an extra "My Hacker Pass" row.

Active link: a nav link is marked current (`aria-current="page"`) on its own path and the paths under it (`/admin/users/[slug]` marks Hackers). Hall only matches `/admin` exactly.

## Guard

- `middleware.ts` keeps `/admin` sign-in only (it is not in `publicRoutes`).
- `app/admin/layout.tsx` calls `currentKeeper()` (`load.ts`): signed out → `/sign-in`, then `getUser` + `isUserAdmin` (role has the ADMIN permission). Non-admins see `NotKeeper` instead of the page.
- The Hall home calls `currentKeeper()` again and renders nothing without a keeper, because pages render alongside the layout. `getKeeper` is wrapped in React `cache`, so the layout, page and StoryNav share one read. The HackKit pages keep their own `getCurrentUser` + `userHasPermission` checks.
- Client components (`HallNav.tsx`) get no user data. The frame only gets display strings (name, role name, photo URL), never Clerk IDs.

## Look

- The layout wrapper loads the Grenze fonts, the parchment background and `cq-light` (`app/globals.css`), which puts the parchment shadcn colors back even though `<body>` has the dark theme, so the HackKit forms and tables read on parchment.
- HackKit's toasts (`ClientToast`, top right) and a `Suspense` around each page stay in the layout. `app/admin/loading.tsx` shows the spinner inside the frame.

## Where things live

- `load.ts` (server only): `getKeeper` / `currentKeeper` (the guard), `loadHall` (everything the home page shows).
- `hall.ts`: pure Hall summary (live event, stats, recent activity), unit tested in `hall.test.ts`. Data comes from `packages/db/functions/hall.ts` (recent scans and check-ins, scans per event, RSVP count), the same events as `/schedule` (`buildHackDay`) and the same points as the pass (`components/pass/points.ts`).
- Stat cards (`HallStats.tsx`): Registered (every hacker with a hacker row), RSVP'd, Checked in, Points given, Workshops, Meals served.
- `HallFrame.tsx`: phone top bar and desktop sidebar with the keeper card. `HallNav.tsx`: sidebar links and the phone bottom nav (marks the current page). `QuickActions.tsx`: phone-only shortcuts. `NotKeeper.tsx`: the not-admin screen.
- All copy and links are in `content.ts`.

## Exports

- `/api/admin/export`: hackers CSV (admin + `VIEW_USERS`). No points; points are never stored, they are worked out from scans.
- `/api/admin/export/attendance`: attendance CSV (one row per scan plus one per door check-in, times in the hackathon timezone; same auth, no points, no Clerk IDs).

## Phases left

- Restyling the HackKit pages in the Hall look (plan `2026-12-02-admin-merge.md`, Tasks 2 and 3).
- Restyled scanner in the Hall (today Scan opens `/admin/check-in`).
- Points ledger and awarding points.
