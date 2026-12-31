// Tri Nguyen: Every image the sky schedule uses lives in /public/img/schedule. Swapping art is a one line change here.
const ART_DIR = "/img/schedule";

// The Hacker Pass class dragons (pass/classes.ts). They now use the design team's hand drawn dragons (landing/dragon/v2), one pose per class; the old dragon-*.png files here stay on disk but are no longer used.
export const DRAGONS = {
	plum: "/img/landing/dragon/v2/curious.webp",
	gold: "/img/landing/dragon/v2/cheer.webp",
	chestnut: "/img/landing/dragon/v2/perch.webp",
} as const;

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

// Tri Nguyen: A faint cloud behind the event clouds (SkyDecorations). left, top and width are Figma pixels in the 1440 wide "Hack Day timeline" frame (483:117), top from its top edge.
export type Decoration = {
	src: string;
	left: number;
	top: number;
	width: number;
	opacity: number;
};

// Tri Nguyen: The four Figma deco clouds (526:22 to 526:25). They use the existing deco-cloud-02 and -03 art, which is what Figma places.
const DECO_A = `${ART_DIR}/deco-cloud-02.png`;
const DECO_B = `${ART_DIR}/deco-cloud-03.png`;
export const SKY_DECORATIONS: Decoration[] = [
	{ src: DECO_A, left: 40, top: 430, width: 220, opacity: 0.45 },
	{ src: DECO_B, left: 1200, top: 780, width: 210, opacity: 0.4 },
	{ src: DECO_A, left: 1190, top: 270, width: 180, opacity: 0.35 },
	{ src: DECO_B, left: 60, top: 1110, width: 200, opacity: 0.4 },
];
