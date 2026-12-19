import { describe, expect, it } from "vitest";
import { type HallEvent, summarizeHall } from "./hall";

const at = (h: number, m = 0) => new Date(Date.UTC(2026, 0, 1, h, m));
const ev = (
	id: number,
	type: string,
	start: number,
	end: number,
): HallEvent => ({
	id,
	title: `Event ${id}`,
	type,
	location: "Hall",
	startTime: at(start),
	endTime: at(end),
});

const base = {
	questEvents: [
		ev(1, "Workshop", 9, 10),
		ev(2, "Meal", 12, 13),
		ev(3, "Workshop", 14, 15),
		ev(4, "Social", 17, 18),
	],
	scanCounts: [
		{ eventID: 1, count: 30 },
		{ eventID: 2, count: 90 },
		{ eventID: 3, count: 12 },
	],
	checkedIn: 120,
	hackers: 200,
	rsvped: 150,
	pointsGiven: 5000,
	recentScans: [],
	recentCheckins: [],
};

describe("summarizeHall", () => {
	it("picks the event running now as live with its check-ins", () => {
		const { live } = summarizeHall(base, at(14, 30));
		expect(live?.status).toBe("live");
		expect(live?.event.id).toBe(3);
		expect(live?.checkedIn).toBe(12);
	});

	it("falls back to the next upcoming event", () => {
		const { live } = summarizeHall(base, at(10, 30));
		expect(live?.status).toBe("next");
		expect(live?.event.id).toBe(2);
		expect(live?.checkedIn).toBe(90);
	});

	it("is null when nothing is left", () => {
		expect(summarizeHall(base, at(20)).live).toBeNull();
	});

	it("counts zero check-ins for an event nobody scanned", () => {
		expect(summarizeHall(base, at(17, 30)).live?.checkedIn).toBe(0);
	});

	it("works out the stats", () => {
		const { stats } = summarizeHall(base, at(14, 30));
		expect(stats).toEqual({
			checkedIn: 120,
			hackers: 200,
			rsvped: 150,
			pointsGiven: 5000,
			workshopsDone: 1,
			workshops: 2,
			meals: 90,
		});
	});

	it("merges scans and door check-ins newest first, max 8", () => {
		const person = { firstName: "Ada", lastName: "Lovelace", email: "a@b.c", group: 2 };
		const recentScans = Array.from({ length: 6 }, (_, i) => ({
			...person,
			at: at(10, i * 2),
			event: "Workshop A",
			type: "Workshop",
		}));
		const recentCheckins = Array.from({ length: 6 }, (_, i) => ({
			...person,
			at: at(10, i * 2 + 1),
		}));
		const { recent } = summarizeHall(
			{ ...base, recentScans, recentCheckins },
			at(20),
		);
		expect(recent).toHaveLength(8);
		expect(recent[0]).toMatchObject({
			name: "Ada Lovelace",
			label: "Door check-in",
			type: null,
		});
		expect(recent[1]).toMatchObject({ label: "Workshop A", type: "Workshop" });
		expect(recent[0].at.getTime()).toBeGreaterThan(recent[1].at.getTime());
	});
});
