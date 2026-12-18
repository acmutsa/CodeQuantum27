// Tri Nguyen: Layout numbers in pixels. They started from the Figma frame (1440px wide) and are scaled to about 80% so the page feels lighter. Change them here and every card and the finale space move together.
// Tri Nguyen: The Figma card is 560 x 246. Cloud art offsets in assets.ts are measured against this box, so keep these as the Figma values.
export const CARD_WIDTH = 560;
export const CARD_HEIGHT = 246;

// Tri Nguyen: Figma spaced rows 200px apart. Background art positions in assets.ts are Figma pixels, so they get multiplied by ROW_SCALE.
const FIGMA_ROW_STEP = 200;
const ROW_STEP = 160;
export const ROW_SCALE = ROW_STEP / FIGMA_ROW_STEP;

const FIRST_CARD_TOP = 24;
const CARD_SLOT_HEIGHT = 196;
// Tri Nguyen: Room below the last card for the castle landscape. The last card sits on the mountain tops like Figma.
export const FINALE_SPACE = 360;

export type SkyLayout = {
	height: number;
	cardTops: number[];
};

// Tri Nguyen: Works out where each card sits and the total height of the section.
export function buildSkyLayout(eventCount: number): SkyLayout {
	if (eventCount <= 0) {
		return { height: 0, cardTops: [] };
	}

	const cardTops = Array.from(
		{ length: eventCount },
		(_, index) => FIRST_CARD_TOP + index * ROW_STEP,
	);
	const height =
		cardTops[cardTops.length - 1] + CARD_SLOT_HEIGHT + FINALE_SPACE;

	return { height, cardTops };
}
