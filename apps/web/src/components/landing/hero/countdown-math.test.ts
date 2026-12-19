import { describe, expect, it } from "vitest";
import { timeLeft } from "./countdown-math";

const T = Date.UTC(2027, 1, 20, 6);

describe("timeLeft", () => {
	it("splits the gap into days, hours, minutes, and seconds", () => {
		const gap = ((2 * 24 + 3) * 60 + 4) * 60_000 + 5_000;
		expect(timeLeft(T, T - gap)).toEqual({
			days: 2,
			hours: 3,
			minutes: 4,
			seconds: 5,
		});
	});

	it("drops a partial second", () => {
		expect(timeLeft(T, T - 1_500)).toEqual({
			days: 0,
			hours: 0,
			minutes: 0,
			seconds: 1,
		});
	});

	it("is null at and after the start", () => {
		expect(timeLeft(T, T)).toBeNull();
		expect(timeLeft(T, T + 1)).toBeNull();
	});
});
