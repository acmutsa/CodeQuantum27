# Keeper's Hall Phase 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task-by-task.

**Goal:** A new admin home at `/hall` (Figma Admin page) with its own phone/desktop frame, working alongside the untouched HackKit `/admin`, plus the admin entry in the storybook nav.

**Architecture:** One read-only data function in `packages/db/functions/hall.ts`, a pure tested summarizer `components/hall/hall.ts`, a server-only loader `components/hall/load.ts`. `app/hall/layout.tsx` guards admin on the server and draws the frame; `app/hall/page.tsx` renders the sections as server components. StoryNav switches its button to "Keeper's Hall" for admins.

**Tech Stack:** Next.js 14 App Router, Clerk 6, Drizzle on Turso, Tailwind 3.4, lucide-react icons (already a dependency), Vitest.

**Spec:** `docs/superpowers/specs/2026-12-02-keepers-hall-design.md`. Visual reference: `.superpowers/sdd/hall-ref/hall.png` (phone), `desk.png` (desktop), `notkeeper.png` (Figma screen 11). Read them with the Read tool.

## Global Constraints

- Rules: `.superpowers/sdd/hacker-pass-rules.md` (comments `// Tri Nguyen:`, no dividers, no AI attribution, never commit `apps/web/src/app/pass/preview/`).
- **Do not change or delete anything under `app/admin/`, `components/admin/`, or the HackKit admin layout.** The Hall only links to those pages.
- Admin check: `isUserAdmin(user)` from `lib/utils/server/admin.ts` on a `getUser(userId)` result (includes `role`). Checked in `app/hall/layout.tsx` and again in `app/hall/page.tsx` (pages can render without the layout on soft navigation edge cases; cheap via React `cache`).
- Read-only: no schema changes, no writes.
- Clerk IDs never reach the browser (not as props or React keys). Names/emails are fine on admin pages.
- Style tokens: existing Tailwind `cq-*` colors (`cq-ink` plum, `cq-gold`, `cq-parchment`, `cq-muted`, `cq-plum`, `cq-title`), fonts `font-gotisch` (headings) / `font-grenze` (body) via `grenze.variable grenzeGotisch.variable` from `components/schedule/sky/fonts` like `app/pass/(tabs)/layout.tsx`. Opacity modifiers on `var()` colors generate no CSS in Tailwind 3; use `color-mix`.
- Commands from `apps/web`: `pnpm vitest run`, `pnpm exec tsc --noEmit`.

---

### Task 1: Hall data (db function, pure summary with tests, loader)

**Files:** Create `packages/db/functions/hall.ts` (export from `functions/index.ts`), `apps/web/src/components/hall/hall.ts`, `apps/web/src/components/hall/hall.test.ts`, `apps/web/src/components/hall/load.ts`.

**Produces:**
```ts
// components/hall/hall.ts
export type HallEvent = { id: number; title: string; type: string; location: string; startTime: Date; endTime: Date };
export type HallLive = { event: HallEvent; status: "live" | "next"; checkedIn: number } | null;
export type HallStats = { checkedIn: number; hackers: number; pointsGiven: number; workshopsDone: number; workshops: number; meals: number };
export type HallActivity = { name: string; email: string; group: number; label: string; type: string | null; at: Date }; // type null = door check-in
export type HallQuester = { rank: number; name: string; group: number; points: number };
export function summarizeHall(input: {...}, now: Date): { live: HallLive; stats: HallStats; recent: HallActivity[] }
// components/hall/load.ts
export const loadHall: () => Promise<{ live; stats; recent; top: HallQuester[] }>  // React cache()
```

- [ ] **Step 1: `packages/db/functions/hall.ts`** — three queries in one `Promise.all`, plus a names lookup:
  - `recentScans` (limit 8, `desc(scans.updatedAt)`): `at: scans.updatedAt, firstName, lastName, email, group: userHackerData.group, event: events.name, type: events.type` from scans ⨝ userCommonData (clerkID = scans.userID) ⨝ userHackerData ⨝ events.
  - `recentCheckins` (limit 8, `desc(checkinTimestamp)`, `isNotNull(checkinTimestamp)`): `at: checkinTimestamp, firstName, lastName, email, group`.
  - `scanCounts`: `select eventID, count()` from scans group by eventID.
  - `getHackerNames(ids: string[])`: `clerkID, firstName, lastName, group` where `inArray(clerkID, ids)` (return `[]` for empty ids without querying).
  Use the import style of `functions/points.ts` (`import { db, eq } from ".."`; check which helpers `..`/`drizzle-orm` export for `desc`, `isNotNull`, `inArray`, `count`). Comment that this is admin-only data (names and emails) used by `apps/web/src/app/hall`.
  Check the real event column names in `packages/db/schema.ts` (`events.name`? `title`?) and how `getAllEvents` maps them; match it.

- [ ] **Step 2: failing tests `components/hall/hall.test.ts`** covering: live event picked when now is inside it; else next upcoming as "next"; null when none left; `checkedIn` from scanCounts; stats (checked-in count, pointsGiven passed through, workshopsDone counts only ended Workshop events, workshops total, meals = sum of scan counts on Meal events); `recent` merges scans and door check-ins, newest first, max 8, door check-ins get `label: "Door check-in"`, `type: null`. Run → FAIL.

- [ ] **Step 3: `components/hall/hall.ts`** pure `summarizeHall({ questEvents, scanCounts, checkedIn, hackers, pointsGiven, recentScans, recentCheckins }, now)` → make the tests pass. Names are `${firstName} ${lastName}`.

- [ ] **Step 4: `components/hall/load.ts`** (`import "server-only"`), `loadHall = cache(async () => …)`: `Promise.all([getAllEvents(), getHallActivity(), getPointsBoard()])`; `questEvents = buildHackDay(events, c.hackathonTimezone)?.events ?? []` mapped to `HallEvent`; `board = rankBoard(...)`; `pointsGiven` = sum of `board.rows[].points`; `checkedIn` = hackers with `checkinTimestamp`; top 4 = Clerk IDs ordered by `board.positions` index → `getHackerNames` → `HallQuester` with `rank`/`points` from `board.rows`. Comment the routing (`app/hall/page.tsx`) and that IDs stay on the server.

- [ ] **Step 5:** `pnpm vitest run`, `pnpm exec tsc --noEmit`. Commit `add keepers hall data and summary`.

---

### Task 2: Hall frame, admin guard, Not-a-Keeper screen and nav entry

**Files:** Create `apps/web/src/app/hall/layout.tsx`, `apps/web/src/components/hall/HallFrame.tsx` (server: desktop sidebar + phone top bar), `apps/web/src/components/hall/HallNav.tsx` (client, `usePathname` for `aria-current`, phone bottom nav + sidebar items), `apps/web/src/components/hall/NotKeeper.tsx`, `apps/web/src/components/hall/content.ts` (all Hall copy), `apps/web/src/components/hall/README.md`. Modify `components/storybook/routes.ts` (add `hall: "/hall"`), `components/storybook/StoryNav.tsx`, `components/storybook/StoryNavMenu.tsx`, `components/storybook/README.md` (routing line).

- [ ] **Step 1: copy** `components/hall/content.ts` — `HALL_COPY` with every string in the spec (sidebar/bottom-nav labels, "KEEPER'S HALL", "Keeper", "Classic admin", "Back to site", "Sign out", Not-a-Keeper: "This hall is for Keepers", "You're signed in as {email}, which isn't on the keeper list. If you're helping run CodeQuantum, ask an admin to grant you access.", "Back to my pass", "Switch account") and `HALL_LINKS` (label, href, lucide icon name) for nav items per the spec's Frame section.

- [ ] **Step 2: `app/hall/layout.tsx`** — `auth()`; no user → `redirect("/sign-in")`; `getUser(userId)` (cache it via a `cache()` wrapper in `components/hall/load.ts`, e.g. `getKeeper`); not admin → render `<NotKeeper email={user?.email} />` (Figma 11: wax-seal shield, title, body, "Back to my pass" → `/pass`, "Switch account" = Clerk `SignOutButton redirectUrl="/sign-in"`); admin → `HallFrame` with `children`. Fonts and `bg-cq-parchment` as in the pass layout. Metadata title "Keeper's Hall". Routing comment at the top (middleware keeps `/hall` signed-in only; admin check here; tools live in `/admin`).

- [ ] **Step 3: frame** per `hall.png`/`desk.png`: phone top bar (crest `/img/...` logo used by StoryNav + "CodeQuantum" → `/`, "Keeper" pill), `pb-28` content, fixed bottom nav (Hall, Hackers, raised gold Scan circle, Points, Keepers; min 44px targets; safe-area padding). Desktop `lg:` plum sidebar (264px, fixed/sticky full height) with items + "Classic admin" + "Back to site", footer card (keeper photo or initial, name, `user.role?.name` → "Founding keeper" not needed: show the role name), sign-out icon button (`SignOutButton redirectUrl="/"`, `aria-label="Sign out"`). Use `POP`/`POP_GROUP` from `components/storybook/pop.ts` for hover on nav labels. Pass only display strings (name, role, photo URL) to client components.

- [ ] **Step 4: StoryNav** — run `loadPass` and a cached admin check in parallel (`getUser` + `isUserAdmin`; reuse the Hall `getKeeper` helper). Admins: CTA `{ label: "Keeper's Hall", href: ROUTES.hall }`. If the admin is also registered, keep the class card and add `passLink: true` so `StoryNavMenu` shows a "My Hacker Pass" row (→ `/pass`) in the card. Non-admins unchanged. Comment the three CTA cases.

- [ ] **Step 5: docs** — `components/hall/README.md`: routes table (`/hall` → which `/admin` page each button opens), guard, data sources, phases left (scanner restyle, points ledger, keeper access). Storybook README routing line.

- [ ] **Step 6:** placeholder `app/hall/page.tsx` that renders `<h1>` "Welcome back, {firstName}" so the frame can be checked (Task 3 replaces it). tsc + vitest. Commit `add keepers hall frame and admin nav entry`.

---

### Task 3: Hall home page sections

**Files:** Replace `apps/web/src/app/hall/page.tsx`; create `components/hall/LiveEventCard.tsx`, `components/hall/HallStats.tsx`, `components/hall/QuickActions.tsx`, `components/hall/RecentCheckins.tsx`, `components/hall/TopQuesters.tsx` (all server components unless a hook is needed).

- [ ] Build the sections in the spec's "Hall page" order from `loadHall()`, matching `hall.png` (phone, single column) and `desk.png` (desktop: header with search + "Open scanner"; 4 stats in a row; "Live check-ins" table left, live event card + Top questers right). Class crest per row via `getHackerClass(group).crest`. Points labels via `pointsLabel` (door check-in = "+100"). Times in the hackathon timezone (`c.hackathonTimezone`, `formatInTimeZone` from date-fns-tz as the schedule does). React keys: index or event id, never Clerk IDs. Empty states: no live/next event, no check-ins yet.
- [ ] Re-check admin in the page (cheap cached `getKeeper`) before loading data.
- [ ] Desktop search: if `app/admin/users/page.tsx` reads a search param, submit a GET form to it; otherwise render the search box as a link-styled button to `/admin/users`. Say which in a comment.
- [ ] tsc + vitest. Commit `add keepers hall home page`.
