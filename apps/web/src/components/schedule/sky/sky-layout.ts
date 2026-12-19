// Tri Nguyen: Desktop layout numbers in pixels, from Figma "Hack Day timeline" (483:117, 1440 wide). Change them here and every card and the finale move together.
// Tri Nguyen: The card box is 560 x 246. Cloud art offsets in assets.ts are measured against this box, so keep these values.
export const CARD_WIDTH = 560;
export const CARD_HEIGHT = 246;

// Tri Nguyen: Desktop height of DayHeader. Card tops below count from under it; SkyDecorations and the bank dragon count from the section top (Figma coordinates).
const HEADER_HEIGHT = 141;

// Tri Nguyen: Figma puts the first cloud at y 204 and the next ones 128px apart. A card box starts 14px above its cloud art (y -20 at the 0.7 scale), so the first card top is 77.
const FIRST_CARD_TOP = 204 + 14 - HEADER_HEIGHT;
const ROW_STEP = 128;
// Tri Nguyen: From the last card's top to where the meadow and ground finale starts (Figma: 1446 - 1242).
const CARD_SLOT_HEIGHT = 204;

export type SkyLayout = {
	height: number;
	cardTops: number[];
};

// Tri Nguyen: Works out where each card sits and the height of the card area (the finale follows below it).
export function buildSkyLayout(eventCount: number): SkyLayout {
	if (eventCount <= 0) {
		return { height: 0, cardTops: [] };
	}

	const cardTops = Array.from(
		{ length: eventCount },
		(_, index) => FIRST_CARD_TOP + index * ROW_STEP,
	);
	const height = cardTops[cardTops.length - 1] + CARD_SLOT_HEIGHT;

	return { height, cardTops };
}
