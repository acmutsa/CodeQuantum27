import { describe, expect, it } from "vitest";
import { DRAGON_BOX, castleStart, dragonStop } from "./dragon-math";

// Tri Nguyen: Checks the dragon's rest spots at zoom 1 (title 790px wide, as on the 1440 stage) and that they scale with the page.
const TITLE = { left: 340, top: 132, width: 790 };

describe("dragonStop", () => {
	it("hovers off the top-left of the title on the hero screen", () => {
		const stop = dragonStop(0, TITLE, 0, 1440, 2000);
		expect(stop.flip).toBe(false);
		expect(stop.x).toBeLessThan(TITLE.left);
		expect(stop.x + DRAGON_BOX.width * stop.scale).toBeGreaterThan(
			TITLE.left,
		);
		expect(stop.y).toBeLessThan(TITLE.top);
		expect(stop.ms).toBe(2000);
	});

	it("places the hero stop by page position, whatever the current scroll", () => {
		const atTop = dragonStop(0, TITLE, 0, 1440, 700);
		const scrolled = dragonStop(
			0,
			{ ...TITLE, top: TITLE.top - 500 },
			500,
			1440,
			700,
		);
		expect(scrolled.y).toBeCloseTo(atTop.y);
	});

	it("alternates margins and mirrors on the left so it faces the page", () => {
		const right = dragonStop(1, TITLE, 0, 1440, 700);
		const left = dragonStop(2, TITLE, 0, 1440, 700);
		expect(right.flip).toBe(false);
		expect(right.x + DRAGON_BOX.width * right.scale).toBeCloseTo(1440 - 30);
		expect(left.flip).toBe(true);
		expect(left.x).toBe(30);
	});

	it("hovers just below marked art instead of near the top", () => {
		const plain = dragonStop(4, TITLE, 0, 1440, 700);
		const under = dragonStop(4, TITLE, 0, 1440, 700, 300);
		expect(under.y).toBeGreaterThan(300);
		expect(under.y).toBeGreaterThan(plain.y);
		expect(under.x).toBe(plain.x);
	});

	it("scales with the page zoom", () => {
		const full = dragonStop(3, TITLE, 0, 1440, 700);
		const half = dragonStop(
			3,
			{ left: 170, top: 66, width: 395 },
			0,
			720,
			700,
		);
		expect(half.scale).toBeCloseTo(full.scale / 2);
		expect(half.y).toBeCloseTo(full.y / 2);
	});
});

describe("castleStart", () => {
	it("starts tiny near the middle of the window", () => {
		const start = castleStart(1440, 900);
		expect(start.scale).toBeLessThan(0.2);
		expect(start.x).toBeGreaterThan(1440 / 2);
		expect(start.y).toBe(450);
	});
});
