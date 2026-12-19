import { describe, expect, it } from "vitest";
import { buildSkyLayout } from "./sky-layout";

describe("buildSkyLayout", () => {
	it("returns an empty layout when there are no events", () => {
		expect(buildSkyLayout(0)).toEqual({
			height: 0,
			cardTops: [],
		});
	});

	it("stacks cards 128px apart starting 77px under the header", () => {
		expect(buildSkyLayout(3).cardTops).toEqual([77, 205, 333]);
	});

	it("ends one card slot below the last card, where the finale starts", () => {
		expect(buildSkyLayout(10).height).toBe(77 + 9 * 128 + 204);
	});
});
