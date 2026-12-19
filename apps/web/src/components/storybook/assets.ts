import { FINALE_LANDSCAPE, HERO_ART } from "@/components/schedule/sky/assets";
import type { Glass } from "./order";

// Tri Nguyen: Every image the storybook landing page (/) uses. Swapping art is a one line change here.
// Tri Nguyen: New art lives in /public/img/landing as WebP exported from the Figma file "CodeQuantum 27 – Schedule". Shared art (castle, cloud bank, finale) is reused from the schedule page.
const ART_DIR = "/img/landing";

export const SHARED_ART = {
	castle: HERO_ART.castle,
	cloudBank: HERO_ART.cloudBank,
	finale: FINALE_LANDSCAPE,
} as const;

// Tri Nguyen: Cream "CodeQuantum" title with a dusk outline, exported from Figma "CodeQuantum title (cream)" (node 481:98, 720 x 174.931, viewBox 0 0 720 174.931).
export const HERO_TITLE_ART = {
	src: `${ART_DIR}/codequantum-title-cream.svg`,
	width: 720,
	height: 175,
} as const;

// Tri Nguyen: Dusk hero art (landing/HeroSection.tsx), from Figma Hero 481:30. backdrop is "Backdrop (flat sky)" 481:31 (the sky, hills and castle, 2161 x 1215 drawn at 1601 x 900). hill is "Dusk hill edge" 481:32 plus "Hill crest line" 481:33 in one SVG (1440 x 126, stretches to any width). hillMobile is the phone version, Figma 486:97 and 486:98 (390 x 37).
export const HERO_DUSK = {
	backdrop: `${ART_DIR}/hero-dusk-backdrop.webp`,
	hill: `${ART_DIR}/hero-dusk-hill.svg`,
	hillMobile: `${ART_DIR}/hero-dusk-hill-mobile.svg`,
} as const;

// Tri Nguyen: The landing and schedule dragons (landing/PageDragon.tsx), one pose per section. They are the FAQ sleeping dragon (FAQ_ART.dragon) in new poses: generated in Figma (gpt-image, "Dragons · FAQ sleeping-dragon style" section, v3 row), cut off the white background, then color matched to the sleeping dragon's pixels.
// Each is about 520px on its long side with a transparent background. Section boxes keep their old aspect ratios; the art sits centered inside (object-contain), as in the approved Figma preview.
export const STORY_DRAGON = {
	fly: `${ART_DIR}/dragon/fly.webp`,
	quill: `${ART_DIR}/dragon/quill.webp`,
	book: `${ART_DIR}/dragon/book.webp`,
	pennant: `${ART_DIR}/dragon/pennant.webp`,
	lantern: `${ART_DIR}/dragon/lantern.webp`,
	curious: `${ART_DIR}/dragon/curious.webp`,
	goodbye: `${ART_DIR}/dragon/goodbye.webp`,
} as const;

// Tri Nguyen: Landing hero backdrop behind the CodeQuantum title (landing/HeroSection.tsx), 1774 x 887. Drawn with ChatGPT from the site's own art: a simple storybook scene in parchment, lavender, sage and plum, with an empty sky and lake in the middle for the title, countdown and Apply cloud, and the castle off to the right.
// The /schedule hero uses it too; /register still uses the older sepia castle (SHARED_ART.castle).
export const HERO_BACKDROP = `${ART_DIR}/hero-backdrop.webp`;

// Tri Nguyen: Gold flourish under dusk chapter headings (storybook/ChapterHeading.tsx). Figma "Divider (simple)", node 492:28 (340x25 desktop, 210x15 mobile in 516:161).
export const HEADING_ART = { divider: `${ART_DIR}/heading-divider.webp` } as const;

// Tri Nguyen: Sponsor painting frames, one per tier (landing/PatronsSection.tsx), drawn with ChatGPT in the pennant garland's ink style, then given cartoon gems and flat two tone colouring (Figma "Sponsors · option B: same frames, cartoon colouring"). Each is 720 wide with a transparent background and an empty opening.
// open is that opening as % of the art (left, top, width, height), so the logo canvas can sit right behind it. Remeasure it if a frame is redrawn.
export const SPONSOR_FRAMES = {
	diamond: {
		src: `${ART_DIR}/sponsors/frame-diamond.webp`,
		width: 720,
		height: 541,
		open: [9.4, 28, 81.1, 55.7],
	},
	platinum: {
		src: `${ART_DIR}/sponsors/frame-platinum.webp`,
		width: 720,
		height: 541,
		open: [8.8, 25.4, 82.4, 58.8],
	},
	gold: {
		src: `${ART_DIR}/sponsors/frame-gold.webp`,
		width: 720,
		height: 530,
		open: [8.6, 25.6, 82.6, 61.6],
	},
	silver: {
		src: `${ART_DIR}/sponsors/frame-silver.webp`,
		width: 720,
		height: 451,
		open: [8.1, 16.1, 83.7, 68.8],
	},
} as const;

// Tri Nguyen: Sponsors dusk art (landing/PatronsSection.tsx), from Figma Dusk v2. bannerLong is "banner" 483:6 (3840 x 593, drawn 1520 x 235, desktop), banner is "banner-reg (phone)" 486:155 (1920 x 538, drawn 430 x 120). wall is the castle wall 483:36 / 486:185 (2064 x 365, the same art on both). ridge and ridgeMobile are each one SVG of the Figma "Ridge into next screen" fill plus its "Ridge crest" line (483:37/38 desktop, 486:186/187 phones).
const SPONSORS_DIR = `${ART_DIR}/sponsors`;
export const SPONSORS_ART = {
	bannerLong: `${SPONSORS_DIR}/banner-long.webp`,
	banner: `${SPONSORS_DIR}/banner.webp`,
	wall: `${SPONSORS_DIR}/wall.webp`,
	ridge: `${SPONSORS_DIR}/ridge.svg`,
	ridgeMobile: `${SPONSORS_DIR}/ridge-mobile.svg`,
} as const;

// Tri Nguyen: Organizer portrait frames (storybook/Portrait.tsx) from Figma Dusk v2: the lead windows (481:199/203/207/211, 150 x 223, the director's 172 x 255) and the Order wheel's round panes (481:230..236), with transparent openings so the photo shows through. Their stand-in "Rectangle" fills are not art.
// One file per glass color. width/height are the art's pixels; open is the empty middle as % of the art (left, top, width, height), so the photo can sit right behind it. For windows it is Figma's photo slot (18.2, 16.7, 61.8, 68.5) grown a little so the photo tucks under the frame. Remeasure it if the art is redrawn.
const portraitArt = (shape: "window" | "pane") => {
	const glass = (color: string) =>
		`${ART_DIR}/keepers/${shape}-${color}.webp`;
	return {
		crown: glass("purple"),
		gold: glass("gold"),
		tech: glass("blue"),
		design: glass("green"),
		prFinance: glass("purple"),
		logistics: glass("gold"),
	} satisfies Record<Glass, string>;
};

export const PORTRAIT_ART = {
	window: {
		src: portraitArt("window"),
		width: 450,
		height: 669,
		open: [17.4, 16, 64, 69.4],
	},
	pane: {
		src: portraitArt("pane"),
		width: 440,
		height: 460,
		open: [17.2, 21.1, 65.6, 62.1],
	},
} as const;

// Tri Nguyen: The FAQ scenery (landing/FaqSection.tsx, Figma Dusk v2 desktop 481:253, phones 486:247): ground 483:42 (1520 x 300), the sleeping dragon 483:43 (520 x 173), the sword in the stone 483:44 (270 x 291), and the ridge into the footer as one SVG each (483:45 desktop, 486:276 phones). Phones use the same three images at a smaller size.
const FAQ_DIR = `${ART_DIR}/faq`;
export const FAQ_ART = {
	ground: `${ART_DIR}/ground.webp`,
	dragon: `${FAQ_DIR}/dragon.webp`,
	sword: `${FAQ_DIR}/sword.webp`,
	ridge: `${FAQ_DIR}/ridge.svg`,
	ridgeMobile: `${FAQ_DIR}/ridge-mobile.svg`,
} as const;

// Tri Nguyen: The Team scenery (landing/KeepersSection.tsx, Figma Dusk v2 desktop 481:189, phones 486:188). flourish is "Flourish (left)" 492:31 (299 x 32.8, the right one is it mirrored), scene is the hills and castle "ridge" 483:39 / 486:244 (1440 x 239 on desktop, the same art 910 x 151 on phones), and each ridge is one SVG of the Figma "Ridge into next screen" fill plus its crest line (483:40/41 desktop, 486:245/246 phones).
const KEEPERS_DIR = `${ART_DIR}/keepers`;
export const KEEPERS_ART = {
	flourish: `${KEEPERS_DIR}/flourish.webp`,
	scene: `${KEEPERS_DIR}/scene.webp`,
	ridge: `${KEEPERS_DIR}/ridge.svg`,
	ridgeMobile: `${KEEPERS_DIR}/ridge-mobile.svg`,
} as const;

// Tri Nguyen: The four hero clouds. Apply, Mentor, and Volunteer have their lettering painted in. Judges has its curved lettering rendered from Figma into the same image, with a capital uncial G so it reads clearly.
export const CTA_CLOUD_ART = {
	apply: `${ART_DIR}/cta-apply.webp`,
	mentor: `${ART_DIR}/cta-mentor.webp`,
	judge: `${ART_DIR}/cta-judges.webp`,
	volunteer: `${ART_DIR}/cta-volunteer.webp`,
} as const;

// Tri Nguyen: Pieces of the parchment scroll button (left roll, stretchy middle, right roll).
export const SCROLL_BUTTON_ART = {
	rollLeft: `${ART_DIR}/scroll-roll-left-v2.webp`,
	parchment: `${ART_DIR}/scroll-parchment-v2.webp`,
	rollRight: `${ART_DIR}/scroll-roll-right-v2.webp`,
} as const;

export const SCROLL_ART = {
	// Tri Nguyen: The About scroll from Figma Dusk v2 (481:305 "scroll-long" desktop, 486:105 "scroll-tall" phones), cut into pieces so it can stretch: phones use a top roll, tall parchment and bottom roll, desktop a left roll, wide parchment and right roll. The tall scroll was resampled to its Figma display ratio (370 x 719) before cutting, as Figma stretches it.
	rollTop: `${ART_DIR}/about/scroll-roll-top.webp`,
	parchment: `${ART_DIR}/about/scroll-parchment-tall.webp`,
	rollBottom: `${ART_DIR}/about/scroll-roll-bottom.webp`,
	wideRollLeft: `${ART_DIR}/about/scroll-roll-left.webp`,
	wideParchment: `${ART_DIR}/about/scroll-parchment.webp`,
	wideRollRight: `${ART_DIR}/about/scroll-roll-right.webp`,
	// Tri Nguyen: Dusk meadow with the winding path (481:300) and the two ridge shapes, each one SVG of the Figma "Ridge into next screen" fill plus its "Ridge crest" line (481:320/321 desktop, 486:119/120 phones).
	meadow: `${ART_DIR}/about/meadow.webp`,
	ridge: `${ART_DIR}/about/ridge.svg`,
	ridgeMobile: `${ART_DIR}/about/ridge-mobile.svg`,
} as const;

// Tri Nguyen: The Quest Board from Figma Dusk v2 (landing/TracksSection.tsx, desktop 516:72, phones 516:136). Exported at their Figma box size, the 3px clear edge included, so the board and papers line up with the design.
// The board is its top, a plank band repeated (3 on desktop, 22 on phones) and the bottom with the legs. The wood is recolored from brown to a dusk night plank (Figma "Quest Board · recolor options", option B: hue 246, HLS lightness and saturation pulled toward the dusk sky) so it no longer stands out from the page; the papers, trees and ground sit around it, and each ridge is one SVG of the Figma fill plus its crest line (516:82/83, 516:159/160).
const QUEST_DIR = `${ART_DIR}/quest`;
export const QUEST_BOARD_ART = {
	boardTop: `${QUEST_DIR}/board-top.webp`,
	boardBand: `${QUEST_DIR}/board-band.webp`,
	boardBottom: `${QUEST_DIR}/board-bottom.webp`,
	paperTorn: `${QUEST_DIR}/paper-torn.webp`,
	paperWide: `${QUEST_DIR}/paper-wide.webp`,
	paperSeal: `${QUEST_DIR}/paper-seal.webp`,
	tree: `${QUEST_DIR}/tree.webp`,
	ground: `${ART_DIR}/ground.webp`,
	ridge: `${QUEST_DIR}/ridge.svg`,
	ridgeMobile: `${QUEST_DIR}/ridge-mobile.svg`,
} as const;
