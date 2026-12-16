// Tri Nguyen: Every image the sky schedule uses lives in /public/img/schedule. Swapping art is a one line change here.
const ART_DIR = "/img/schedule";

export const HERO_ART = {
	castle: `${ART_DIR}/castle-art.jpg`,
	cloudBank: `${ART_DIR}/cloud-bank.png`,
	windSwirls: `${ART_DIR}/wind-swirls.svg`,
} as const;

export const DRAGONS = {
	plum: `${ART_DIR}/dragon-plum.png`,
	gold: `${ART_DIR}/dragon-gold.png`,
	ice: `${ART_DIR}/dragon-ice.png`,
	chestnut: `${ART_DIR}/dragon-chestnut.png`,
} as const;

const PEAKS = {
	a: `${ART_DIR}/peaks-a.png`,
	b: `${ART_DIR}/peaks-b.png`,
} as const;

export const FINALE_LANDSCAPE = `${ART_DIR}/finale-landscape.png`;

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
	{ src: `${ART_DIR}/cloud-1.webp`, x: -35, y: -6, width: 540, height: 246 },
	{ src: `${ART_DIR}/cloud-2.webp`, x: -35, y: 2, width: 540, height: 231 },
	{ src: `${ART_DIR}/cloud-3.webp`, x: -35, y: 8, width: 540, height: 217 },
	{ src: `${ART_DIR}/cloud-4.webp`, x: -35, y: 10, width: 540, height: 215 },
	{ src: `${ART_DIR}/cloud-5.webp`, x: -35, y: 2, width: 540, height: 229 },
	{ src: `${ART_DIR}/cloud-6.webp`, x: -35, y: 11, width: 540, height: 212 },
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
		src: DRAGONS.ice,
		left: 1130,
		top: 300,
		width: 240,
		height: 190,
		opacity: 0.6,
		animationClass: "motion-safe:animate-cq-float-slow",
	},
	{
		src: DRAGONS.chestnut,
		left: 40,
		top: 1110,
		width: 230,
		height: 166,
		opacity: 0.55,
		animationClass: "motion-safe:animate-cq-float",
	},
	{
		src: DRAGONS.gold,
		left: 1170,
		top: 1600,
		width: 210,
		height: 113,
		opacity: 0.5,
		animationClass: "motion-safe:animate-cq-float-slow",
	},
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
