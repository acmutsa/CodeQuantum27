import { describe, expect, it } from "vitest";
import {
	angleForIndex,
	nearestIndex,
	normalizeAngle,
	type PaneLayout,
	paneLayout,
	relativeAngle,
	rotationToIndex,
	snapRotation,
	wheelGeometry,
} from "./wheel-math";

// Tri Nguyen: The landing page wheel has 12 members, so one step is 30°.
const COUNT = 12;

describe("angleForIndex", () => {
	it("spaces members evenly around the wheel", () => {
		expect(angleForIndex(0, COUNT)).toBe(0);
		expect(angleForIndex(3, COUNT)).toBe(90);
		expect(angleForIndex(11, COUNT)).toBe(330);
	});
});

describe("normalizeAngle", () => {
	it("wraps into [-180, 180)", () => {
		expect(normalizeAngle(0)).toBe(0);
		expect(normalizeAngle(190)).toBe(-170);
		expect(normalizeAngle(-190)).toBe(170);
		expect(normalizeAngle(720 + 30)).toBe(30);
		expect(normalizeAngle(180)).toBe(-180);
	});
});

describe("relativeAngle", () => {
	it("is 0 for the front member and takes the short way around", () => {
		expect(relativeAngle(3, 90, COUNT)).toBe(0);
		expect(relativeAngle(4, 90, COUNT)).toBe(30);
		expect(relativeAngle(0, 330, COUNT)).toBe(30);
		expect(relativeAngle(11, 0, COUNT)).toBe(-30);
	});
});

describe("nearestIndex", () => {
	it("rounds to the closest member and wraps both ways", () => {
		expect(nearestIndex(90, COUNT)).toBe(3);
		expect(nearestIndex(100, COUNT)).toBe(3);
		expect(nearestIndex(106, COUNT)).toBe(4);
		expect(nearestIndex(-30, COUNT)).toBe(11);
		expect(nearestIndex(360 * 3 + 60, COUNT)).toBe(2);
	});
});

describe("rotationToIndex and snapRotation", () => {
	it("turns the short way to a member", () => {
		expect(rotationToIndex(0, 11, COUNT)).toBe(-30);
		expect(rotationToIndex(360, 1, COUNT)).toBe(390);
		expect(nearestIndex(rotationToIndex(47, 8, COUNT), COUNT)).toBe(8);
	});

	it("snaps to the closest step", () => {
		expect(snapRotation(44, COUNT)).toBe(30);
		expect(snapRotation(46, COUNT)).toBe(60);
		expect(snapRotation(-14, COUNT)).toBeCloseTo(0);
	});
});

describe("paneLayout", () => {
	it("puts the front pane at full size, on top, at the origin", () => {
		const front = paneLayout(0, 430, 160);
		expect(front).toMatchObject({ x: 0, y: 0, scale: 1, opacity: 1 });
	});

	it("matches the Figma desktop sizes for the first three steps", () => {
		expect(paneLayout(30, 430, 160).scale * 160).toBeCloseTo(124, 0);
		expect(paneLayout(60, 430, 160).scale * 160).toBeCloseTo(97.6, 0);
		expect(paneLayout(90, 430, 160).scale * 160).toBeCloseTo(76, 0);
	});

	it("mirrors left and right", () => {
		const right = paneLayout(45, 430, 160);
		const left = paneLayout(-45, 430, 160);
		expect(left.x).toBeCloseTo(-right.x);
		expect(left.y).toBeCloseTo(right.y);
		expect(left.scale).toBeCloseTo(right.scale);
	});

	it("gets smaller, higher, fainter, and further back away from the front", () => {
		let previous = paneLayout(0, 430, 160);
		for (let angle = 15; angle <= 180; angle += 15) {
			const pane = paneLayout(angle, 430, 160);
			expect(pane.scale).toBeLessThan(previous.scale);
			expect(pane.y).toBeLessThan(previous.y);
			expect(pane.opacity).toBeLessThanOrEqual(previous.opacity);
			expect(pane.zIndex).toBeLessThanOrEqual(previous.zIndex);
			previous = pane;
		}
		expect(paneLayout(180, 430, 160).opacity).toBe(0);
	});

	it("keeps neighbors one stop apart however many members share the wheel", () => {
		const expectSameSpot = (a: PaneLayout, b: PaneLayout) => {
			for (const key of ["x", "y", "scale", "opacity"] as const) {
				expect(a[key]).toBeCloseTo(b[key]);
			}
		};
		for (const count of [12, 17, 24]) {
			const step = 360 / count;
			expectSameSpot(
				paneLayout(step, 430, 160, 0, count),
				paneLayout(30, 430, 160),
			);
			expectSameSpot(
				paneLayout(2 * step, 430, 160, 0, count),
				paneLayout(60, 430, 160),
			);
			expect(paneLayout(180, 430, 160, 0, count).opacity).toBe(0);
		}
	});

	it("uses the tighter phone sizes when compact", () => {
		expect(paneLayout(30, 178, 132, 1).scale * 132).toBeCloseTo(90, 0);
		expect(paneLayout(90, 178, 132, 1).x).toBeCloseTo(178);
	});
});

describe("wheelGeometry", () => {
	it("matches Figma at 1440 and 390", () => {
		expect(wheelGeometry(1440)).toMatchObject({
			compact: 0,
			frontSize: 160,
			spread: 430,
		});
		const phone = wheelGeometry(390);
		expect(phone.compact).toBe(1);
		expect(phone.frontSize).toBeCloseTo(133, 0);
		expect(phone.spread).toBeGreaterThan(165);
	});

	it("never places a side pane outside the container", () => {
		for (const width of [320, 390, 600, 900, 1200, 1440]) {
			const g = wheelGeometry(width);
			const side = paneLayout(90, g.spread, g.frontSize, g.compact);
			const halfPane = (side.scale * g.frontSize) / 2;
			expect(side.x + halfPane).toBeLessThanOrEqual(width / 2 + 1);
		}
	});
});
