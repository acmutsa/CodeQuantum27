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
	// Tri Nguyen: hasOwn so names like "constructor" can't read the object prototype.
	return Object.hasOwn(POINTS_BY_TYPE, type)
		? POINTS_BY_TYPE[type]
		: POINTS_BY_TYPE.Other;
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
