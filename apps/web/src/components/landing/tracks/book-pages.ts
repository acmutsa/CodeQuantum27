// Tri Nguyen: Pure helpers for the Book of Tracks (page math, swipes, keys, art crops). No React here, so it is easy to test.

export type TurnDirection = 1 | -1;

// Tri Nguyen: Keeps a page number inside 0..count-1, so "next" on the last page wraps back to the first.
export function wrapIndex(index: number, count: number) {
	return ((index % count) + count) % count;
}

// Tri Nguyen: Which way the page flips when jumping straight to a page (ribbon tabs). Going back flips right to left.
export function turnDirection(from: number, to: number): TurnDirection {
	return to < from ? -1 : 1;
}

// Tri Nguyen: A finger has to travel this far sideways before it counts as a page swipe.
export const SWIPE_MIN_PX = 48;

// Tri Nguyen: Turns a drag into a page turn. Swiping left reads the next page, swiping right goes back.
// Mostly vertical drags return 0 so scrolling the page never turns it.
export function swipeDirection(
	dx: number,
	dy: number,
	min = SWIPE_MIN_PX,
): TurnDirection | 0 {
	if (Math.abs(dx) < min || Math.abs(dx) <= Math.abs(dy)) return 0;
	return dx < 0 ? 1 : -1;
}

// Tri Nguyen: Arrow keys, Home, and End for the ribbon tabs (WAI-ARIA tabs pattern). Returns null for keys the tabs ignore.
export function keyToIndex(key: string, index: number, count: number) {
	switch (key) {
		case "ArrowRight":
		case "ArrowDown":
			return wrapIndex(index + 1, count);
		case "ArrowLeft":
		case "ArrowUp":
			return wrapIndex(index - 1, count);
		case "Home":
			return 0;
		case "End":
			return count - 1;
		default:
			return null;
	}
}

const ROMAN: [number, string][] = [
	[1000, "M"],
	[900, "CM"],
	[500, "D"],
	[400, "CD"],
	[100, "C"],
	[90, "XC"],
	[50, "L"],
	[40, "XL"],
	[10, "X"],
	[9, "IX"],
	[5, "V"],
	[4, "IV"],
	[1, "I"],
];

export function toRoman(value: number) {
	let rest = value;
	let out = "";
	for (const [amount, letters] of ROMAN) {
		while (rest >= amount) {
			out += letters;
			rest -= amount;
		}
	}
	return out;
}

// Tri Nguyen: Folio printed at the foot of the right page. Each track is a spread, so track 1 ends on page ii, track 2 on page iv.
export function rightFolio(index: number) {
	return toRoman(index * 2 + 2).toLowerCase();
}

export type Box = { x: number; y: number; w: number; h: number };

// Tri Nguyen: Places a box drawn in Figma pixels inside a parent of the given size, as percentages, so it scales with the parent.
export function boxPercent(box: Box, parent: { w: number; h: number }) {
	return {
		left: `${(box.x / parent.w) * 100}%`,
		top: `${(box.y / parent.h) * 100}%`,
		width: `${(box.w / parent.w) * 100}%`,
		height: `${(box.h / parent.h) * 100}%`,
	};
}

// Tri Nguyen: Background size and position that show only `box` of a full-size art image inside an element of the box's size.
// Used by the flipping page so its parchment lines up with the pages painted on the book art.
export function artCrop(box: Box, art: { w: number; h: number }) {
	const pos = (offset: number, size: number, full: number) =>
		size === full ? 0 : (offset / (full - size)) * 100;
	return {
		backgroundSize: `${(art.w / box.w) * 100}% ${(art.h / box.h) * 100}%`,
		backgroundPosition: `${pos(box.x, box.w, art.w)}% ${pos(box.y, box.h, art.h)}%`,
	};
}
