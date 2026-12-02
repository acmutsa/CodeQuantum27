// Tri Nguyen: Sizing rules for the desktop layout of the landing (/, one screen at a time) and organizers (/organizers, one continuous flow stage) pages.
// Every desktop section is laid out on a 1440px wide design stage (the Figma frame width), then scaled with CSS zoom so it fills the screen.
// Phones and tablets (under 1024px) skip all of this and scroll normally.

// Tri Nguyen: Width of the Figma desktop frames. Section code is written for exactly this width on desktop.
export const DESIGN_WIDTH = 1440;
// Tri Nguyen: Tailwind's lg breakpoint, as the same media query the CSS uses. Below it the mobile layout is used and nothing is scaled.
// Checked with matchMedia, not by comparing widths: media queries count the scrollbar, clientWidth does not, and on a 1024 to 1039px window with a classic scrollbar the two disagree.
export const DESKTOP_QUERY = "(min-width: 1024px)";
// Tri Nguyen: Height of StoryNav on desktop (lg:h-[72px]). The nav scrolls away, so a screen is the whole window, except the first one (belowNav) which shares the window with the bar. Keep in sync with .cq-screen[data-below-nav] in globals.css.
export const NAV_HEIGHT = 72;
// Tri Nguyen: A "screen" section may shrink to this share of the width zoom to fit the height. Shrinking further would make text too small, so it scrolls instead.
export const MIN_FIT_RATIO = 0.72;

// Tri Nguyen: Tallest a "screen" section should be on the 1440 stage. Also used for the first zoom guess before React loads (ScreenScroll).
export const SCREEN_TARGET_HEIGHT = 830;

// Tri Nguyen: "screen" sections are scaled to fit one screen. "flow" sections (FAQ, Keepers, the whole /organizers page) only follow the width and may be taller than the screen.
export type ScreenFit = "screen" | "flow";

export type ScreenZoomInput = {
	// Tri Nguyen: Whether DESKTOP_QUERY matches.
	desktop: boolean;
	// Tri Nguyen: Width without the scrollbar (document.documentElement.clientWidth), so the zoomed stage never causes sideways scrolling.
	viewportWidth: number;
	// Tri Nguyen: From screenHeight().
	screenHeight: number;
	// Tri Nguyen: Height of the section's content on the 1440 stage, in design px.
	contentHeight: number;
	fit: ScreenFit;
};

// Tri Nguyen: Height a screen fills, in window px.
export const screenHeight = (viewportHeight: number, belowNav: boolean) =>
	viewportHeight - (belowNav ? NAV_HEIGHT : 0);

export type ScreenZoom = {
	zoom: number;
	// Tri Nguyen: True when the whole section is visible in one screen.
	fits: boolean;
};

export function screenZoom({
	desktop,
	viewportWidth,
	screenHeight,
	contentHeight,
	fit,
}: ScreenZoomInput): ScreenZoom {
	if (!desktop) return { zoom: 1, fits: false };

	// Tri Nguyen: Width zoom makes the stage exactly as wide as the screen: bigger screens grow, smaller ones shrink.
	const widthZoom = viewportWidth / DESIGN_WIDTH;
	if (fit === "flow" || contentHeight <= 0)
		return { zoom: widthZoom, fits: false };

	const heightZoom = screenHeight / contentHeight;
	// Tri Nguyen: Short content already fits at full width, so it is centered in the screen instead of being stretched.
	if (heightZoom >= widthZoom) return { zoom: widthZoom, fits: true };
	if (heightZoom >= widthZoom * MIN_FIT_RATIO)
		return { zoom: heightZoom, fits: true };
	return { zoom: widthZoom, fits: false };
}
