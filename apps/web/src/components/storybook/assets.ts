import type { Glass } from "./order";

// Tri Nguyen: Every image the storybook landing page (/) uses. Swapping art is a one line change here.
// Tri Nguyen: New art lives in /public/img/landing as WebP exported from the Figma file "CodeQuantum 27 – Schedule".
const ART_DIR = "/img/landing";

// Tri Nguyen: Cream "CodeQuantum" title with a dusk outline, exported from Figma "CodeQuantum title (cream)" (node 481:98, 720 x 174.931, viewBox 0 0 720 174.931).
export const HERO_TITLE_ART = {
	src: `${ART_DIR}/codequantum-title-cream.svg`,
	width: 720,
	height: 175,
} as const;

// Tri Nguyen: Dusk hero art (landing/HeroSection.tsx), from Figma Hero 481:30. backdrop is "Backdrop (flat sky)" 481:31 (the sky, hills and castle, 2161 x 1215 drawn at 1601 x 900). hill is "Dusk hill edge" 481:32 plus "Hill crest line" 481:33 in one SVG (1440 x 126, stretches to any width). hillMobile is the phone version, Figma 486:97 and 486:98 (390 x 37).
export const HERO_DUSK = {
	// The dusk sky, hills, path and castle: hand drawn art from the design team (2161 x 1215, the same layout as the earlier backdrop, so the crops below did not change). Served as the original file ("unoptimized"), so the line art is not re-encoded.
	backdrop: `${ART_DIR}/hero-backdrop.webp`,
	hill: `${ART_DIR}/hero-dusk-hill.svg`,
	hillMobile: `${ART_DIR}/hero-dusk-hill-mobile.svg`,
} as const;

// The landing and schedule dragons (landing/PageDragon.tsx), one pose per section. Hand drawn art from the design team (dragon/v2), replacing the earlier generated set in dragon/ (kept on disk, no longer used). Several poses share a drawing, since the new set has five.
// Lossless WebP at full export size (about 900 to 1000px on the long side) with a transparent background; PageDragon draws them unoptimized so the line art stays crisp. Section boxes keep their old aspect ratios; the art sits centered inside (object-contain).
const DRAGON_V2 = `${ART_DIR}/dragon/v2`;
export const STORY_DRAGON = {
	fly: `${DRAGON_V2}/cheer.webp`,
	quill: `${DRAGON_V2}/perch.webp`,
	book: `${DRAGON_V2}/reading.webp`,
	pennant: `${DRAGON_V2}/cheer.webp`,
	lantern: `${DRAGON_V2}/perch.webp`,
	curious: `${DRAGON_V2}/curious.webp`,
	goodbye: `${DRAGON_V2}/wave.webp`,
} as const;

// Tri Nguyen: Gold flourish under dusk chapter headings (storybook/ChapterHeading.tsx). Figma "Divider (simple)", node 492:28 (340x25 desktop, 210x15 mobile in 516:161).
export const HEADING_ART = {
	divider: `${ART_DIR}/heading-divider.webp`,
} as const;

// Sponsor painting frames, one per tier (landing/PatronsSection.tsx). Hand drawn by the design team (the -v2 files; the earlier frame-<tier>.webp files are kept but no longer used): gem-studded gold for Diamond, silver filigree for Platinum, carved gold for Gold, plain silver for Silver.
// Trimmed to the art with a transparent background and saved as lossless WebP; PatronsSection draws them unoptimized so the line art stays crisp. open is the empty opening as % of the art (left, top, width, height), so the logo canvas can sit right behind it. Remeasure it if a frame is redrawn.
export const SPONSOR_FRAMES = {
	diamond: {
		src: `${ART_DIR}/sponsors/frame-diamond-v2.webp`,
		width: 900,
		height: 726,
		open: [18.4, 30.4, 63, 39],
	},
	platinum: {
		src: `${ART_DIR}/sponsors/frame-platinum-v2.webp`,
		width: 898,
		height: 592,
		open: [18, 26.5, 63.8, 46.8],
	},
	gold: {
		src: `${ART_DIR}/sponsors/frame-gold-v2.webp`,
		width: 808,
		height: 558,
		open: [14.9, 24.7, 70.2, 50.4],
	},
	silver: {
		src: `${ART_DIR}/sponsors/frame-silver-v2.webp`,
		width: 748,
		height: 494,
		open: [11.6, 21.3, 76.6, 57.3],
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
// The ground, dragon, sword and bushes are hand drawn art from the design team (replacing the earlier generated art). Saved as lossless WebP and drawn with next/image "unoptimized": the optimizer re-encodes at quality 75, which blurs flat line art. Keep both if you swap the files. ground is the top 520px of the 2560 x 1440 hill export; below that it is flat fill hidden by the ridge. bushes is spare art, not placed yet.
const FAQ_DIR = `${ART_DIR}/faq`;
export const FAQ_ART = {
	ground: `${FAQ_DIR}/ground.webp`,
	dragon: `${FAQ_DIR}/dragon-sleeping.webp`,
	sword: `${FAQ_DIR}/sword-stone.webp`,
	bushes: `${FAQ_DIR}/bushes.webp`,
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

// The hero cloud formation (landing/hero/HeroCloudscape.tsx), hand drawn by the design team: bank is the two-tone cloud bank, trio the three light clouds, pair the two darker clouds. Trimmed to the art and sized to the largest they are drawn at (no upscaling), served as the original files. None are in use right now: the pair behind the hero dragon was turned off (see the note in HeroSection.tsx); all three are kept for later.
export const HERO_CLOUD_ART = {
	bank: `${ART_DIR}/hero/cloud-bank.webp`,
	trio: `${ART_DIR}/hero/cloud-trio.webp`,
	pair: `${ART_DIR}/hero/cloud-pair.webp`,
} as const;

// The four hero CTA clouds, hand drawn by the design team with the lettering painted in (the Apply cloud reads "Register"). Each file keeps the old art's canvas shape and art area at 3x size, so the sizes and layout in HeroSection did not change.
export const CTA_CLOUD_ART = {
	apply: `${ART_DIR}/cta-register-v2.webp`,
	mentor: `${ART_DIR}/cta-mentor-v2.webp`,
	judge: `${ART_DIR}/cta-judge-v2.webp`,
	volunteer: `${ART_DIR}/cta-volunteer-v2.webp`,
} as const;

// Tri Nguyen: The same four clouds reading "Coming Soon", shown on hover while a cloud has no page (landing/hero/CtaCloud.tsx). Made in Figma ("New page full" > "Hero CTA clouds · Coming Soon"): the painted word was erased from the art above and "Coming Soon" lettered in Eagle Lake, ink #72695B. Each file has the exact pixel size of its pair above, so the two stack perfectly.
export const CTA_CLOUD_SOON_ART = {
	apply: `${ART_DIR}/cta-register-soon.webp`,
	mentor: `${ART_DIR}/cta-mentor-soon.webp`,
	judge: `${ART_DIR}/cta-judge-soon.webp`,
	volunteer: `${ART_DIR}/cta-volunteer-soon.webp`,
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

// The Quest Board (landing/TracksSection.tsx), hand drawn art from the design team, saved as lossless WebP and drawn "unoptimized" (see FAQ_ART) so the line art stays sharp. board is one image with the "Quest" plaque drawn in (2056 x 1557, trimmed to the art). wall is a seamless brick tile (1288 x 1454) repeated behind the board. The three papers are trimmed to their art; their spots on the board come from the team's reference mockup. Each ridge is one SVG of the Figma fill plus its crest line (516:82/83, 516:159/160) leading into Sponsors.
const QUEST_DIR = `${ART_DIR}/quest`;
export const QUEST_BOARD_ART = {
	board: `${QUEST_DIR}/board.webp`,
	wall: `${QUEST_DIR}/wall.webp`,
	paperTorn: `${QUEST_DIR}/note-torn.webp`,
	paperWide: `${QUEST_DIR}/note-wide.webp`,
	paperSeal: `${QUEST_DIR}/note-seal.webp`,
	ridge: `${QUEST_DIR}/ridge.svg`,
	ridgeMobile: `${QUEST_DIR}/ridge-mobile.svg`,
} as const;
