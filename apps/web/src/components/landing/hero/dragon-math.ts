// Tri Nguyen: Where the landing dragon (StoryDragon.tsx) rests on each screen. Numbers are design px on the 1440 stage, read off the Figma page
// "Hero · Dragon fly-in (concept)", and multiplied by the page zoom so the dragon keeps its size relative to the page on any window.

// Tri Nguyen: One pose box in CSS px at zoom 1. The art is 480x440, shown at half size so it stays sharp on retina screens.
export const DRAGON_BOX = { width: 240, height: 220 } as const;

// Tri Nguyen: Width of the hero title art at zoom 1 (HeroSection: 4.7em at 168px). Measuring the title gives the page zoom without reading CSS variables.
const TITLE_WIDTH = 790;

// Tri Nguyen: A rest spot: top-left corner in window px, size, whether to mirror (the poses face left), and how long the flight there takes.
export type DragonStop = {
	x: number;
	y: number;
	scale: number;
	flip: boolean;
	ms: number;
};

type TitleBox = { left: number; top: number; width: number };

// Tri Nguyen: Screen 0 (hero): hovering off the left of the title (Figma "Live fly-in · 5"), placed where the title sits with the page at the top. Its top sits level with the title so even the wings-up pose never covers the "C".
// Later screens: a little smaller, near the top of the window, right margin on odd screens and left margin on even ones, mirrored on the left so it faces the page.
// restBelow (window px from the screen's top to the bottom of art marked data-dragon-rest, e.g. the Sponsors banners) drops it just under that art instead.
export function dragonStop(
	index: number,
	title: TitleBox,
	scrollY: number,
	viewportWidth: number,
	ms: number,
	restBelow?: number,
): DragonStop {
	const zoom = title.width / TITLE_WIDTH;
	if (index <= 0) {
		const scale = 1.45 * zoom;
		return {
			x: title.left - 0.9 * DRAGON_BOX.width * scale,
			y: title.top + scrollY - 10 * zoom,
			scale,
			flip: false,
			ms,
		};
	}
	const scale = 1.2 * zoom;
	const right = index % 2 === 1;
	return {
		x: right
			? viewportWidth - 30 * zoom - DRAGON_BOX.width * scale
			: 30 * zoom,
		y: restBelow === undefined ? 130 * zoom : restBelow + 10 * zoom,
		scale,
		flip: !right,
		ms,
	};
}

// Tri Nguyen: Start of the fly-in: tiny, a little right of center and halfway down the window, where the castle is in the hero art.
export const castleStart = (
	viewportWidth: number,
	viewportHeight: number,
): DragonStop => ({
	x: viewportWidth * 0.58,
	y: viewportHeight * 0.5,
	scale: 0.12,
	flip: false,
	ms: 0,
});
