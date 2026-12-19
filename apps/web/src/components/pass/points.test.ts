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
	it("ignores object prototype names", () => {
		expect(pointsFor("constructor")).toBe(25);
		expect(pointsFor("toString")).toBe(25);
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

	it("treats start and end as live, just outside as upcoming or missed", () => {
		const status = (now: Date) =>
			summarizeHacker(all, [workshop], [], null, now).quests[0].status;
		expect(status(workshop.startTime)).toBe("live");
		expect(status(workshop.endTime)).toBe("live");
		expect(status(new Date(workshop.endTime.getTime() + 1))).toBe("missed");
		expect(status(new Date(workshop.startTime.getTime() - 1))).toBe(
			"upcoming",
		);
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
	it("falls back to th after the third place", () => {
		expect(ordinal(4)).toBe("4th");
	});
});
