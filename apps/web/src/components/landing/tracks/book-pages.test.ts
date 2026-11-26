import { describe, expect, it } from "vitest";
import {
	artCrop,
	boxPercent,
	keyToIndex,
	rightFolio,
	swipeDirection,
	toRoman,
	turnDirection,
	wrapIndex,
} from "./book-pages";

describe("wrapIndex", () => {
	it("wraps past either end", () => {
		expect(wrapIndex(6, 6)).toBe(0);
		expect(wrapIndex(-1, 6)).toBe(5);
		expect(wrapIndex(3, 6)).toBe(3);
		expect(wrapIndex(-7, 6)).toBe(5);
	});
});

describe("turnDirection", () => {
	it("flips forward for later pages and back for earlier ones", () => {
		expect(turnDirection(0, 4)).toBe(1);
		expect(turnDirection(4, 1)).toBe(-1);
	});
});

describe("swipeDirection", () => {
	it("swiping left turns to the next page", () => {
		expect(swipeDirection(-80, 10)).toBe(1);
	});
	it("swiping right turns back", () => {
		expect(swipeDirection(80, -10)).toBe(-1);
	});
	it("ignores short drags", () => {
		expect(swipeDirection(-20, 0)).toBe(0);
	});
	it("ignores mostly vertical drags (scrolling)", () => {
		expect(swipeDirection(-60, 90)).toBe(0);
	});
});

describe("keyToIndex", () => {
	it("moves with arrows and wraps", () => {
		expect(keyToIndex("ArrowRight", 5, 6)).toBe(0);
		expect(keyToIndex("ArrowDown", 1, 6)).toBe(2);
		expect(keyToIndex("ArrowLeft", 0, 6)).toBe(5);
		expect(keyToIndex("ArrowUp", 3, 6)).toBe(2);
	});
	it("jumps with Home and End and ignores other keys", () => {
		expect(keyToIndex("Home", 4, 6)).toBe(0);
		expect(keyToIndex("End", 0, 6)).toBe(5);
		expect(keyToIndex("Enter", 2, 6)).toBeNull();
	});
});

describe("roman numerals", () => {
	it("converts numbers", () => {
		expect(toRoman(1)).toBe("I");
		expect(toRoman(4)).toBe("IV");
		expect(toRoman(9)).toBe("IX");
		expect(toRoman(12)).toBe("XII");
		expect(toRoman(2027)).toBe("MMXXVII");
	});
	it("numbers the right page of each spread", () => {
		expect(rightFolio(0)).toBe("ii");
		expect(rightFolio(1)).toBe("iv");
		expect(rightFolio(5)).toBe("xii");
	});
});

describe("boxPercent", () => {
	it("converts pixels to percentages of the parent", () => {
		expect(
			boxPercent({ x: 540, y: 0, w: 270, h: 675 }, { w: 1080, h: 675 }),
		).toEqual({
			left: "50%",
			top: "0%",
			width: "25%",
			height: "100%",
		});
	});
});

describe("artCrop", () => {
	it("shows the right half of the art", () => {
		expect(
			artCrop({ x: 50, y: 0, w: 50, h: 100 }, { w: 100, h: 100 }),
		).toEqual({
			backgroundSize: "200% 100%",
			backgroundPosition: "100% 0%",
		});
	});
	it("shows the left half of the art", () => {
		expect(
			artCrop({ x: 0, y: 0, w: 50, h: 100 }, { w: 100, h: 100 })
				.backgroundPosition,
		).toBe("0% 0%");
	});
});
