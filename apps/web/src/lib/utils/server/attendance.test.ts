import { describe, expect, it } from "vitest";
import { buildAttendanceRows } from "./attendance";

const who = {
	firstName: "Ada",
	lastName: "Lovelace",
	email: "ada@x.com",
	hackerTag: "ada",
};

describe("buildAttendanceRows", () => {
	it("merges scans and door check-ins oldest first in the given timezone", () => {
		const rows = buildAttendanceRows(
			[
				{
					...who,
					at: new Date("2026-01-01T18:30:00Z"),
					event: "Intro",
					type: "Workshop",
				},
			],
			[{ ...who, at: new Date("2026-01-01T15:05:00Z") }],
			"America/Los_Angeles",
		);
		expect(rows.map((r) => [r.event, r.event_type, r.time])).toEqual([
			["Door check-in", "Check-in", "2026-01-01 07:05"],
			["Intro", "Workshop", "2026-01-01 10:30"],
		]);
	});

	it("skips null check-ins and exposes only the csv columns", () => {
		const rows = buildAttendanceRows([], [{ ...who, at: null }], "UTC");
		expect(rows).toEqual([]);
		const [row] = buildAttendanceRows(
			[{ ...who, at: new Date(0), event: "E", type: "Meal" }],
			[],
			"UTC",
		);
		expect(Object.keys(row)).toEqual([
			"first_name",
			"last_name",
			"email",
			"hacker_tag",
			"event",
			"event_type",
			"time",
		]);
	});
});
