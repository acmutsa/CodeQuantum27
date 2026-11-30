export type Partner = {
	/** Shown as the logo's alt text and tooltip. */
	name: string;
	/** Path under /public, e.g. "/img/partners/acme.svg". SVG or transparent PNG/WebP works best. */
	logo: string;
	/** Where the logo links to. Optional. */
	url?: string;
};

/**
 * To add a sponsor:
 *   1. Drop the logo file in apps/web/public/img/partners/
 *   2. Add an entry below. Partners appear in the order listed.
 *
 * Example:
 *   { name: "Acme Corp", logo: "/img/partners/acme.svg", url: "https://acme.com" },
 */
export const partners: Partner[] = [];

/**
 * Empty "Your crest here" slots fill the grid up to this many cards,
 * so the section never looks bare. Set to 0 to hide them.
 */
export const MIN_SLOTS = 8;
