import { describe, expect, it } from "vitest";
import { MIN_FIT_RATIO, NAV_HEIGHT, screenZoom } from "./screen-math";

// Tri Nguyen: Checks the desktop scaling rules on common screen sizes.
describe("screenZoom", () => {
	it("leaves phones and tablets alone", () => {
		expect(
			screenZoom({
				viewportWidth: 820,
				viewportHeight: 1180,
				contentHeight: 900,
				fit: "screen",
			}),
		).toEqual({ zoom: 1, fits: false });
	});

	it("grows on big screens and shrinks on small ones by width", () => {
		const big = screenZoom({
			viewportWidth: 2880,
			viewportHeight: 1800,
			contentHeight: 600,
			fit: "screen",
		});
		const small = screenZoom({
			viewportWidth: 1280,
			viewportHeight: 800,
			contentHeight: 400,
			fit: "screen",
		});
		expect(big).toEqual({ zoom: 2, fits: true });
		expect(small.zoom).toBeCloseTo(1280 / 1440);
	});

	it("shrinks a tall screen section to fit the height", () => {
		const { zoom, fits } = screenZoom({
			viewportWidth: 1440,
			viewportHeight: 800,
			contentHeight: 900,
			fit: "screen",
		});
		expect(fits).toBe(true);
		expect(zoom).toBeCloseTo((800 - NAV_HEIGHT) / 900);
	});

	it("lets a section scroll when fitting would make text too small", () => {
		const { zoom, fits } = screenZoom({
			viewportWidth: 1440,
			viewportHeight: 700,
			contentHeight: 2000,
			fit: "screen",
		});
		expect(fits).toBe(false);
		expect(zoom).toBe(1);
		expect((700 - NAV_HEIGHT) / 2000).toBeLessThan(MIN_FIT_RATIO);
	});

	it("only follows the width for flow sections", () => {
		expect(
			screenZoom({
				viewportWidth: 1920,
				viewportHeight: 1080,
				contentHeight: 3000,
				fit: "flow",
			}),
		).toEqual({ zoom: 1920 / 1440, fits: false });
	});
});
