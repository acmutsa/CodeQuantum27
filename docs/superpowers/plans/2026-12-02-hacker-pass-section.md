# Hacker Pass Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn `/pass` into a signed-in section with four tabs (Pass, Quests, Leaderboard, Points) reached from the site nav, with points computed from existing scans.

**Architecture:** A Next.js route group `app/pass/(tabs)/` shares one layout that guards the user, draws `StoryNav` and the tab bar. One cached loader (`components/pass/load.ts`) reads the hacker, events and scans once per request. All point math lives in one pure module (`components/pass/points.ts`) with unit tests. No database change: points = scans × event-type value + 100 for door check-in.

**Tech Stack:** Next.js 14.2 (App Router, server components), React 18, Clerk 6, Drizzle ORM on Turso (libSQL), Tailwind, Vitest 2, date-fns-tz.

Spec: `docs/superpowers/specs/2026-12-02-hacker-pass-section-design.md`. Figma: file `9oqlic9CAVJ4uHbB8vb1C1`, page **Hackers** (`333:2`).

## Global Constraints

- Branch: `tri-hero` (commit on it directly, never push unless asked).
- Commit messages: short, lower case, plain English like `add pass points module`. **Never** add `Co-Authored-By`, "Generated with Claude Code", or any AI attribution to commits or PR text.
- Comments: every comment starts with `// Tri Nguyen:` (or `{/* Tri Nguyen: ... */}` in JSX). No `// -----` divider lines. Comment what each piece does and what it connects to (routes, tables, other files). Match the existing comment density in `components/pass`.
- Code: as short as possible while readable. No new dependencies. Server components by default; `"use client"` only where hooks are needed.
- Security: never send Clerk IDs, emails or real names of other hackers to the browser (not even as React `key`s — keys are part of the RSC payload). Whitelist every query-string value.
- Points: Workshop 50, Ceremony 50, Social 25, Other 25, Meal 0 (labeled "Meal"), door check-in 100. Each event counts once.
- Orders race: **total** points per class. Leaderboard: top 10 by @tag + class + points, viewer pinned, non-searchable hackers shown as "Hidden hacker". Board cached 30 s.
- Flow: Register → `/pass?welcome=1` (no approval, no RSVP). `/dash` and `/dash/*` → `/pass` (307).
- Formatting: tabs for indentation, double quotes, trailing commas (Prettier defaults of the repo).
- Do not commit `apps/web/src/app/pass/preview/` (untracked, not ours).

Commands (run from `apps/web`):
- Unit tests: `pnpm vitest run src/components/pass`
- Types: `pnpm exec tsc --noEmit`
- Lint: `pnpm lint`
- Build: `pnpm build`

---

## File map

| File | Status | Responsibility |
|---|---|---|
| `apps/web/src/components/pass/points.ts` | create | Point values, quest status/filter/grouping, per-hacker summary, leaderboard ranking. Pure. |
| `apps/web/src/components/pass/points.test.ts` | create | Unit tests for `points.ts` |
| `packages/db/functions/points.ts` | create | `getPointsBoard()` query |
| `packages/db/functions/index.ts` | modify | export `./points` |
| `apps/web/src/components/pass/load.ts` | create | `loadPass`, `requirePass`, `getBoard` (server only) |
| `apps/web/src/components/pass/classes.ts` | modify | add `classById` |
| `apps/web/src/components/pass/content.ts` | modify | new copy |
| `apps/web/src/components/pass/icons.tsx` | create | Tab icons shared by tabs and nav menu |
| `apps/web/src/components/pass/QuestList.tsx` | create | Quest rows (Pass preview + Quests tab) |
| `apps/web/src/components/pass/ClassPanel.tsx` | rewrite | Stats, live card, quest preview, QR buttons |
| `apps/web/src/components/pass/PassTabs.tsx` | create | Bottom bar (phones) + tab row (desktop) |
| `apps/web/src/components/pass/WelcomeSheet.tsx` | create | One-time welcome after registering |
| `apps/web/src/app/pass/(tabs)/layout.tsx` | create | Guard + nav + tabs + backdrop |
| `apps/web/src/app/pass/(tabs)/page.tsx` | create (moved) | `/pass` |
| `apps/web/src/app/pass/(tabs)/quests/page.tsx` | create | `/pass/quests` |
| `apps/web/src/app/pass/(tabs)/leaderboard/page.tsx` | create | `/pass/leaderboard` |
| `apps/web/src/app/pass/(tabs)/points/page.tsx` | create | `/pass/points` |
| `apps/web/src/app/pass/page.tsx`, `components/pass/PassPage.tsx`, `PassNav.tsx`, `quest-log.ts`, `quest-log.test.ts` | delete | replaced |
| `apps/web/src/components/storybook/routes.ts` | modify | pass tab routes |
| `apps/web/src/components/storybook/StoryNav.tsx` | modify | CTA + menu card data |
| `apps/web/src/components/storybook/StoryNavMenu.tsx` | modify | class card + sign out |
| `apps/web/next.config.mjs` | modify | `/dash` redirect |
| `apps/web/src/app/register/page.tsx`, `components/registration/RegisterForm.tsx` | modify | go to `/pass` |
| `apps/web/src/components/pass/README.md`, `components/storybook/README.md` | modify | routing notes |

---

### Task 1: Points module (pure logic + tests)

**Files:**
- Create: `apps/web/src/components/pass/points.ts`
- Create: `apps/web/src/components/pass/points.test.ts`
- Modify: `apps/web/src/components/pass/classes.ts` (append `classById`)

**Interfaces:**
- Consumes: `EventType` from `@/lib/types/events`; `HACKER_CLASSES`, `getHackerClass`, `HackerClass` from `./classes`.
- Produces (exact names used by later tasks):
  - `CHECKIN_POINTS: 100`, `POINTS_BY_TYPE`, `pointsFor(type: string): number`, `pointsLabel(type: string): string`
  - `type QuestStatus = "done" | "live" | "missed" | "upcoming"`
  - `type Quest = { id: number; title: string; type: string; location: string | null; startTime: Date; endTime: Date; status: QuestStatus; points: number }`
  - `type Scan = { eventID: number; updatedAt: Date }`
  - `type LedgerEntry = { key: string; title: string; detail: string; label: string; points: number; at: Date }`
  - `summarizeHacker(allEvents: EventType[], questEvents: EventType[], scans: Scan[], checkinAt: Date | null, now: Date): { quests: Quest[]; ledger: LedgerEntry[]; points: number; done: number }`
  - `type QuestFilter = "all" | "workshop" | "meal" | "event"`, `parseFilter(value: string | undefined): QuestFilter`, `filterQuests(quests: Quest[], filter: QuestFilter): Quest[]`
  - `type PartOfDay = "morning" | "afternoon" | "evening"`, `groupByPartOfDay(quests: Quest[], timezone: string): { part: PartOfDay; quests: Quest[] }[]`
  - `type BoardHacker = { clerkID: string; hackerTag: string; isSearchable: boolean; checkinTimestamp: Date | null; group: number }`, `type BoardScan = { userID: string; type: string }`
  - `type BoardRow = { rank: number; tag: string | null; classId: HackerClass["id"]; points: number }`
  - `type Board = { rows: BoardRow[]; orders: { id: HackerClass["id"]; points: number }[]; positions: Record<string, number> }`
  - `rankBoard(hackers: BoardHacker[], scans: BoardScan[]): Board`
  - `ordinal(place: number): string`
  - In `classes.ts`: `classById(id: string): HackerClass`

- [ ] **Step 1: Write the failing tests** — create `apps/web/src/components/pass/points.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import type { EventType } from "@/lib/types/events";
import {
	filterQuests,
	groupByPartOfDay,
	ordinal,
	parseFilter,
	pointsFor,
	pointsLabel,
	rankBoard,
	summarizeHacker,
} from "./points";

const TIMEZONE = "America/Chicago";
const NOON = new Date("2027-02-20T18:00:00Z"); // Tri Nguyen: 12:00 PM in Chicago

// Tri Nguyen: Builds a fake event so each test only spells out the fields it cares about.
function makeEvent(overrides: Partial<EventType>): EventType {
	return {
		id: 1,
		title: "Intro to AI",
		startTime: new Date("2027-02-20T17:00:00Z"),
		endTime: new Date("2027-02-20T19:00:00Z"),
		location: "Room 2.01",
		description: "",
		type: "Workshop",
		host: null,
		hidden: false,
		...overrides,
	};
}

describe("pointsFor / pointsLabel", () => {
	it("uses the event type, with Other for unknown types", () => {
		expect(pointsFor("Workshop")).toBe(50);
		expect(pointsFor("Ceremony")).toBe(50);
		expect(pointsFor("Social")).toBe(25);
		expect(pointsFor("Meal")).toBe(0);
		expect(pointsFor("Mystery")).toBe(25);
	});
	it("labels meals as Meal instead of +0", () => {
		expect(pointsLabel("Meal")).toBe("Meal");
		expect(pointsLabel("Workshop")).toBe("+50");
	});
});

describe("summarizeHacker", () => {
	const workshop = makeEvent({ id: 1 });
	const lunch = makeEvent({
		id: 2,
		title: "Lunch",
		type: "Meal",
		startTime: new Date("2027-02-20T18:30:00Z"),
		endTime: new Date("2027-02-20T19:30:00Z"),
	});
	const opening = makeEvent({
		id: 3,
		title: "Opening",
		type: "Ceremony",
		startTime: new Date("2027-02-20T15:00:00Z"),
		endTime: new Date("2027-02-20T16:00:00Z"),
	});
	const hidden = makeEvent({ id: 4, title: "Secret", hidden: true });
	const all = [workshop, lunch, opening, hidden];
	const shown = [opening, workshop, lunch];

	it("gives each quest a status from the scans and the time", () => {
		const { quests } = summarizeHacker(all, shown, [], null, NOON);
		expect(quests.map((q) => q.status)).toEqual([
			"missed",
			"live",
			"upcoming",
		]);
	});

	it("adds scans (even on hidden events) and check-in, newest first", () => {
		const scans = [
			{ eventID: 3, updatedAt: new Date("2027-02-20T15:10:00Z") },
			{ eventID: 4, updatedAt: new Date("2027-02-20T17:30:00Z") },
			{ eventID: 2, updatedAt: new Date("2027-02-20T18:40:00Z") },
		];
		const checkin = new Date("2027-02-20T14:00:00Z");
		const summary = summarizeHacker(all, shown, scans, checkin, NOON);
		expect(summary.points).toBe(100 + 50 + 50 + 0);
		expect(summary.done).toBe(2);
		expect(summary.ledger.map((e) => e.key)).toEqual([
			"scan-2",
			"scan-4",
			"scan-3",
			"checkin",
		]);
		expect(summary.ledger[0].label).toBe("Meal");
	});

	it("ignores scans of deleted events", () => {
		const scans = [{ eventID: 99, updatedAt: NOON }];
		expect(summarizeHacker(all, shown, scans, null, NOON).points).toBe(0);
	});
});

describe("quest filters and groups", () => {
	const quests = summarizeHacker(
		[],
		[
			makeEvent({ id: 1, type: "Workshop" }),
			makeEvent({
				id: 2,
				type: "Meal",
				startTime: new Date("2027-02-20T14:00:00Z"),
			}),
			makeEvent({
				id: 3,
				type: "Social",
				startTime: new Date("2027-02-21T00:00:00Z"),
			}),
		],
		[],
		null,
		NOON,
	).quests;

	it("whitelists the filter value", () => {
		expect(parseFilter("meal")).toBe("meal");
		expect(parseFilter("<script>")).toBe("all");
		expect(parseFilter(undefined)).toBe("all");
	});

	it("filters workshops, meals and everything else", () => {
		expect(filterQuests(quests, "workshop").map((q) => q.id)).toEqual([1]);
		expect(filterQuests(quests, "meal").map((q) => q.id)).toEqual([2]);
		expect(filterQuests(quests, "event").map((q) => q.id)).toEqual([3]);
		expect(filterQuests(quests, "all")).toHaveLength(3);
	});

	it("groups by hackathon-time part of day, skipping empty parts", () => {
		const groups = groupByPartOfDay(quests, TIMEZONE);
		expect(groups.map((g) => [g.part, g.quests.map((q) => q.id)])).toEqual(
			[
				["morning", [1, 2]],
				["evening", [3]],
			],
		);
	});
});

describe("rankBoard", () => {
	const hacker = (
		clerkID: string,
		group: number,
		extra: Partial<{ isSearchable: boolean; checkin: boolean }> = {},
	) => ({
		clerkID,
		hackerTag: clerkID.toLowerCase(),
		isSearchable: extra.isSearchable ?? true,
		checkinTimestamp: extra.checkin ? NOON : null,
		group,
	});

	const board = rankBoard(
		[
			hacker("C", 0),
			hacker("A", 1, { checkin: true }),
			hacker("B", 2, { checkin: true, isSearchable: false }),
		],
		[
			{ userID: "A", type: "Workshop" },
			{ userID: "B", type: "Social" },
			{ userID: "B", type: "Social" },
			{ userID: "C", type: "Meal" },
		],
	);

	it("ranks by points, ties share a rank and sort by tag", () => {
		expect(board.rows).toEqual([
			{ rank: 1, tag: "a", classId: "wizard", points: 150 },
			{ rank: 1, tag: null, classId: "archer", points: 150 },
			{ rank: 3, tag: "c", classId: "knight", points: 0 },
		]);
	});

	it("keeps Clerk IDs only in the private positions map", () => {
		expect(board.positions).toEqual({ A: 0, B: 1, C: 2 });
		expect(JSON.stringify(board.rows)).not.toMatch(/"[ABC]"/);
	});

	it("totals each order, highest first", () => {
		expect(board.orders).toEqual([
			{ id: "wizard", points: 150 },
			{ id: "archer", points: 150 },
			{ id: "knight", points: 0 },
		]);
	});
});

describe("ordinal", () => {
	it("spells the first three places", () => {
		expect([1, 2, 3].map(ordinal)).toEqual(["1st", "2nd", "3rd"]);
	});
});
```

- [ ] **Step 2: Run the tests to see them fail**

Run: `cd apps/web && pnpm vitest run src/components/pass/points.test.ts`
Expected: FAIL, `Failed to resolve import "./points"`.

- [ ] **Step 3: Append `classById` to `apps/web/src/components/pass/classes.ts`**

```ts
// Tri Nguyen: Looks a class up by its id (used by the leaderboard rows). Falls back to Knight like getHackerClass.
export function classById(id: string): HackerClass {
	return HACKER_CLASSES.find((k) => k.id === id) ?? HACKER_CLASSES[0];
}
```

- [ ] **Step 4: Write `apps/web/src/components/pass/points.ts`**

```ts
import { formatInTimeZone } from "date-fns-tz";
import type { EventType } from "@/lib/types/events";
import { HACKER_CLASSES, type HackerClass, getHackerClass } from "./classes";

// Tri Nguyen: All point math for the pass. Points are never stored in the database: they are added up on every read from
// scans (one row per hacker per event, packages/db/schema.ts) × the event's type, plus CHECKIN_POINTS when userCommonData.checkinTimestamp is set.
// Change a value here and every total updates. Bonuses and corrections are not supported yet (a future point_adjustments table would be added to the same sums).

export const CHECKIN_POINTS = 100;

// Tri Nguyen: Points one scan earns, by event type (the types in c.eventTypes). Unknown types count as Other.
export const POINTS_BY_TYPE: Record<string, number> = {
	Workshop: 50,
	Ceremony: 50,
	Social: 25,
	Other: 25,
	Meal: 0,
};

export function pointsFor(type: string): number {
	return POINTS_BY_TYPE[type] ?? POINTS_BY_TYPE.Other;
}

// Tri Nguyen: "+50", or "Meal" for meals (scanned so food is fair, worth no points).
export function pointsLabel(type: string): string {
	return type === "Meal" ? "Meal" : `+${pointsFor(type)}`;
}

export type QuestStatus = "done" | "live" | "missed" | "upcoming";

export type Quest = {
	id: number;
	title: string;
	type: string;
	location: string | null;
	startTime: Date;
	endTime: Date;
	status: QuestStatus;
	points: number;
};

// Tri Nguyen: One check-in from getScansForUser (packages/db/functions/scans.ts).
export type Scan = { eventID: number; updatedAt: Date };

// Tri Nguyen: One line on the Points tab. key is "checkin" or "scan-<eventID>" (event ids are public, they are on /schedule).
export type LedgerEntry = {
	key: string;
	title: string;
	detail: string;
	label: string;
	points: number;
	at: Date;
};

// Tri Nguyen: Done once scanned, otherwise decided by the time: before start upcoming, during live, after end missed.
function questStatus(event: EventType, scanned: boolean, now: Date) {
	if (scanned) return "done";
	if (now < event.startTime) return "upcoming";
	return now <= event.endTime ? "live" : "missed";
}

// Tri Nguyen: Everything the pass shows about one hacker.
// allEvents is every event (hidden ones too, so a scan at a hidden event still counts); questEvents is the schedule list from buildHackDay, so the Quest Log matches /schedule.
export function summarizeHacker(
	allEvents: EventType[],
	questEvents: EventType[],
	scans: Scan[],
	checkinAt: Date | null,
	now: Date,
) {
	const scanned = new Set(scans.map((scan) => scan.eventID));
	const quests: Quest[] = questEvents.map((event) => ({
		id: event.id,
		title: event.title,
		type: event.type,
		location: event.location,
		startTime: event.startTime,
		endTime: event.endTime,
		status: questStatus(event, scanned.has(event.id), now),
		points: pointsFor(event.type),
	}));

	const byId = new Map(allEvents.map((event) => [event.id, event]));
	const ledger: LedgerEntry[] = scans.flatMap((scan) => {
		const event = byId.get(scan.eventID);
		return event
			? [
					{
						key: `scan-${event.id}`,
						title: event.title,
						detail: event.type,
						label: pointsLabel(event.type),
						points: pointsFor(event.type),
						at: scan.updatedAt,
					},
				]
			: [];
	});
	if (checkinAt) {
		ledger.push({
			key: "checkin",
			title: "Checked in at the door",
			detail: "Check-in",
			label: `+${CHECKIN_POINTS}`,
			points: CHECKIN_POINTS,
			at: checkinAt,
		});
	}
	ledger.sort((a, b) => b.at.getTime() - a.at.getTime());

	return {
		quests,
		ledger,
		points: ledger.reduce((sum, entry) => sum + entry.points, 0),
		done: quests.filter((quest) => quest.status === "done").length,
	};
}

// Tri Nguyen: Filter chips on /pass/quests (?type=). Anything else in the URL falls back to "all".
export type QuestFilter = "all" | "workshop" | "meal" | "event";
const FILTERS: QuestFilter[] = ["all", "workshop", "meal", "event"];

export function parseFilter(value: string | undefined): QuestFilter {
	return FILTERS.find((filter) => filter === value) ?? "all";
}

export function filterQuests(quests: Quest[], filter: QuestFilter): Quest[] {
	if (filter === "all") return quests;
	return quests.filter((quest) =>
		filter === "workshop"
			? quest.type === "Workshop"
			: filter === "meal"
				? quest.type === "Meal"
				: quest.type !== "Workshop" && quest.type !== "Meal",
	);
}

// Tri Nguyen: Morning before 12, afternoon before 5 PM, evening after, in the hackathon timezone.
export type PartOfDay = "morning" | "afternoon" | "evening";

export function groupByPartOfDay(quests: Quest[], timezone: string) {
	const parts: PartOfDay[] = ["morning", "afternoon", "evening"];
	const partOf = (date: Date): PartOfDay => {
		const hour = Number(formatInTimeZone(date, timezone, "H"));
		return hour < 12 ? "morning" : hour < 17 ? "afternoon" : "evening";
	};
	return parts
		.map((part) => ({
			part,
			quests: quests.filter((quest) => partOf(quest.startTime) === part),
		}))
		.filter((group) => group.quests.length > 0);
}

// Tri Nguyen: Inputs from getPointsBoard (packages/db/functions/points.ts).
export type BoardHacker = {
	clerkID: string;
	hackerTag: string;
	isSearchable: boolean;
	checkinTimestamp: Date | null;
	group: number;
};
export type BoardScan = { userID: string; type: string };

// Tri Nguyen: What the browser may see about another hacker: rank, @tag (null when they turned off "searchable" in settings), class and points.
export type BoardRow = {
	rank: number;
	tag: string | null;
	classId: HackerClass["id"];
	points: number;
};

// Tri Nguyen: positions maps Clerk ID → row index. It stays on the server (used to find the viewer's row) and must never be rendered.
export type Board = {
	rows: BoardRow[];
	orders: { id: HackerClass["id"]; points: number }[];
	positions: Record<string, number>;
};

// Tri Nguyen: Ranks every hacker by points (ties share a rank, then sort by @tag) and totals each order for the Orders race.
export function rankBoard(hackers: BoardHacker[], scans: BoardScan[]): Board {
	const scanPoints = new Map<string, number>();
	for (const scan of scans) {
		scanPoints.set(
			scan.userID,
			(scanPoints.get(scan.userID) ?? 0) + pointsFor(scan.type),
		);
	}

	const sorted = hackers
		.map((hacker) => ({
			hacker,
			points:
				(scanPoints.get(hacker.clerkID) ?? 0) +
				(hacker.checkinTimestamp ? CHECKIN_POINTS : 0),
		}))
		.sort(
			(a, b) =>
				b.points - a.points ||
				a.hacker.hackerTag.localeCompare(b.hacker.hackerTag),
		);

	const positions: Record<string, number> = {};
	let rank = 0;
	const rows = sorted.map(({ hacker, points }, index) => {
		if (index === 0 || points !== sorted[index - 1].points) rank = index + 1;
		positions[hacker.clerkID] = index;
		return {
			rank,
			tag: hacker.isSearchable ? hacker.hackerTag : null,
			classId: getHackerClass(hacker.group).id,
			points,
		};
	});

	const orders = HACKER_CLASSES.map((k) => ({
		id: k.id,
		points: rows
			.filter((row) => row.classId === k.id)
			.reduce((sum, row) => sum + row.points, 0),
	})).sort((a, b) => b.points - a.points);

	return { rows, orders, positions };
}

// Tri Nguyen: There are only three orders, so only three places.
export function ordinal(place: number): string {
	return ["1st", "2nd", "3rd"][place - 1] ?? `${place}th`;
}
```

- [ ] **Step 5: Run the tests**

Run: `cd apps/web && pnpm vitest run src/components/pass/points.test.ts`
Expected: PASS (all tests). If `orders` tie order differs, note `Array.prototype.sort` is stable, so equal totals keep HACKER_CLASSES order (knight, wizard, archer) — adjust nothing in the code; the test expects wizard before archer because both have 150 and wizard comes first in HACKER_CLASSES.

- [ ] **Step 6: Commit**

```bash
git add apps/web/src/components/pass/points.ts apps/web/src/components/pass/points.test.ts apps/web/src/components/pass/classes.ts
git commit -m "add pass points module with tests"
```

---

### Task 2: Leaderboard query, pass loader, routes

**Files:**
- Create: `packages/db/functions/points.ts`
- Modify: `packages/db/functions/index.ts`
- Create: `apps/web/src/components/pass/load.ts`
- Modify: `apps/web/src/components/storybook/routes.ts` (ROUTES)

**Interfaces:**
- Consumes: `rankBoard`, `summarizeHacker`, `Board` (Task 1); `getHacker`, `getAllEvents`, `getScansForUser` (db/functions); `buildHackDay` (`@/components/schedule/sky/schedule-data`); `getHackerClass` (`./classes`).
- Produces:
  - `getPointsBoard(): Promise<{ hackers: BoardHacker-shaped[]; scans: { userID: string; type: string }[] }>` from `db/functions`
  - `loadPass(userId: string): Promise<PassData | null>` (React `cache`)
  - `type PassData = { userId: string; hacker: <getHacker result>; hackerClass: HackerClass; quests: Quest[]; ledger: LedgerEntry[]; points: number; done: number }`
  - `requirePass(): Promise<PassData>`
  - `getBoard(): Promise<Board>` (30 s cache)
  - `ROUTES.passQuests = "/pass/quests"`, `ROUTES.passLeaderboard = "/pass/leaderboard"`, `ROUTES.passPoints = "/pass/points"`

- [ ] **Step 1: Create `packages/db/functions/points.ts`**

```ts
import { db, eq } from "..";
import { events, scans, userCommonData, userHackerData } from "../schema";

// Tri Nguyen: Everything the pass leaderboard needs, in two small queries. Only the columns the board uses are selected (no names, emails or photos).
// Points are added up in apps/web/src/components/pass/points.ts (rankBoard), and the result is cached 30 s in apps/web/src/components/pass/load.ts.
export async function getPointsBoard() {
	const [hackers, scanRows] = await Promise.all([
		db
			.select({
				clerkID: userCommonData.clerkID,
				hackerTag: userCommonData.hackerTag,
				isSearchable: userCommonData.isSearchable,
				checkinTimestamp: userCommonData.checkinTimestamp,
				group: userHackerData.group,
			})
			.from(userCommonData)
			.innerJoin(
				userHackerData,
				eq(userHackerData.clerkID, userCommonData.clerkID),
			),
		db
			.select({ userID: scans.userID, type: events.type })
			.from(scans)
			.innerJoin(events, eq(events.id, scans.eventID)),
	]);
	return { hackers, scans: scanRows };
}
```

- [ ] **Step 2: Export it** — in `packages/db/functions/index.ts` add a line after `export * from "./scans";`:

```ts
export * from "./points";
```

- [ ] **Step 3: Add the tab routes** — in `apps/web/src/components/storybook/routes.ts`, replace the line `	pass: "/pass",` with:

```ts
	// Tri Nguyen: Hacker Pass tabs (app/pass/(tabs)). Sign-in only: none of these are in publicRoutes.
	pass: "/pass",
	passQuests: "/pass/quests",
	passLeaderboard: "/pass/leaderboard",
	passPoints: "/pass/points",
```

- [ ] **Step 4: Create `apps/web/src/components/pass/load.ts`**

```ts
import "server-only";
import { auth } from "@clerk/nextjs/server";
import c from "config";
import {
	getAllEvents,
	getHacker,
	getPointsBoard,
	getScansForUser,
} from "db/functions";
import { unstable_cache } from "next/cache";
import { redirect } from "next/navigation";
import { cache } from "react";
import { buildHackDay } from "@/components/schedule/sky/schedule-data";
import { ROUTES } from "@/components/storybook/routes";
import { getHackerClass } from "./classes";
import { rankBoard, summarizeHacker } from "./points";

// Tri Nguyen: Everything the pass tabs and the phone menu card need about one hacker, or null when the account never registered.
// cache() makes the layout, the page and StoryNav share one set of database reads per request.
// Quests use the same events as /schedule (buildHackDay: hidden removed, sorted, max 10).
export const loadPass = cache(async (userId: string) => {
	const hacker = await getHacker(userId);
	if (!hacker?.hackerData) return null;
	const [events, scans] = await Promise.all([
		getAllEvents(),
		getScansForUser(userId),
	]);
	const questEvents =
		buildHackDay(events, c.hackathonTimezone)?.events ?? [];
	return {
		userId,
		hacker,
		hackerClass: getHackerClass(hacker.hackerData.group),
		...summarizeHacker(
			events,
			questEvents,
			scans,
			hacker.checkinTimestamp,
			new Date(),
		),
	};
});

export type PassData = NonNullable<Awaited<ReturnType<typeof loadPass>>>;

// Tri Nguyen: Guard for every /pass tab (called by app/pass/(tabs)/layout.tsx and each page).
// Signed out → /sign-in (middleware.ts normally catches this first), not registered → /register, and the approval flag is respected if it is ever turned on.
export async function requirePass(): Promise<PassData> {
	const { userId } = await auth();
	if (!userId) redirect("/sign-in");
	const pass = await loadPass(userId);
	if (!pass) redirect(ROUTES.register);
	if (
		(c.featureFlags.core.requireUsersApproval as boolean) === true &&
		!pass.hacker.isApproved
	) {
		redirect("/i/approval");
	}
	return pass;
}

// Tri Nguyen: The leaderboard, worked out at most once every 30 seconds and shared by every viewer to keep Turso row reads low (~2,200 rows per run for 200 hackers).
// Only plain numbers and strings are cached (unstable_cache stores JSON). Rank can lag a scan by up to 30 s; points on the other tabs are live.
export const getBoard = unstable_cache(
	async () => {
		const { hackers, scans } = await getPointsBoard();
		return rankBoard(hackers, scans);
	},
	["pass-board"],
	{ revalidate: 30 },
);
```

- [ ] **Step 5: Type-check**

Run: `cd apps/web && pnpm exec tsc --noEmit`
Expected: no errors from `load.ts`, `points.ts` or `packages/db/functions/points.ts` (existing unrelated errors, if any, must be identical to before — check with `git stash` if unsure).

- [ ] **Step 6: Commit**

```bash
git add packages/db/functions/points.ts packages/db/functions/index.ts apps/web/src/components/pass/load.ts apps/web/src/components/storybook/routes.ts
git commit -m "add pass loader, leaderboard query and tab routes"
```

---

### Task 3: Copy, icons, quest rows and the class panel

**Files:**
- Modify: `apps/web/src/components/pass/content.ts`
- Create: `apps/web/src/components/pass/icons.tsx`
- Create: `apps/web/src/components/pass/QuestList.tsx`
- Rewrite: `apps/web/src/components/pass/ClassPanel.tsx`

**Interfaces:**
- Consumes: `Quest`, `QuestStatus`, `pointsLabel`, `ordinal` (Task 1); `ROUTES.passQuests` (Task 2); `QrDialog`, `SavePassButton` from `./PassQr` (existing: `QrDialog({ payload, children })`, `SavePassButton({ className })`); `formatTimeRange(start, end, timezone)` from `@/components/schedule/sky/schedule-data`.
- Produces:
  - `PASS_COPY` (extended), `QUEST_STATUS: Record<QuestStatus, string>`, `QUEST_FILTERS: { id: QuestFilter; label: string }[]`, `PART_LABEL: Record<PartOfDay, string>`
  - `PassIcon({ name, className })` with `name: "pass" | "quests" | "leaderboard" | "points"`
  - `QuestList({ quests }: { quests: Quest[] })` default export
  - `ClassPanel({ hackerClass, qrPayload, quests, stats })` default export, `type PassStats = { points: number; rank: number | null; hackers: number; done: number; orderPlace: number }`

- [ ] **Step 1: Replace `apps/web/src/components/pass/content.ts`**

```ts
import type { PartOfDay, QuestFilter, QuestStatus } from "./points";

// Tri Nguyen: Every piece of static text on the hacker pass tabs. Edit wording here instead of inside components.
export const PASS_COPY = {
	pageTitle: "Hacker Pass",
	ribbonStart: "✦  CodeQuantum 27",
	ribbonEnd: "Quest Pass  ✦",
	qrCaption: "Show at food & event check-ins",
	qrHint: "Tap the code to enlarge · turn brightness up",
	eventDate: "Sat · Feb 20, 2027",
	location: "UTSA Main Campus",
	yourClass: "Your Class",
	questLog: "Quest Log",
	showQr: "Show QR full screen",
	showQrShort: "Show QR",
	savePass: "Save pass to phone",
	qrDialogTitle: "Your check-in code",
	qrFileName: "codequantum-pass.png",
	seeAll: "See all",
	yourPoints: "Your points",
	rank: "Rank",
	quests: "Quests",
	happeningNow: "Happening now",
	upNext: "Up next",
	mealNote: "Show your pass to get your meal",
	questHint: "Each scan adds its points right away",
	noQuests: "Quests appear here once the schedule is posted.",
	noFilterMatch: "No quests of this kind on the schedule.",
	leaderboard: "Leaderboard",
	ordersRace: "The Orders race",
	topQuesters: "Top questers",
	boardNote: "Updates every 30 seconds",
	hiddenHacker: "Hidden hacker",
	you: "You",
	points: "Points",
	pointsHistory: "Points history",
	pointsRule:
		"Check-in 100 · Workshops & ceremonies 50 · Socials 25 · Meals 0",
	noPoints:
		"No points yet. Get your pass scanned at check-in and at events.",
	welcomeKicker: "You're registered!",
	welcomeTitle: "Welcome to the",
	welcomeBody:
		"Your Hacker Pass is ready. Show its QR at the door on Feb 20 to check in and earn your first 100 points.",
	welcomeButton: "See my pass",
	welcomeHint: "Quests, the leaderboard and your points are in the tabs.",
	signOut: "Sign out",
} as const;

// Tri Nguyen: Words for each quest status (the icon alone is not enough for screen readers).
export const QUEST_STATUS: Record<QuestStatus, string> = {
	done: "Done",
	live: "Live now",
	missed: "Missed",
	upcoming: "Coming up",
};

export const QUEST_FILTERS: { id: QuestFilter; label: string }[] = [
	{ id: "all", label: "All" },
	{ id: "workshop", label: "Workshops" },
	{ id: "meal", label: "Meals" },
	{ id: "event", label: "Events" },
];

export const PART_LABEL: Record<PartOfDay, string> = {
	morning: "Morning",
	afternoon: "Afternoon",
	evening: "Evening",
};
```

- [ ] **Step 2: Create `apps/web/src/components/pass/icons.tsx`**

```tsx
// Tri Nguyen: Lucide icons for the four pass tabs (same as the Figma Hackers page). Used by PassTabs and the phone menu card in StoryNavMenu.
const PATHS = {
	pass: (
		<>
			<rect x="3" y="3" width="5" height="5" rx="1" />
			<rect x="16" y="3" width="5" height="5" rx="1" />
			<rect x="3" y="16" width="5" height="5" rx="1" />
			<path d="M21 16h-3a2 2 0 0 0-2 2v3M12 7v3a2 2 0 0 1-2 2H7M16 12h1M12 21v-1" />
		</>
	),
	quests: <path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8" />,
	leaderboard: (
		<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z" />
	),
	points: (
		<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
	),
};

export type PassIconName = keyof typeof PATHS;

// Tri Nguyen: Decorative, the tab label next to it says the same thing.
export function PassIcon({
	name,
	className = "size-5",
}: {
	name: PassIconName;
	className?: string;
}) {
	return (
		<svg
			aria-hidden
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
			className={className}
		>
			{PATHS[name]}
		</svg>
	);
}
```

- [ ] **Step 3: Create `apps/web/src/components/pass/QuestList.tsx`**

```tsx
import c from "config";
import { formatTimeRange } from "@/components/schedule/sky/schedule-data";
import { QUEST_STATUS } from "./content";
import { type Quest, type QuestStatus, pointsLabel } from "./points";

const STATUS_COLOR: Record<QuestStatus, string> = {
	done: "text-[var(--accent)]",
	live: "text-[#B07F22]",
	missed: "text-cq-muted",
	upcoming: "text-cq-muted",
};

// Tri Nguyen: Quest rows shared by the Pass tab preview (ClassPanel) and /pass/quests.
// Each row: status icon, title, "Type · time · room" (same events and wording as /schedule), points and the status in words.
export default function QuestList({ quests }: { quests: Quest[] }) {
	return (
		<ol>
			{quests.map((quest) => (
				<li
					key={quest.id}
					className="flex items-center gap-3.5 border-t border-[#D3BC8E]/70 py-3 first:border-t-0"
				>
					<QuestIcon status={quest.status} />
					<div className="min-w-0 flex-1">
						<p
							className={`font-semibold lg:text-lg ${quest.status === "done" || quest.status === "live" ? "text-cq-ink" : "text-cq-muted"}`}
						>
							{quest.title}
						</p>
						<p className="text-sm text-cq-muted">
							{[
								quest.type,
								formatTimeRange(
									quest.startTime,
									quest.endTime,
									c.hackathonTimezone,
								),
								quest.location,
							]
								.filter(Boolean)
								.join(" · ")}
						</p>
					</div>
					<div className="shrink-0 text-right">
						<p
							className={`font-semibold tabular-nums ${quest.points ? "text-cq-ink" : "text-[#B07F22]"}`}
						>
							{pointsLabel(quest.type)}
						</p>
						<p
							className={`text-xs font-medium ${STATUS_COLOR[quest.status]}`}
						>
							{QUEST_STATUS[quest.status]}
						</p>
					</div>
				</li>
			))}
		</ol>
	);
}

// Tri Nguyen: Status icons from the Figma Quest Log: filled check (done), gold dot (live), crossed circle (missed), dashed circle (upcoming).
function QuestIcon({ status }: { status: QuestStatus }) {
	return (
		<svg
			aria-hidden
			viewBox="0 0 24 24"
			fill="none"
			className="size-6 shrink-0"
		>
			{status === "done" && (
				<>
					<circle cx="12" cy="12" r="11" fill="var(--accent)" />
					<path
						d="M7 12.5l3.2 3.2L17 9"
						stroke="#FFFCF4"
						strokeWidth="2.2"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</>
			)}
			{status === "live" && (
				<>
					<circle cx="12" cy="12" r="10" stroke="#D7A33D" strokeWidth="2.5" />
					<circle cx="12" cy="12" r="4.5" fill="#D7A33D" />
				</>
			)}
			{status === "missed" && (
				<>
					<circle cx="12" cy="12" r="10" fill="#EBDDBF" />
					<path
						d="M9 9l6 6M15 9l-6 6"
						stroke="#A7866A"
						strokeWidth="2"
						strokeLinecap="round"
					/>
				</>
			)}
			{status === "upcoming" && (
				<circle
					cx="12"
					cy="12"
					r="10"
					stroke="#6E5270"
					strokeWidth="1.8"
					strokeDasharray="3 3"
				/>
			)}
		</svg>
	);
}
```

- [ ] **Step 4: Rewrite `apps/web/src/components/pass/ClassPanel.tsx`**

```tsx
import Link from "next/link";
import { ROUTES } from "@/components/storybook/routes";
import type { HackerClass } from "./classes";
import { PASS_COPY } from "./content";
import { QrDialog, SavePassButton } from "./PassQr";
import { type Quest, ordinal } from "./points";
import QuestList from "./QuestList";

// Tri Nguyen: Numbers for the stats row. rank comes from the cached leaderboard (load.ts getBoard), so it can lag a scan by up to 30 s.
export type PassStats = {
	points: number;
	rank: number | null;
	hackers: number;
	done: number;
	orderPlace: number;
};

type ClassPanelProps = {
	hackerClass: HackerClass;
	qrPayload: string;
	quests: Quest[];
	stats: PassStats;
};

const BUTTON =
	"rounded-[10px] px-6 py-3.5 text-[17px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";
const CARD =
	"rounded-2xl border-[1.5px] border-[#D3BC8E] bg-[#FBF5E6]/95";

// Tri Nguyen: Everything next to (desktop) or under (phones) the pass card on /pass: stats, the live or next event, a Quest Log preview and the QR buttons.
// Figma Hackers page: "M1 My Pass" and "D1" frames. Quests come from load.ts (same events as /schedule + this hacker's scans).
export default function ClassPanel({
	hackerClass,
	qrPayload,
	quests,
	stats,
}: ClassPanelProps) {
	const live = quests.find((quest) => quest.status === "live");
	const next = live ?? quests.find((quest) => quest.status === "upcoming");

	return (
		<section
			aria-labelledby="pass-class-title"
			className="flex w-full min-w-0 max-w-[366px] flex-col gap-4 lg:max-w-[560px] lg:flex-1 lg:gap-5"
		>
			<div className="hidden lg:block">
				<p className="text-base font-semibold uppercase tracking-[0.18em] text-cq-plum">
					{PASS_COPY.yourClass}
				</p>
				<h1
					id="pass-class-title"
					className="font-gotisch text-[clamp(52px,5vw,72px)] font-bold leading-none text-cq-ink"
				>
					{hackerClass.order}
				</h1>
			</div>

			{/* Tri Nguyen: Stats row. Points are live; rank and the order place come from the 30 s leaderboard. */}
			<dl className="grid grid-cols-3 gap-2.5 lg:gap-3">
				<Stat
					dark
					label={PASS_COPY.yourPoints}
					value={String(stats.points)}
				/>
				<Stat
					label={PASS_COPY.rank}
					value={stats.rank ? `#${stats.rank}` : "–"}
					note={`of ${stats.hackers} hackers`}
				/>
				<Stat
					label={PASS_COPY.quests}
					value={`${stats.done} / ${quests.length}`}
					note={
						stats.orderPlace
							? `Your order is ${ordinal(stats.orderPlace)}`
							: undefined
					}
				/>
			</dl>

			{next && (
				<div className="flex items-center gap-3 rounded-2xl border-[1.5px] border-cq-gold bg-[#FFFCF4] p-4">
					<span
						aria-hidden
						className={`size-3 shrink-0 rounded-full ring-4 ${live ? "bg-cq-gold ring-cq-gold/25 motion-safe:animate-pulse" : "bg-cq-sand ring-cq-sand/50"}`}
					/>
					<div className="min-w-0 flex-1">
						<p className="font-semibold text-cq-ink">
							{live ? PASS_COPY.happeningNow : PASS_COPY.upNext} ·{" "}
							{next.title}
						</p>
						<p className="text-sm text-cq-muted">
							{[
								next.location,
								next.points
									? `+${next.points} points when a Keeper scans your pass`
									: PASS_COPY.mealNote,
							]
								.filter(Boolean)
								.join(" · ")}
						</p>
					</div>
					{live && (
						<QrDialog payload={qrPayload}>
							<button
								type="button"
								className="shrink-0 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-sm font-semibold text-[#FFFCF4] hover:brightness-110"
							>
								{PASS_COPY.showQrShort}
							</button>
						</QrDialog>
					)}
				</div>
			)}

			<div className={`${CARD} px-5 pb-2 pt-4 lg:px-6`}>
				<div className="flex items-center justify-between pb-2">
					<h2 className="font-gotisch text-[26px] font-semibold text-cq-ink lg:text-[30px]">
						{PASS_COPY.questLog}
					</h2>
					<Link
						href={ROUTES.passQuests}
						className="text-sm font-medium text-cq-muted underline-offset-4 hover:text-cq-plum hover:underline"
					>
						{stats.done} of {quests.length} done · {PASS_COPY.seeAll}
					</Link>
				</div>
				{quests.length ? (
					<QuestList quests={quests.slice(0, 5)} />
				) : (
					<p className="pb-3 text-cq-muted">{PASS_COPY.noQuests}</p>
				)}
			</div>

			{/* Tri Nguyen: Same QR dialog as tapping the card, plus a PNG download of the code for spotty Wi-Fi at the door. */}
			<div className="flex flex-wrap gap-3">
				<QrDialog payload={qrPayload}>
					<button
						type="button"
						className={`${BUTTON} bg-[var(--accent)] text-[#FFFCF4] hover:brightness-110`}
					>
						{PASS_COPY.showQr}
					</button>
				</QrDialog>
				<SavePassButton
					className={`${BUTTON} border-[1.5px] border-[var(--accent)] bg-[#FBF5E6] text-[var(--accent)] hover:bg-white`}
				/>
			</div>
		</section>
	);
}

// Tri Nguyen: One stat card. dark is the plum "Your points" card from Figma.
function Stat({
	label,
	value,
	note,
	dark,
}: {
	label: string;
	value: string;
	note?: string;
	dark?: boolean;
}) {
	return (
		<div
			className={`rounded-xl border-[1.5px] p-3 lg:p-4 ${dark ? "border-cq-gold bg-cq-ink" : "border-[#D3BC8E] bg-[#FBF5E6]/95"}`}
		>
			<dt
				className={`text-[10px] font-semibold uppercase tracking-[0.14em] lg:text-[11px] ${dark ? "text-cq-gold" : "text-cq-muted"}`}
			>
				{label}
			</dt>
			<dd
				className={`text-2xl font-bold tabular-nums lg:text-[28px] ${dark ? "text-[#FFFCF4]" : "text-cq-ink"}`}
			>
				{value}
			</dd>
			{note && (
				<dd className="text-[11px] text-cq-muted lg:text-xs">{note}</dd>
			)}
		</div>
	);
}
```

- [ ] **Step 5: Type-check**

Run: `cd apps/web && pnpm exec tsc --noEmit`
Expected: errors only in `components/pass/PassPage.tsx` and `app/pass/preview/page.tsx` (they still pass the old `questLog` prop; both are replaced in Task 4 / Task 7). No errors in the new files.

- [ ] **Step 6: Commit**

```bash
git add apps/web/src/components/pass/content.ts apps/web/src/components/pass/icons.tsx apps/web/src/components/pass/QuestList.tsx apps/web/src/components/pass/ClassPanel.tsx
git commit -m "add quest rows, tab icons and the new pass panel"
```

---

### Task 4: Pass layout, tab bar, Pass tab and welcome sheet

**Files:**
- Create: `apps/web/src/components/pass/PassTabs.tsx`
- Create: `apps/web/src/components/pass/WelcomeSheet.tsx`
- Create: `apps/web/src/app/pass/(tabs)/layout.tsx`
- Create: `apps/web/src/app/pass/(tabs)/page.tsx`
- Delete: `apps/web/src/app/pass/page.tsx`, `apps/web/src/components/pass/PassPage.tsx`, `apps/web/src/components/pass/PassNav.tsx`, `apps/web/src/components/pass/quest-log.ts`, `apps/web/src/components/pass/quest-log.test.ts`

**Interfaces:**
- Consumes: `requirePass`, `getBoard` (Task 2); `ClassPanel`, `PassIcon`, `PASS_COPY` (Task 3); `QuestScroll` (existing, props `hacker: PassHacker`, `hackerClass`, `qrPayload`); `PassBackdrop` (existing, prop `dragon`); `StoryNav` (existing, props `current`, `tone`); `createQRpayload({ userID, createdAt })` from `@/lib/utils/shared/qr`; `grenze`, `grenzeGotisch` from `@/components/schedule/sky/fonts`.
- Produces: routes `/pass` and the shared layout; `PassTabs` (no props); `WelcomeSheet({ order, crest })`.

- [ ] **Step 1: Create `apps/web/src/components/pass/PassTabs.tsx`**

```tsx
"use client";

import { SignOutButton } from "@clerk/nextjs";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/components/storybook/routes";
import { PASS_COPY } from "./content";
import { PassIcon, type PassIconName } from "./icons";

// Tri Nguyen: The four pass tabs, one per route in app/pass/(tabs). short is the phone label, label the desktop one.
const TABS: { href: string; icon: PassIconName; short: string; label: string }[] =
	[
		{ href: ROUTES.pass, icon: "pass", short: "Pass", label: "Hacker Pass" },
		{ href: ROUTES.passQuests, icon: "quests", short: "Quests", label: "Quest Log" },
		{ href: ROUTES.passLeaderboard, icon: "leaderboard", short: "Ranks", label: "Leaderboard" },
		{ href: ROUTES.passPoints, icon: "points", short: "Points", label: "Points" },
	];

// Tri Nguyen: Phones get a fixed bottom bar, desktop a row under StoryNav with Sign out on the right (the desktop nav has no menu).
// Client only to mark the active tab from the URL (usePathname).
export default function PassTabs() {
	const pathname = usePathname();

	return (
		<>
			<nav
				aria-label="Hacker Pass"
				className="relative z-30 hidden h-[52px] items-end justify-center gap-2 border-b border-[#D3BC8E] bg-[#FBF5E6]/75 lg:flex"
			>
				{TABS.map((tab) => (
					<Link
						key={tab.href}
						href={tab.href}
						aria-current={pathname === tab.href ? "page" : undefined}
						className="flex items-center gap-2 border-b-[3px] border-transparent px-[18px] pb-3 pt-2.5 text-[17px] font-medium text-cq-muted hover:text-cq-plum aria-[current=page]:border-[var(--accent)] aria-[current=page]:font-bold aria-[current=page]:text-[var(--accent)]"
					>
						<PassIcon name={tab.icon} className="size-[18px]" />
						{tab.label}
					</Link>
				))}
				<SignOutButton redirectUrl={ROUTES.home}>
					<button
						type="button"
						className="absolute right-12 top-1/2 -translate-y-1/2 text-sm font-semibold text-cq-muted hover:text-cq-plum"
					>
						{PASS_COPY.signOut}
					</button>
				</SignOutButton>
			</nav>

			<nav
				aria-label="Hacker Pass"
				className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-[#D3BC8E] bg-[#FFFCF4] px-3 pb-[max(env(safe-area-inset-bottom),12px)] pt-2 shadow-[0_-4px_14px_rgba(61,35,64,0.08)] lg:hidden"
			>
				{TABS.map((tab) => (
					<Link
						key={tab.href}
						href={tab.href}
						aria-current={pathname === tab.href ? "page" : undefined}
						className="group flex min-h-11 flex-col items-center gap-0.5 text-xs font-medium text-[#A7866A] aria-[current=page]:font-bold aria-[current=page]:text-[var(--accent)]"
					>
						<span className="h-[3px] w-[26px] rounded-full group-aria-[current=page]:bg-[var(--accent)]" />
						<PassIcon name={tab.icon} />
						{tab.short}
					</Link>
				))}
			</nav>
		</>
	);
}
```

- [ ] **Step 2: Create `apps/web/src/components/pass/WelcomeSheet.tsx`**

```tsx
"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { ROUTES } from "@/components/storybook/routes";
import { PASS_COPY } from "./content";

// Tri Nguyen: One-time welcome on /pass?welcome=1, where RegisterForm sends new hackers (Figma Hackers "Flow / 2").
// Closing (button, backdrop or Escape) replaces the URL with /pass, so a refresh or the back button never shows it again.
export default function WelcomeSheet({
	order,
	crest,
}: {
	order: string;
	crest: string;
}) {
	const router = useRouter();
	const button = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		button.current?.focus();
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "Escape")
				router.replace(ROUTES.pass, { scroll: false });
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [router]);

	const close = () => router.replace(ROUTES.pass, { scroll: false });

	return (
		<div
			className="fixed inset-0 z-50 flex items-end bg-cq-ink/50 lg:items-center lg:justify-center"
			onClick={close}
		>
			<div
				role="dialog"
				aria-modal="true"
				aria-labelledby="welcome-title"
				onClick={(event) => event.stopPropagation()}
				className="flex w-full flex-col items-center gap-2.5 rounded-t-[28px] bg-cq-parchment px-6 pb-[max(env(safe-area-inset-bottom),24px)] pt-3 text-center shadow-2xl motion-safe:animate-cq-rise-quick lg:max-w-md lg:rounded-[28px] lg:pb-8"
			>
				<span aria-hidden className="mb-1 h-[5px] w-11 rounded-full bg-[#A7866A]/50 lg:hidden" />
				<Image src={crest} alt="" width={96} height={96} className="size-24 object-contain" />
				<p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-[#8C2F2F]">
					{PASS_COPY.welcomeKicker}
				</p>
				<h2 id="welcome-title" className="font-gotisch text-[28px] font-bold leading-tight text-cq-ink">
					{PASS_COPY.welcomeTitle} {order}
				</h2>
				<p className="text-[15px] leading-snug text-cq-muted">{PASS_COPY.welcomeBody}</p>
				<button
					ref={button}
					type="button"
					onClick={close}
					className="mt-1 h-[52px] w-full rounded-[10px] bg-[var(--accent)] text-base font-bold text-[#FFFCF4] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
				>
					{PASS_COPY.welcomeButton}
				</button>
				<p className="text-[13px] italic text-cq-muted">{PASS_COPY.welcomeHint}</p>
			</div>
		</div>
	);
}
```

Note: `animate-cq-rise-quick` exists in `tailwind.config.js` (`"cq-rise-quick": "cq-rise 0.4s ease-out both"`).

- [ ] **Step 3: Create `apps/web/src/app/pass/(tabs)/layout.tsx`**

```tsx
import type { CSSProperties, ReactNode } from "react";
import { requirePass } from "@/components/pass/load";
import PassBackdrop from "@/components/pass/PassBackdrop";
import PassTabs from "@/components/pass/PassTabs";
import { grenze, grenzeGotisch } from "@/components/schedule/sky/fonts";
import { ROUTES } from "@/components/storybook/routes";
import StoryNav from "@/components/storybook/StoryNav";

// Tri Nguyen: Shared frame for the four Hacker Pass tabs. "(tabs)" is a route group, so URLs stay /pass, /pass/quests, /pass/leaderboard, /pass/points.
// Routing: middleware.ts keeps /pass/* sign-in only (not in publicRoutes); requirePass (components/pass/load.ts) then sends unregistered users to /register.
// --accent is the hacker's class color, used by tabs, buttons and quest icons.
export default async function PassLayout({ children }: { children: ReactNode }) {
	const { hackerClass } = await requirePass();

	return (
		<div
			className={`${grenze.variable} ${grenzeGotisch.variable} min-h-dvh bg-cq-parchment font-grenze text-cq-ink`}
			style={{ "--accent": hackerClass.accent } as CSSProperties}
		>
			<StoryNav current={ROUTES.pass} />
			<PassTabs />
			<main className="relative min-h-[calc(100dvh-4rem)] overflow-hidden pb-28 lg:pb-10">
				<PassBackdrop dragon={hackerClass.dragon} />
				<div className="relative mx-auto max-w-[1104px] px-3 lg:px-6 xl:px-0">
					{children}
				</div>
			</main>
		</div>
	);
}
```

- [ ] **Step 4: Create `apps/web/src/app/pass/(tabs)/page.tsx`**

```tsx
import type { Metadata } from "next";
import ClassPanel from "@/components/pass/ClassPanel";
import { PASS_COPY } from "@/components/pass/content";
import { getBoard, requirePass } from "@/components/pass/load";
import QuestScroll from "@/components/pass/QuestScroll";
import WelcomeSheet from "@/components/pass/WelcomeSheet";
import { createQRpayload } from "@/lib/utils/shared/qr";

export const metadata: Metadata = { title: PASS_COPY.pageTitle };

// Tri Nguyen: /pass, the Pass tab. The card shows the hacker's registration (name, @tag, photo, class) and the check-in QR.
// ?welcome=1 (from RegisterForm) adds the one-time welcome sheet. Any other value is ignored.
export default async function Page({
	searchParams,
}: {
	searchParams: { welcome?: string };
}) {
	const [pass, board] = await Promise.all([requirePass(), getBoard()]);
	const { hacker, hackerClass } = pass;
	const position = board.positions[pass.userId];
	// Tri Nguyen: Same QR payload as the old pass, so the admin scanner (app/admin/scanner) keeps working.
	const qrPayload = createQRpayload({
		userID: pass.userId,
		createdAt: new Date(),
	});

	return (
		<>
			<div className="flex flex-col items-center gap-5 pb-4 pt-2 lg:flex-row lg:items-start lg:gap-[86px] lg:py-10">
				<div className="w-full max-w-[366px] lg:shrink-0">
					<QuestScroll
						hacker={{
							firstName: hacker.firstName,
							lastName: hacker.lastName,
							hackerTag: hacker.hackerTag,
							profilePhoto: hacker.profilePhoto || null,
						}}
						hackerClass={hackerClass}
						qrPayload={qrPayload}
					/>
				</div>
				<ClassPanel
					hackerClass={hackerClass}
					qrPayload={qrPayload}
					quests={pass.quests}
					stats={{
						points: pass.points,
						rank:
							position === undefined
								? null
								: board.rows[position].rank,
						hackers: board.rows.length,
						done: pass.done,
						orderPlace:
							board.orders.findIndex(
								(order) => order.id === hackerClass.id,
							) + 1,
					}}
				/>
			</div>
			{searchParams.welcome === "1" && (
				<WelcomeSheet order={hackerClass.order} crest={hackerClass.crest} />
			)}
		</>
	);
}
```

- [ ] **Step 5: Delete the replaced files**

```bash
git rm apps/web/src/app/pass/page.tsx apps/web/src/components/pass/PassPage.tsx apps/web/src/components/pass/PassNav.tsx apps/web/src/components/pass/quest-log.ts apps/web/src/components/pass/quest-log.test.ts
```

- [ ] **Step 6: Type-check and test**

Run: `cd apps/web && pnpm exec tsc --noEmit && pnpm vitest run src/components/pass`
Expected: the only remaining type errors are in the untracked `app/pass/preview/page.tsx` (fixed locally in Task 7). Tests PASS.

- [ ] **Step 7: Commit**

```bash
git add apps/web/src/components/pass/PassTabs.tsx apps/web/src/components/pass/WelcomeSheet.tsx "apps/web/src/app/pass/(tabs)/layout.tsx" "apps/web/src/app/pass/(tabs)/page.tsx"
git commit -m "move the pass into a tabbed layout with a welcome sheet"
```

---

### Task 5: Quests, Leaderboard and Points tabs

**Files:**
- Create: `apps/web/src/app/pass/(tabs)/quests/page.tsx`
- Create: `apps/web/src/app/pass/(tabs)/leaderboard/page.tsx`
- Create: `apps/web/src/app/pass/(tabs)/points/page.tsx`

**Interfaces:**
- Consumes: `requirePass`, `getBoard` (Task 2); `parseFilter`, `filterQuests`, `groupByPartOfDay`, `BoardRow` (Task 1); `classById` (`./classes`); `QuestList`, `PASS_COPY`, `QUEST_FILTERS`, `PART_LABEL` (Task 3); `ROUTES` (Task 2).
- Produces: routes `/pass/quests`, `/pass/leaderboard`, `/pass/points`.

- [ ] **Step 1: Create `apps/web/src/app/pass/(tabs)/quests/page.tsx`**

```tsx
import c from "config";
import type { Metadata } from "next";
import Link from "next/link";
import { PART_LABEL, PASS_COPY, QUEST_FILTERS } from "@/components/pass/content";
import { requirePass } from "@/components/pass/load";
import { filterQuests, groupByPartOfDay, parseFilter } from "@/components/pass/points";
import QuestList from "@/components/pass/QuestList";
import { ROUTES } from "@/components/storybook/routes";

export const metadata: Metadata = { title: PASS_COPY.questLog };

// Tri Nguyen: /pass/quests, the Quests tab (Figma "M4 Quest Log"). Every event on /schedule, grouped by part of the day.
// ?type= picks a filter chip; parseFilter whitelists it, anything unknown shows all.
export default async function Page({
	searchParams,
}: {
	searchParams: { type?: string };
}) {
	const pass = await requirePass();
	const filter = parseFilter(searchParams.type);
	const groups = groupByPartOfDay(
		filterQuests(pass.quests, filter),
		c.hackathonTimezone,
	);
	const total = pass.quests.length;
	const percent = total ? Math.round((pass.done / total) * 100) : 0;

	return (
		<div className="mx-auto flex max-w-[640px] flex-col gap-5 py-4 lg:py-10">
			<header className="flex items-center justify-between gap-4">
				<div>
					<h1 className="font-gotisch text-4xl font-bold text-cq-ink lg:text-5xl">
						{PASS_COPY.questLog}
					</h1>
					<p className="text-cq-muted">
						{pass.done} of {total} quests done · {PASS_COPY.questHint}
					</p>
				</div>
				<p
					aria-label={`${percent}% done`}
					className="grid size-16 shrink-0 place-items-center rounded-full border-[3px] border-[var(--accent)] bg-[#FFFCF4] font-bold text-[var(--accent)]"
				>
					{percent}%
				</p>
			</header>

			<nav
				aria-label="Filter quests"
				className="flex gap-1 rounded-full border border-[#D3BC8E] bg-[#FFFCF4] p-1"
			>
				{QUEST_FILTERS.map((chip) => (
					<Link
						key={chip.id}
						href={
							chip.id === "all"
								? ROUTES.passQuests
								: `${ROUTES.passQuests}?type=${chip.id}`
						}
						aria-current={chip.id === filter ? "page" : undefined}
						className="flex-1 rounded-full py-2 text-center text-sm font-semibold text-cq-muted hover:text-cq-plum aria-[current=page]:bg-[var(--accent)] aria-[current=page]:text-[#FFFCF4]"
					>
						{chip.label}
					</Link>
				))}
			</nav>

			{groups.length === 0 ? (
				<p className="rounded-2xl border-[1.5px] border-[#D3BC8E] bg-[#FBF5E6]/95 p-6 text-center text-cq-muted">
					{total ? PASS_COPY.noFilterMatch : PASS_COPY.noQuests}
				</p>
			) : (
				groups.map((group) => (
					<section key={group.part} aria-labelledby={`quests-${group.part}`}>
						<h2
							id={`quests-${group.part}`}
							className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-cq-muted"
						>
							{PART_LABEL[group.part]}
						</h2>
						<div className="rounded-2xl border-[1.5px] border-[#D3BC8E] bg-[#FBF5E6]/95 px-4 lg:px-6">
							<QuestList quests={group.quests} />
						</div>
					</section>
				))
			)}
		</div>
	);
}
```

- [ ] **Step 2: Create `apps/web/src/app/pass/(tabs)/leaderboard/page.tsx`**

```tsx
import type { Metadata } from "next";
import Image from "next/image";
import { classById } from "@/components/pass/classes";
import { PASS_COPY } from "@/components/pass/content";
import { getBoard, requirePass } from "@/components/pass/load";
import type { BoardRow } from "@/components/pass/points";

export const metadata: Metadata = { title: PASS_COPY.leaderboard };

const CARD =
	"rounded-2xl border-[1.5px] border-[#D3BC8E] bg-[#FBF5E6]/95 px-4 py-4 lg:px-6";

// Tri Nguyen: /pass/leaderboard, the Ranks tab (Figma "M5 Leaderboard"). Data: getBoard (load.ts), cached 30 s for everyone.
// Shows the Orders race (total points per class), the top 10 by @tag, and the viewer's own row pinned below when outside the top 10.
// Rows are keyed by rank and index, never by Clerk ID, so no account IDs reach the browser.
export default async function Page() {
	const [pass, board] = await Promise.all([requirePass(), getBoard()]);
	const mine = board.positions[pass.userId];
	const best = Math.max(1, ...board.orders.map((order) => order.points));

	return (
		<div className="mx-auto flex max-w-[640px] flex-col gap-5 py-4 lg:py-10">
			<h1 className="font-gotisch text-4xl font-bold text-cq-ink lg:text-5xl">
				{PASS_COPY.leaderboard}
			</h1>

			<section aria-labelledby="orders-title" className={CARD}>
				<h2 id="orders-title" className="pb-2 font-gotisch text-2xl font-semibold text-cq-ink">
					{PASS_COPY.ordersRace}
				</h2>
				<ol className="flex flex-col gap-3">
					{board.orders.map((order, index) => {
						const k = classById(order.id);
						return (
							<li key={order.id} className="flex items-center gap-3">
								<span className="w-5 text-center font-bold text-cq-muted">{index + 1}</span>
								<Image src={k.crest} alt="" width={36} height={36} className="size-9 object-contain" />
								<div className="min-w-0 flex-1">
									<p className="font-semibold text-cq-ink">{k.order}</p>
									<div className="h-2 overflow-hidden rounded-full bg-cq-sand">
										<div
											className="h-full rounded-full"
											style={{ width: `${(order.points / best) * 100}%`, background: k.accent }}
										/>
									</div>
								</div>
								<p className="font-bold tabular-nums text-cq-ink">{order.points}</p>
							</li>
						);
					})}
				</ol>
			</section>

			<section aria-labelledby="top-title" className={CARD}>
				<div className="flex items-baseline justify-between pb-1">
					<h2 id="top-title" className="font-gotisch text-2xl font-semibold text-cq-ink">
						{PASS_COPY.topQuesters}
					</h2>
					<p className="text-xs text-cq-muted">
						{board.rows.length} hackers · {PASS_COPY.boardNote}
					</p>
				</div>
				<ol>
					{board.rows.slice(0, 10).map((row, index) => (
						<Row key={index} row={row} isMe={index === mine} />
					))}
				</ol>
				{mine !== undefined && mine >= 10 && (
					<ol className="mt-2 border-t-2 border-dashed border-[#D3BC8E]">
						<Row row={board.rows[mine]} isMe />
					</ol>
				)}
			</section>

			<p className="text-center text-xs text-cq-muted">
				{PASS_COPY.pointsRule}
			</p>
		</div>
	);
}

// Tri Nguyen: One leaderboard line. Hackers who turned off "searchable" in /settings show as "Hidden hacker".
function Row({ row, isMe }: { row: BoardRow; isMe: boolean }) {
	const k = classById(row.classId);
	return (
		<li
			aria-current={isMe ? "true" : undefined}
			className="flex items-center gap-3 border-t border-[#D3BC8E]/70 py-2.5 first:border-t-0 aria-[current=true]:-mx-2 aria-[current=true]:rounded-lg aria-[current=true]:bg-[var(--accent)]/10 aria-[current=true]:px-2"
		>
			<span className="w-7 text-center font-bold tabular-nums text-cq-muted">{row.rank}</span>
			<Image src={k.crest} alt={k.order} width={28} height={28} className="size-7 object-contain" />
			<span className="min-w-0 flex-1 truncate font-semibold text-cq-ink">
				{row.tag ? `@${row.tag}` : PASS_COPY.hiddenHacker}
				{isMe && <span className="ml-2 text-xs font-bold text-[var(--accent)]">{PASS_COPY.you}</span>}
			</span>
			<span className="font-bold tabular-nums text-cq-ink">{row.points}</span>
		</li>
	);
}
```

- [ ] **Step 3: Create `apps/web/src/app/pass/(tabs)/points/page.tsx`**

```tsx
import c from "config";
import { formatInTimeZone } from "date-fns-tz";
import type { Metadata } from "next";
import { PASS_COPY } from "@/components/pass/content";
import { requirePass } from "@/components/pass/load";

export const metadata: Metadata = { title: PASS_COPY.points };

// Tri Nguyen: /pass/points, the Points tab (Figma "M6 Points History"). Every point this hacker has and why, newest first.
// The list is the same data the total is added up from (summarizeHacker in points.ts), so the two always match.
export default async function Page() {
	const pass = await requirePass();

	return (
		<div className="mx-auto flex max-w-[640px] flex-col gap-5 py-4 lg:py-10">
			<header className="rounded-2xl border-[1.5px] border-cq-gold bg-cq-ink p-5 text-[#FFFCF4]">
				<p className="text-xs font-semibold uppercase tracking-[0.18em] text-cq-gold">
					{PASS_COPY.yourPoints}
				</p>
				<h1 className="font-gotisch text-5xl font-bold tabular-nums">{pass.points}</h1>
				<p className="text-sm text-cq-parchment/80">{PASS_COPY.pointsRule}</p>
			</header>

			<section
				aria-labelledby="history-title"
				className="rounded-2xl border-[1.5px] border-[#D3BC8E] bg-[#FBF5E6]/95 px-4 py-4 lg:px-6"
			>
				<h2 id="history-title" className="pb-1 font-gotisch text-2xl font-semibold text-cq-ink">
					{PASS_COPY.pointsHistory}
				</h2>
				{pass.ledger.length === 0 ? (
					<p className="py-3 text-cq-muted">{PASS_COPY.noPoints}</p>
				) : (
					<ol>
						{pass.ledger.map((entry) => (
							<li
								key={entry.key}
								className="flex items-center justify-between gap-3 border-t border-[#D3BC8E]/70 py-3 first:border-t-0"
							>
								<div className="min-w-0">
									<p className="font-semibold text-cq-ink">{entry.title}</p>
									<p className="text-sm text-cq-muted">
										{entry.detail} ·{" "}
										{formatInTimeZone(entry.at, c.hackathonTimezone, "EEE h:mm a")}
									</p>
								</div>
								<p className={`shrink-0 font-bold tabular-nums ${entry.points ? "text-cq-ink" : "text-[#B07F22]"}`}>
									{entry.label}
								</p>
							</li>
						))}
					</ol>
				)}
			</section>
		</div>
	);
}
```

- [ ] **Step 4: Type-check**

Run: `cd apps/web && pnpm exec tsc --noEmit`
Expected: no errors in the three new pages.

- [ ] **Step 5: Commit**

```bash
git add "apps/web/src/app/pass/(tabs)/quests" "apps/web/src/app/pass/(tabs)/leaderboard" "apps/web/src/app/pass/(tabs)/points"
git commit -m "add quests, leaderboard and points tabs"
```

---

### Task 6: Nav button, phone menu class card, redirects, docs

**Files:**
- Modify: `apps/web/src/components/storybook/StoryNav.tsx`
- Modify: `apps/web/src/components/storybook/StoryNavMenu.tsx`
- Modify: `apps/web/next.config.mjs`
- Modify: `apps/web/src/app/register/page.tsx:23`
- Modify: `apps/web/src/components/registration/RegisterForm.tsx` (the `router.push("/dash")` line)
- Modify: `apps/web/src/components/pass/README.md`, `apps/web/src/components/storybook/README.md`

**Interfaces:**
- Consumes: `loadPass` (Task 2); `PassIcon` (Task 3); `ROUTES` (Task 2).
- Produces: `MenuCard` type exported from `StoryNavMenu.tsx`: `{ crest: string; order: string; name: string; points: number; done: number; quests: number }`; `StoryNavMenu` gains optional prop `card?: MenuCard | null`.

- [ ] **Step 1: StoryNav** — in `apps/web/src/components/storybook/StoryNav.tsx`:

Replace the import line `import { getUser } from "db/functions";` with:

```ts
import { loadPass } from "@/components/pass/load";
```

Replace the comment line that starts `// The button says "Apply now"` with:

```ts
// The button says "Apply now" (goes to /register, which sends signed out visitors to sign up first). Registered hackers see "Hacker Pass" (/pass) instead,
// and their phone menu opens with a class card (loadPass, shared with the pass tabs, so a /pass page does not read the database twice).
```

Replace these lines:

```ts
	const { userId } = await auth();
	const isRegistered = userId ? Boolean(await getUser(userId)) : false;
	const cta = isRegistered
		? { label: "Dashboard", href: "/dash" }
		: { label: "Apply now", href: ROUTES.register };
```

with:

```ts
	const { userId } = await auth();
	const pass = userId ? await loadPass(userId) : null;
	const cta = pass
		? { label: "Hacker Pass", href: ROUTES.pass }
		: { label: "Apply now", href: ROUTES.register };
	// Tri Nguyen: Only these few fields go to the client menu, never the full hacker record.
	const card = pass && {
		crest: pass.hackerClass.crest,
		order: pass.hackerClass.order,
		name: `${pass.hacker.firstName} ${pass.hacker.lastName}`,
		points: pass.points,
		done: pass.done,
		quests: pass.quests.length,
	};
```

Replace `<StoryNavMenu links={NAV_LINKS} cta={cta} tone={tone} />` with:

```tsx
				<StoryNavMenu
					links={NAV_LINKS}
					cta={cta}
					tone={tone}
					card={card}
				/>
```

- [ ] **Step 2: StoryNavMenu** — in `apps/web/src/components/storybook/StoryNavMenu.tsx`:

Add imports after `import { usePathname } from "next/navigation";`:

```ts
import { SignOutButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { PassIcon } from "@/components/pass/icons";
import { ROUTES } from "./routes";
```

Replace the props type:

```ts
type StoryNavMenuProps = {
	links: NavLink[];
	cta: NavLink;
	tone: NavTone;
	card?: MenuCard | null;
};

// Tri Nguyen: Class card at the top of the menu for registered hackers (Figma Hackers "Flow / 3"). Built in StoryNav from loadPass.
export type MenuCard = {
	crest: string;
	order: string;
	name: string;
	points: number;
	done: number;
	quests: number;
};
```

Change the signature to `export default function StoryNavMenu({ links, cta, tone, card }: StoryNavMenuProps) {` and update the comment above it to add one line:

```ts
// Tapping the button only opens the menu; hackers leave the pass by tapping a regular link. Registered hackers also get the class card and Sign out.
```

Inside the `<nav id={panelId} ...>`, insert before `<ul className="flex flex-col">`:

```tsx
				{card && (
					<div className="mb-3 flex flex-col gap-3 rounded-[14px] border-[1.5px] border-cq-gold bg-cq-ink p-3.5">
						<div className="flex items-center gap-3">
							<Image
								src={card.crest}
								alt=""
								width={52}
								height={52}
								className="size-[52px] object-contain"
							/>
							<div className="min-w-0">
								<p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-cq-gold">
									Your class
								</p>
								<p className="font-gotisch text-[22px] font-bold leading-tight text-[#FFFCF4]">
									{card.order}
								</p>
								<p className="text-[13px] text-cq-parchment/80">
									{card.name} · {card.points} points
								</p>
							</div>
						</div>
						{[
							{
								href: ROUTES.passQuests,
								icon: "quests" as const,
								label: "Quest Log",
								note: `${card.done} of ${card.quests} done`,
							},
							{
								href: ROUTES.passLeaderboard,
								icon: "leaderboard" as const,
								label: "Leaderboard",
								note: "See the Orders race",
							},
						].map((item) => (
							<Link
								key={item.href}
								href={item.href}
								onClick={() => setIsOpen(false)}
								className="flex items-center gap-3 rounded-[10px] bg-[#FFFCF4]/10 px-3.5 py-3 text-[#FFFCF4] hover:bg-[#FFFCF4]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold"
							>
								<PassIcon name={item.icon} className="size-5 text-cq-gold" />
								<span className="flex-1">
									<span className="block font-bold">{item.label}</span>
									<span className="block text-[13px] text-cq-parchment/75">
										{item.note}
									</span>
								</span>
								<span aria-hidden>›</span>
							</Link>
						))}
					</div>
				)}
```

After the closing `</div>` of the CTA wrapper (the `<div className="mt-3 flex justify-center" ...>` block), insert:

```tsx
				{card && (
					<SignOutButton redirectUrl={ROUTES.home}>
						<button
							type="button"
							className={`mx-auto mt-3 block rounded-lg px-3 py-2 text-sm font-semibold ${colors.link}`}
						>
							Sign out
						</button>
					</SignOutButton>
				)}
```

- [ ] **Step 3: Redirect `/dash`** — in `apps/web/next.config.mjs`, add inside `nextConfig` after `transpilePackages: ["db"],`:

```js
	// Tri Nguyen: The old dashboard is replaced by the Hacker Pass tabs. 307 (not permanent) so it can be undone without browsers remembering it.
	// app/dash is kept in the repo for now but is no longer reachable.
	async redirects() {
		return [{ source: "/dash/:path*", destination: "/pass", permanent: false }];
	},
```

- [ ] **Step 4: Register goes to the pass** — in `apps/web/src/app/register/page.tsx` replace `if (registration) return redirect("/dash");` with:

```ts
	// Tri Nguyen: Already registered → straight to the Hacker Pass (no approval or RSVP step for CodeQuantum).
	if (registration) return redirect("/pass");
```

In `apps/web/src/components/registration/RegisterForm.tsx` replace `router.push("/dash");` with:

```ts
						// Tri Nguyen: New hackers land on their pass with the one-time welcome sheet (components/pass/WelcomeSheet.tsx).
						router.push("/pass?welcome=1");
```

- [ ] **Step 5: Docs** — replace `apps/web/src/components/pass/README.md` with:

```md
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

All four share `app/pass/(tabs)/layout.tsx`: it runs `requirePass` (signed out → `/sign-in`, not registered → `/register`), draws `StoryNav`, the tab bar (`PassTabs.tsx`) and the backdrop. `middleware.ts` also keeps `/pass/*` sign-in only (not in `publicRoutes`).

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
```

In `apps/web/src/components/storybook/README.md`:
- Replace `registered hackers to \`/dash\`` with `registered hackers to \`/pass\``.
- Replace `Hackers who already registered see "Dashboard" (\`/dash\`) instead` with `Registered hackers see "Hacker Pass" (\`/pass\`) instead, and the phone menu adds a class card (Quest Log, Leaderboard) and Sign out. See \`components/pass/README.md\` for the pass routes`.

(Keep the table column padding consistent with the rows around it.)

- [ ] **Step 6: Type-check, lint, test**

Run: `cd apps/web && pnpm exec tsc --noEmit && pnpm lint && pnpm vitest run`
Expected: type errors only in the untracked preview page; lint clean for changed files; all tests PASS.

- [ ] **Step 7: Commit**

```bash
git add apps/web/src/components/storybook/StoryNav.tsx apps/web/src/components/storybook/StoryNavMenu.tsx apps/web/next.config.mjs apps/web/src/app/register/page.tsx apps/web/src/components/registration/RegisterForm.tsx apps/web/src/components/pass/README.md apps/web/src/components/storybook/README.md
git commit -m "nav opens the hacker pass and dash redirects to it"
```

---

### Task 7: Local preview fix and full verification

**Files:**
- Modify (local only, NOT committed): `apps/web/src/app/pass/preview/page.tsx`

- [ ] **Step 1: Keep the untracked preview compiling** — replace its body so it uses the new panel (dev-only sample data, no database):

```tsx
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import ClassPanel from "@/components/pass/ClassPanel";
import { getHackerClass } from "@/components/pass/classes";
import PassBackdrop from "@/components/pass/PassBackdrop";
import { summarizeHacker } from "@/components/pass/points";
import QuestScroll from "@/components/pass/QuestScroll";
import { grenze, grenzeGotisch } from "@/components/schedule/sky/fonts";

// Tri Nguyen: Dev-only preview of the pass with sample data, so the card can be checked without registering. ?class=0|1|2 picks Knight, Wizard, or Archer.
export default function Page({
	searchParams,
}: {
	searchParams: { class?: string };
}) {
	if (process.env.NODE_ENV === "production") notFound();

	const hackerClass = getHackerClass(Number(searchParams.class ?? 0));
	const now = new Date();
	const at = (hours: number) => new Date(now.getTime() + hours * 36e5);
	const sample = [
		{ id: 1, title: "Check-in & Breakfast", type: "Meal", startTime: at(-4), endTime: at(-3) },
		{ id: 2, title: "Opening Ceremony", type: "Ceremony", startTime: at(-3), endTime: at(-2) },
		{ id: 3, title: "Intro to AI Workshop", type: "Workshop", startTime: at(-0.5), endTime: at(1) },
		{ id: 4, title: "Cloud Workshop", type: "Workshop", startTime: at(2), endTime: at(3) },
	].map((event) => ({ ...event, location: "Room 2.01", description: "", host: null, hidden: false }));
	const summary = summarizeHacker(sample, sample, [{ eventID: 2, updatedAt: at(-2.5) }], at(-4), now);

	return (
		<div
			className={`${grenze.variable} ${grenzeGotisch.variable} min-h-dvh bg-cq-parchment font-grenze text-cq-ink`}
			style={{ "--accent": hackerClass.accent } as CSSProperties}
		>
			<main className="relative min-h-dvh overflow-hidden">
				<PassBackdrop dragon={hackerClass.dragon} />
				<div className="relative mx-auto flex max-w-[1104px] flex-col items-center gap-5 px-3 py-4 lg:flex-row lg:items-start lg:gap-[86px] lg:px-6 lg:py-10">
					<div className="w-full max-w-[366px] lg:shrink-0">
						<QuestScroll
							hacker={{ firstName: "Tri", lastName: "Nguyen", hackerTag: "tri", profilePhoto: null }}
							hackerClass={hackerClass}
							qrPayload="preview-only"
						/>
					</div>
					<ClassPanel
						hackerClass={hackerClass}
						qrPayload="preview-only"
						quests={summary.quests}
						stats={{ points: summary.points, rank: 12, hackers: 200, done: summary.done, orderPlace: 2 }}
					/>
				</div>
			</main>
		</div>
	);
}
```

Note: `/pass/preview` sits outside the `(tabs)` group, so it does not get the tabs layout or the registration guard (still sign-in only through middleware, and 404 in production).

- [ ] **Step 2: Full verification**

Run from `apps/web`:

```bash
pnpm vitest run
pnpm exec tsc --noEmit
pnpm lint
pnpm build
```

Expected: all tests PASS, zero type errors, lint clean, build succeeds and lists `/pass`, `/pass/quests`, `/pass/leaderboard`, `/pass/points` as dynamic (ƒ) routes.

- [ ] **Step 3: Security self-check**

Run: `cd apps/web && grep -rn "clerkID\|positions" "src/app/pass/(tabs)" src/components/pass/*.tsx`
Expected: `positions` is only read on the server pages (`board.positions[pass.userId]`); no `.tsx` renders a `clerkID` or uses it as a `key`.

- [ ] **Step 4: Commit any fixes** (never `git add` the preview folder)

```bash
git status --short
git add <only files changed to fix verification failures>
git commit -m "fix pass build issues"
```

(Skip the commit when nothing changed.)

---

### Task 8: End-to-end check in Chrome (controller, with Tri)

Done by the main session with Claude in Chrome against the running dev server (`http://localhost:3001`). Signing in needs Tri's own login: Tri signs in in Chrome; the agent never types passwords.

- [ ] Signed out, 1440 wide: `/` nav button says "Apply now"; `/pass` and `/pass/points` go to sign-in.
- [ ] Signed out, 390 wide: ☰ opens the plain menu (no class card, no Sign out); ✕ closes it without navigating.
- [ ] Signed in and registered, 1440: nav button says "Hacker Pass" and opens `/pass`; tab row shows four tabs with the active one underlined in the class color; each tab URL loads; Sign out on the tab row returns to `/` at the hero with "Apply now".
- [ ] Signed in, 390: bottom tab bar on all four tabs; content is not hidden behind it; ☰ shows the class card (crest, order, name · points), Quest Log and Leaderboard shortcuts go to their tabs, regular links leave the pass, Hacker Pass button returns, Sign out works.
- [ ] `/pass?welcome=1` shows the welcome sheet; button, backdrop and Escape close it and the URL becomes `/pass`; refresh does not show it again.
- [ ] `/dash`, `/dash/pass`, `/dash/schedule` redirect to `/pass`.
- [ ] `/pass/quests` lists the same events, titles, times and rooms as `/schedule`, labeled with their type; filter chips work; `?type=<script>` shows "All".
- [ ] Points: totals on `/pass`, `/pass/points` and the ☰ card match; ledger lines add up to the total; meal rows say "Meal".
- [ ] Leaderboard: top 10 show @tag, crest and points only; own row highlighted (pinned below when outside the top 10); page source / RSC payload (`view-source:` or network tab) contains no Clerk IDs (`user_` prefix) or emails.
- [ ] `/register` while registered redirects to `/pass`.
- [ ] No console errors on any tab.

Data note: if the dev database has no events or scans, ask Tri before adding any test data (it may be the shared Turso database).
