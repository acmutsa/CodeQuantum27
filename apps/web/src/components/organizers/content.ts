import { DIRECTORS, GUILDS, type GuildId } from "@/components/storybook/order";
import { type Href, ROUTES } from "@/components/storybook/routes";

// Tri Nguyen: Every piece of text on the organizers page (/organizers), copied from Figma "Organizers Page v2 · Illustrated banners".
// Names, roles, and LinkedIn handles live in storybook/order.ts. Edit wording here instead of inside components.

const memberCount = GUILDS.reduce(
	(total, guild) => total + guild.members.length,
	0,
);

// Tri Nguyen: Everyone in the Order: directors, one lead per guild, and every member.
const keeperCount = DIRECTORS.length + GUILDS.length + memberCount;

export const HEADER_COPY = {
	back: "‹ Back to the realm",
	backHref: ROUTES.home,
	eyebrow: "The Order of CodeQuantum",
	title: "Meet the Whole Order",
	// Tri Nguyen: Built from order.ts so it stays right when people are added or removed.
	count: `${DIRECTORS.length} directors · ${GUILDS.length} guilds · ${keeperCount} keepers`,
	legendLabel: "Jump to a guild",
} as const;

export const CROWN_COPY = {
	tier: "Tier I · The Crown",
} as const;

export const GUILDS_COPY = {
	tier: "Tier II · The Guilds",
	leadTitle: "Guild Lead",
	members: "Members",
} as const;

export const CTA_COPY = {
	title: "Take a seat in the Order",
	button: "Become an organizer",
	// Tri Nguyen: PLACEHOLDER. There is no organizer page yet, so null renders a "coming soon" button. Set a route here when it exists.
	href: null as Href,
} as const;

// Tri Nguyen: Element ids. Guild cards get an id so the banners in the header can jump to them.
export const ORGANIZER_IDS = {
	title: "order-title",
	crown: "order-crown",
	guilds: "order-guilds",
	cta: "order-cta",
	guild: (id: GuildId) => `guild-${id}`,
} as const;
