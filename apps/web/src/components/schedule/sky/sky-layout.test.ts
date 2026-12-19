import { describe, expect, it } from "vitest";
import { buildSkyLayout } from "./sky-layout";

describe("buildSkyLayout", () => {
	it("returns an empty layout when there are no events", () => {
		expect(buildSkyLayout(0)).toEqual({
			height: 0,
			cardTops: [],
		});
	});

	it("stacks cards 160px apart starting 24px from the top", () => {
		expect(buildSkyLayout(3).cardTops).toEqual([24, 184, 344]);
	});

	it("leaves room for the castle finale below the last card", () => {
		expect(buildSkyLayout(10).height).toBe(2020);
	});
});
