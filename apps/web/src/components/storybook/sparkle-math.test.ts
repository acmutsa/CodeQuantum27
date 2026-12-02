import { describe, expect, it } from "vitest";
import {
	SPARKLE_INNER_RATIO,
	SPARKLE_SIZES,
	placeSkyStars,
	placeSparkles,
	sparklePoints,
} from "./sparkle-math";

describe("sparkle star", () => {
	it("starts at the top point and has 8 corners", () => {
		const corners = sparklePoints(8);
		expect(corners).toHaveLength(8);
		expect(corners[0]).toEqual([8, 0]);
		expect(corners[2]).toEqual([16, 8]);
		expect(corners[4]).toEqual([8, 16]);
		expect(corners[6]).toEqual([0, 8]);
	});

	it("puts the inner corners at 0.32 of the radius", () => {
		const r = 10;
		sparklePoints(r).forEach(([x, y], i) => {
			const distance = Math.hypot(x - r, y - r);
			const expected = i % 2 === 0 ? r : r * SPARKLE_INNER_RATIO;
			expect(distance).toBeCloseTo(expected, 2);
		});
	});
});

describe("sparkle placement", () => {
	// Tri Nguyen: A straight road going down, so the normal points along x.
	const line = (d: number) => ({ x: 100, y: d });

	it("places about one sparkle per spacing, capped at max", () => {
		expect(placeSparkles(1000, line, { spacing: 200 })).toHaveLength(5);
		expect(placeSparkles(100000, line, { max: 30 })).toHaveLength(30);
	});

	it("alternates sides, stays off the road, and uses Figma sizes", () => {
		const sparkles = placeSparkles(1000, line, { offset: 20 });
		sparkles.forEach((s, i) => {
			expect(Math.sign(s.x - 100)).toBe(i % 2 === 0 ? -1 : 1);
			expect(Math.abs(s.x - 100)).toBeGreaterThanOrEqual(20);
			expect(SPARKLE_SIZES).toContain(s.size);
		});
	});

	it("is the same every time", () => {
		expect(placeSparkles(800, line)).toEqual(placeSparkles(800, line));
	});
});

describe("sky stars", () => {
	it("is the same on every call (server and client match)", () => {
		expect(placeSkyStars(10, 3)).toEqual(placeSkyStars(10, 3));
	});

	it("stays in the box, in the size range, and out of the clear middle", () => {
		const stars = placeSkyStars(40, 1, { min: 11, max: 34, clear: 0.4 });
		stars.forEach(({ x, y, size, delay }) => {
			expect(x).toBeGreaterThanOrEqual(0);
			expect(x).toBeLessThanOrEqual(100);
			expect(x <= 30 || x >= 70).toBe(true);
			expect(y).toBeGreaterThanOrEqual(0);
			expect(y).toBeLessThan(100);
			expect(size).toBeGreaterThanOrEqual(11);
			expect(size).toBeLessThanOrEqual(34);
			expect(delay).toBeLessThanOrEqual(0);
		});
	});

	it("spreads even the first few stars over both halves", () => {
		const firstFive = placeSkyStars(5, 2).map((s) => s.x);
		expect(firstFive.some((x) => x < 50)).toBe(true);
		expect(firstFive.some((x) => x >= 50)).toBe(true);
	});
});
