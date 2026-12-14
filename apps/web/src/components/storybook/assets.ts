import {
	DRAGONS,
	FINALE_LANDSCAPE,
	HERO_ART,
} from "@/components/schedule/sky/assets";

// Tri Nguyen: Every image the storybook landing (/) and organizers (/organizers) pages use. Swapping art is a one line change here.
// Tri Nguyen: New art lives in /public/img/landing as WebP exported from the Figma file "CodeQuantum 27 – Schedule". Shared art (castle, cloud bank, dragons, finale) is reused from the schedule page.
const ART_DIR = "/img/landing";

export const SHARED_ART = {
	castle: HERO_ART.castle,
	cloudBank: HERO_ART.cloudBank,
	finale: FINALE_LANDSCAPE,
} as const;

export const DRAGON_ART = {
	hero: `${ART_DIR}/dragon-hero.webp`,
	gold: DRAGONS.gold,
	ice: DRAGONS.ice,
	chestnut: DRAGONS.chestnut,
	plum: DRAGONS.plum,
} as const;

// Tri Nguyen: Lettered "CodeQuantum" title, traced from the designer's Code_Quantum3x.png into one purple (cq-title) path on a transparent background, 3px bolder than the original.
export const HERO_TITLE_ART = {
	src: `${ART_DIR}/codequantum-title.svg`,
	width: 3606,
	height: 864,
} as const;

// Tri Nguyen: The landing page dragon (landing/hero/StoryDragon.tsx). Storybook restyle drawn with ChatGPT from the page art, color smoothed by hand. Every pose sits on the same 480x440 canvas, lined up on the body, so swapping poses only moves the wings.
export const STORY_DRAGON = {
	glide: `${ART_DIR}/dragon/glide.webp`,
	up: `${ART_DIR}/dragon/up.webp`,
	mid: `${ART_DIR}/dragon/mid.webp`,
	down: `${ART_DIR}/dragon/down.webp`,
} as const;

export const SCENERY_ART = {
	treesLeft: `${ART_DIR}/trees-left.webp`,
	treesRight: `${ART_DIR}/trees-right.webp`,
	// Tri Nguyen: Extra tree clusters for the tree lines, generated with Figma AI (nodes 320:2 to 320:5) in the style of trees-left/right, white keyed out.
	treesOak: `${ART_DIR}/trees-oak.webp`,
	treesFirs: `${ART_DIR}/trees-firs.webp`,
	treesBirches: `${ART_DIR}/trees-birches.webp`,
	treesHedge: `${ART_DIR}/trees-hedge.webp`,
	driftCloudA: `${ART_DIR}/drift-cloud-1.webp`,
	driftCloudB: `${ART_DIR}/drift-cloud-2.webp`,
	duskValley: `${ART_DIR}/dusk-valley.webp`,
	pennants: `${ART_DIR}/pennants.webp`,
	village: `${ART_DIR}/village.webp`,
	roseVines: [1, 2, 3, 4].map((n) => `${ART_DIR}/rose-vine-${n}.webp`),
	roseGarland: `${ART_DIR}/rose-garland.webp`,
} as const;

// Tri Nguyen: Night recolors of the day art (darker, cooler, plum) made to match the Figma "Ultimate" mockup for /organizers.
// castle-night-v2 has only its sky shifted to the Crown valley sky tone so the header does not read as a separate box. The new name skips cached copies of the old file.
export const NIGHT_ART = {
	castle: `${ART_DIR}/castle-night-v2.webp`,
	duskValley: `${ART_DIR}/dusk-valley-night.webp`,
	finale: `${ART_DIR}/finale-night.webp`,
	// Tri Nguyen: Whole round clouds from the landing page (drift-cloud-1/2, journey-cloud-1/2/3) in two staggered rows, night tinted, 2400x300. Round on every edge, solid between 45% and 67% of its height.
	// The end clouds are centered on the strip ends so CloudBank's mirrored copies complete them. CloudBank night draws it over the /organizers seams.
	cloudBank: `${ART_DIR}/cloud-round-night.webp`,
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
	rollLeft: `${ART_DIR}/scroll-roll-left.webp`,
	parchment: `${ART_DIR}/scroll-parchment.webp`,
	rollRight: `${ART_DIR}/scroll-roll-right.webp`,
} as const;

export const SCROLL_ART = {
	// Tri Nguyen: Phones use the tall scroll (parchment between a top and bottom roll), desktop the wide one (parchment between side rolls).
	parchment: `${ART_DIR}/mobile-parchment.webp`,
	rollTop: `${ART_DIR}/mobile-roll-top.webp`,
	rollBottom: `${ART_DIR}/mobile-roll-bottom.webp`,
	wideRollLeft: `${ART_DIR}/about/scroll-roll-left.webp`,
	wideParchment: `${ART_DIR}/about/scroll-parchment.webp`,
	wideRollRight: `${ART_DIR}/about/scroll-roll-right.webp`,
	// Tri Nguyen: The cartoon wax seals from the hacker pass (Figma player card), shared so both pages show the same seals: knight shield for building, wizard moon for learning, archer bow for winning.
	sealBuild: "/img/pass/seal-knight.webp",
	sealLearn: "/img/pass/seal-wizard.webp",
	sealWin: "/img/pass/seal-archer.webp",
} as const;

export const BOOK_ART = {
	open: `${ART_DIR}/book-open.webp`,
	closed: `${ART_DIR}/book-closed.webp`,
} as const;

export const TRACK_ICON_ART = {
	ai: `${ART_DIR}/track-ai.webp`,
	map: `${ART_DIR}/track-map.webp`,
	forge: `${ART_DIR}/track-forge.webp`,
	game: `${ART_DIR}/track-game.webp`,
	health: `${ART_DIR}/track-health.webp`,
	squire: `${ART_DIR}/track-squire.webp`,
} as const;

export const JOURNEY_CLOUD_ART = [
	`${ART_DIR}/journey-cloud-1.webp`,
	`${ART_DIR}/journey-cloud-2.webp`,
	`${ART_DIR}/journey-cloud-3.webp`,
] as const;

export const GUILD_BANNER_ART = {
	tech: `${ART_DIR}/banner-tech.webp`,
	design: `${ART_DIR}/banner-design.webp`,
	prFinance: `${ART_DIR}/banner-pr-finance.webp`,
	logistics: `${ART_DIR}/banner-logistics.webp`,
} as const;
