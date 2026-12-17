// Tri Nguyen: Every image the sky schedule uses lives in /public/img/schedule. Swapping art is a one line change here.
const ART_DIR = "/img/schedule";

export const HERO_ART = {
	castle: `${ART_DIR}/castle-art.jpg`,
	cloudBank: `${ART_DIR}/cloud-bank.png`,
	windSwirls: `${ART_DIR}/wind-swirls.svg`,
} as const;

// Tri Nguyen: The schedule's old floating dragons. The schedule now uses landing/PageDragon, but the Hacker Pass classes (pass/classes.ts) still use these three.
export const DRAGONS = {
	plum: `${ART_DIR}/dragon-plum.png`,
	gold: `${ART_DIR}/dragon-gold.png`,
	chestnut: `${ART_DIR}/dragon-chestnut.png`,
} as const;

// Tri Nguyen: Background mountains, denoised and tinted toward cq-night like FINALE_LANDSCAPE (v2 so no cached copy of the old files lingers).
const PEAKS = {
	a: `${ART_DIR}/peaks-a-v2.webp`,
	b: `${ART_DIR}/peaks-b-v2.webp`,
} as const;

// Tri Nguyen: The footer castle landscape (schedule finale and landing StoryFooter): the original drawing, denoised, then color matched to the hero backdrop (HERO_BACKDROP) family by family in Lab: warm peach paper, lavender lake and mountains, olive sage trees. v3 so no cached copy of an older file lingers.
export const FINALE_LANDSCAPE = `${ART_DIR}/finale-landscape-v3.webp`;

// Tri Nguyen: Cloud art behind one event card. x, y, width, height are pixels inside the 560 x 246 card (CARD_WIDTH x CARD_HEIGHT).
export type CloudVariant = {
	src: string;
	x: number;
	y: number;
	width: number;
	height: number;
};

// Tri Nguyen: Cloud shapes behind the event cards, drawn in the style of the landing hero's four CTA clouds but blank, so the card text sits on them. EventCloud cycles through them in order (index % 6). Each box keeps its art's own aspect ratio.
export const CLOUD_VARIANTS: CloudVariant[] = [
	{ src: `${ART_DIR}/cloud-1.webp`, x: -60, y: -20, width: 600, height: 273 },
	{ src: `${ART_DIR}/cloud-2.webp`, x: -60, y: -11, width: 600, height: 256 },
	{ src: `${ART_DIR}/cloud-3.webp`, x: -60, y: -4, width: 600, height: 241 },
	{ src: `${ART_DIR}/cloud-4.webp`, x: -60, y: -2, width: 600, height: 239 },
	{ src: `${ART_DIR}/cloud-5.webp`, x: -60, y: -10, width: 600, height: 254 },
	{ src: `${ART_DIR}/cloud-6.webp`, x: -60, y: -1, width: 600, height: 236 },
];

// Tri Nguyen: A background picture in the sky section. left, top, and width are Figma pixels on a 1440 frame.
export type Decoration = {
	src: string;
	left: number;
	width: number;
	height: number;
	top: number;
	opacity: number;
	animationClass?: string;
};

// Tri Nguyen: Figma's "Deco Cloud 1". It sits over the top of the winding path so the road looks like it comes out of a cloud.
export const PATH_START_CLOUD = `${ART_DIR}/deco-cloud-01.png`;

export const SKY_DECORATIONS: Decoration[] = [
	{ src: PEAKS.a, left: 0, top: 353, width: 580, height: 227, opacity: 0.9 },
	{
		src: PEAKS.b,
		left: 840,
		top: 968,
		width: 600,
		height: 212,
		opacity: 0.9,
	},
	{ src: PEAKS.a, left: 0, top: 1503, width: 580, height: 227, opacity: 0.9 },
	{
		src: `${ART_DIR}/deco-cloud-02.png`,
		left: 1230,
		top: 640,
		width: 166,
		height: 82,
		opacity: 0.7,
		animationClass: "motion-safe:animate-cq-drift",
	},
	{
		src: `${ART_DIR}/deco-cloud-03.png`,
		left: 40,
		top: 1480,
		width: 236,
		height: 112,
		opacity: 0.7,
		animationClass: "motion-safe:animate-cq-drift",
	},
	{
		src: `${ART_DIR}/deco-cloud-04.png`,
		left: 1190,
		top: 1840,
		width: 206,
		height: 96,
		opacity: 0.7,
		animationClass: "motion-safe:animate-cq-drift",
	},
	{
		src: `${ART_DIR}/deco-cloud-05.png`,
		left: 600,
		top: 2020,
		width: 186,
		height: 92,
		opacity: 0.7,
		animationClass: "motion-safe:animate-cq-drift",
	},
];
