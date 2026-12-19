# One Admin (Hall UI on the HackKit backend) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task-by-task.

**Goal:** Merge the Keeper's Hall into `/admin`: one admin section with the Hall look (frame + home page), every HackKit admin page and backend unchanged in behaviour, `/hall` retired, plus an attendance CSV for the impact report.

**Design (approved by Tri 2026-12-02):**
- `/admin` = Hall home (stats, live event, check-ins, top questers) inside the Hall frame (desktop plum sidebar, phone top bar + bottom nav). Replaces HackKit's dark sidebar, breadcrumbs and overview page.
- Every `/admin/*` page (users, users/[slug], events, events/new, events/edit/[slug], roles, toggles/*, check-in, scanner/[id]) keeps its data loading, server actions, permission checks and forms **exactly as they are**. Only the frame around them and colors change. "Backend stays HackKit": `actions/`, `api/`, `packages/db`, permission logic untouched (except the shared CSV helper extraction in Task 2, behaviour-identical).
- `/hall` and `/hall/*` → 307 to `/admin` (next.config redirect). `app/hall/` is deleted; its components move into the admin route (components stay in `components/hall/`).
- Non-admins on any `/admin` page see the "This hall is for Keepers" screen (replaces HackKit's "Access Denied" message). The guard stays `isUserAdmin` on the server in `app/admin/layout.tsx`; each HackKit page keeps its own finer permission checks.
- Nav: "Keeper's Hall" button and every Hall link point to `/admin`. "Classic admin" is removed. Add **Settings** (`/admin/toggles`, registration/RSVP toggles) to the sidebar and phone reach (sidebar item; on phone via the Quick actions list).
- Hall stats gain **Registered** (all registered hackers) and **RSVP'd** cards; HackKit's registrations chart and Teams count are dropped.
- Export: the existing hacker CSV (`/api/admin/export`, no points — points are never stored) stays. New **attendance CSV** `/api/admin/export/attendance`: one row per scan (first name, last name, email, @tag, event, event type, scanned at in the hackathon timezone) plus one row per door check-in (event "Door check-in", type "Check-in"). No points. Same auth as the existing export (admin + `VIEW_USERS`). Linked from the Hall as "Export attendance" next to "Export hackers".
- Restyle: the admin frame wraps pages in `.cq-light` (globals.css) so shadcn components use the parchment variables; then fix hard-coded dark-only classes page by page (text-white, dark: variants, bg-hackathon text contrast), and make page headings `font-gotisch`. No logic, query or action changes.

**Tech:** Next.js 14 App Router, Clerk 6, Drizzle/Turso, Tailwind 3.4, shadcn/ui, Vitest.

## Global Constraints

- Rules: `.superpowers/sdd/hacker-pass-rules.md` (comments `// Tri Nguyen:`, no dividers, no AI attribution, never commit `apps/web/src/app/pass/preview/`).
- Never change behaviour of HackKit server code: `src/actions/**`, `src/app/api/**` (except Task 2's helper extraction + new route), `packages/db/**` (except a new read function for attendance), `lib/utils/server/admin.ts`, `lib/safe-action.ts`.
- Clerk IDs never reach the browser from new code. Admin pages may show names/emails.
- Docs: update `components/hall/README.md` (now the admin README: routes table for every `/admin` page, guard, data sources, exports) and the storybook/pass READMEs where they mention `/hall`.
- Commands from `apps/web`: `pnpm vitest run`, `pnpm exec tsc --noEmit`.

---

### Task 1: Merge the Hall into /admin

**Files:** Modify `app/admin/layout.tsx`, `app/admin/page.tsx` (becomes the Hall home), `components/hall/*` (routes/content/frame/nav/load), `components/storybook/routes.ts` (`hall: "/admin"` or rename to `admin`), `components/storybook/StoryNav.tsx`/`StoryNavMenu.tsx` if they reference `/hall`, `next.config.mjs` (redirect `/hall` and `/hall/:path*` → `/admin`), `packages/db/functions/hall.ts` + `components/hall/hall.ts`/`load.ts`/tests (Registered + RSVP'd counts), READMEs. Delete `app/hall/`, `components/admin/shared/AdminBreadcrumbs.tsx`, `components/admin/shared/NavUserProfile.tsx`, `components/admin/shared/sidebar/*`, `components/admin/landing/Overview.tsx` **only if** `grep` shows nothing else imports them.

- [ ] `app/admin/layout.tsx`: same guard idea as `app/hall/layout.tsx` (signed out → sign-in; not admin → `NotKeeper`), then the Hall frame with the fonts/parchment wrapper **plus** `cq-light` on the wrapper, keep HackKit's `<ClientToast duration={2500} position="top-right" />` and a `<Suspense>` around children (fallback: the Hall loading look or a short text). Routing comment listing every `/admin` route.
- [ ] `app/admin/page.tsx`: the Hall home (move from `app/hall/page.tsx`), with the two new stat cards (Registered, RSVP'd) — add counts to the Hall data (one query each or one grouped query; read-only) and the summary + tests.
- [ ] All Hall links → `/admin`; remove "Classic admin"; add Settings → `/admin/toggles` (sidebar + phone Quick actions). Bottom nav active state must work for `/admin` exactly (Hall) vs `/admin/users` etc. (`aria-current` only on exact `/admin` for Hall).
- [ ] Redirect `/hall` → `/admin`; delete `app/hall/`.
- [ ] `pnpm vitest run`, `pnpm exec tsc --noEmit`. Commit `merge the keepers hall into admin`.

### Task 2: Attendance export

**Files:** Create `lib/utils/server/csv.ts` (move `escape` + `jsonToCSV` from the export route unchanged, add a short comment), `app/api/admin/export/attendance/route.ts`, a read function `getAttendance()` in `packages/db/functions/hall.ts`. Modify `app/api/admin/export/route.ts` to import the helper (no other change). Hall page: "Export hackers" (`/api/admin/export`) and "Export attendance" links.

- [ ] Attendance rows ordered by time: scans ⨝ userCommonData ⨝ userHackerData ⨝ events, and door check-ins (`checkinTimestamp` not null). Columns: `first_name,last_name,email,hacker_tag,event,event_type,time` with time formatted `yyyy-MM-dd HH:mm` in `c.hackathonTimezone`. Filename `codequantum_attendance_<yyyy-mm-dd>.csv`.
- [ ] Auth identical to `/api/admin/export` (copy the check; 401 otherwise).
- [ ] Unit test for any pure row-building helper. tsc + vitest. Commit `add attendance export for the impact report`.

### Task 3: Restyle the HackKit admin pages inside the Hall frame

**Files:** `app/admin/**/page.tsx` and `components/admin/**` — **class names and headings only**.

- [ ] With `.cq-light` in place, open each page's markup and fix classes that assume the dark theme (hard-coded `text-white`, `bg-black`, `dark:` overrides that now look wrong, low-contrast `text-hackathon` on parchment, etc.). Page titles use `font-gotisch text-cq-ink`; cards use the Hall card look (`rounded-2xl border border-[#D3BC8E] bg-[#FFFCF4]`) where they are plain wrappers.
- [ ] No changes to imports of actions/queries, props, state, handlers or permission checks. If a change would need logic, skip it and list it in the report.
- [ ] tsc + vitest. Commit `restyle admin pages in the hall look`.
