import c from "config";

// Tri Nguyen: One map of every link the storybook pages use, so routing can be reviewed and changed in one place. See README.md in this folder for the full routing table.
export const ROUTES = {
	home: "/",
	register: "/register",
	schedule: "/schedule",
	// Tri Nguyen: Hacker Pass tabs (app/pass/(tabs)). Sign-in only: none of these are in publicRoutes.
	pass: "/pass",
	passQuests: "/pass/quests",
	passLeaderboard: "/pass/leaderboard",
	passPoints: "/pass/points",
	// Tri Nguyen: RSVP sheet over the Pass tab (RsvpSheet.tsx). /rsvp redirects here (next.config.mjs).
	passRsvp: "/pass?rsvp=1",
	// Tri Nguyen: Keeper's Hall, the admin home (app/admin/page.tsx). Sign-in only; app/admin/layout.tsx checks admin. /hall redirects here (next.config.mjs).
	admin: "/admin",
	contact: "/contact",
	// Tri Nguyen: Section anchors on the landing page. The ids live on each <section> (see SECTION_IDS).
	about: "/#about",
	tracks: "/#tracks",
	patrons: "/#patrons",
	keepers: "/#keepers",
	faq: "/#faq",
} as const;

export const SECTION_IDS = {
	about: "about",
	tracks: "tracks",
	patrons: "patrons",
	keepers: "keepers",
	faq: "faq",
} as const;

export const EXTERNAL_LINKS = {
	discord: c.links.discord,
	instagram: c.links.instagram,
	twitter: c.links.twitter,
	facebook: c.links.facebook,
	github: c.links.github,
	codeOfConduct: "https://mlh.io/code-of-conduct",
	acm: "https://acmutsa.org/",
	openSource: "https://github.com/acmutsa/CodeQuantum27",
	hackkit: "https://github.com/acmutsa/HackKit",
	// The Sponsors "Contact Us" button: opens the visitor's email app with a new message to the admin inbox.
	contactEmail: "mailto:admin@cqhacks.org",
	// The Sponsors "Learn more" button.
	cqhacks: "https://cqhacks.org/",
} as const;

// Tri Nguyen: A link target, or null for a button that is not wired up yet (it renders as "coming soon" instead of a dead link).
export type Href = string | null;

// Public registration switch. While false, every public "Register" button (nav, phone menu, hero cloud, footer) reads "Coming Soon" and cannot be clicked, and the FAQ says registration opens soon.
// The /register page and the registration flow are untouched: set this to true to bring every button back as it was.
export const REGISTRATION_OPEN = false;
export const REGISTER_CTA: { label: string; href: Href } = REGISTRATION_OPEN
	? { label: "Register", href: ROUTES.register }
	: { label: "Coming Soon", href: null };

// Tri Nguyen: Anything that leaves the site opens in a new tab with rel="noopener noreferrer" (see SmartLink).
export function isExternal(href: string) {
	return /^https?:\/\//.test(href) || href.startsWith("mailto:");
}
