import { ROUTES } from "@/components/storybook/routes";

// Tri Nguyen: Every piece of static text in the Keeper's Hall (app/hall). Edit wording here instead of inside components.
export const HALL_COPY = {
	pageTitle: "Keeper's Hall",
	hallLabel: "KEEPER'S HALL",
	keeper: "Keeper",
	signOut: "Sign out",
	sidebarNav: "Keeper's Hall",
	notKeeper: {
		title: "This hall is for Keepers",
		body: (email: string) =>
			`You're signed in as ${email}, which isn't on the keeper list. If you're helping run CodeQuantum, ask an admin to grant you access.`,
		// Tri Nguyen: Used when the account has no user row yet (never registered), so there is no email to show.
		bodyNoEmail:
			"This account isn't on the keeper list. If you're helping run CodeQuantum, ask an admin to grant you access.",
		backToPass: "Back to my pass",
		switchAccount: "Switch account",
	},
	welcome: (firstName: string) => `Welcome back, ${firstName}`,
};

// Tri Nguyen: Where the Hall sends keepers. Every tool is the existing HackKit admin page (app/admin), which the Hall only links to.
export const HALL_ROUTES = {
	hall: ROUTES.hall,
	points: `${ROUTES.hall}#top-questers`,
	scan: "/admin/check-in",
	users: "/admin/users",
	events: "/admin/events",
	roles: "/admin/roles",
	classic: "/admin",
	site: ROUTES.home,
} as const;

// Tri Nguyen: lucide-react icon per link. HallNav.tsx maps each name to its icon component.
export type HallIcon =
	| "house"
	| "qr"
	| "keyboard"
	| "users"
	| "star"
	| "calendar"
	| "shield"
	| "admin"
	| "back";

export type HallLink = { label: string; href: string; icon: HallIcon };

const LINK = {
	hall: { label: "Hall", href: HALL_ROUTES.hall, icon: "house" },
	scan: { label: "Scan passes", href: HALL_ROUTES.scan, icon: "qr" },
	manual: {
		label: "Manual check-in",
		href: HALL_ROUTES.users,
		icon: "keyboard",
	},
	hackers: { label: "Hackers", href: HALL_ROUTES.users, icon: "users" },
	points: { label: "Points", href: HALL_ROUTES.points, icon: "star" },
	events: { label: "Events", href: HALL_ROUTES.events, icon: "calendar" },
	keepers: { label: "Keepers", href: HALL_ROUTES.roles, icon: "shield" },
} satisfies Record<string, HallLink>;

// Tri Nguyen: Desktop sidebar (Figma "Admin / Desktop — Hall"): the tools, then the two ways out.
export const HALL_LINKS = {
	sidebar: [
		LINK.hall,
		LINK.scan,
		LINK.manual,
		LINK.hackers,
		LINK.points,
		LINK.events,
		LINK.keepers,
	],
	sidebarOut: [
		{ label: "Classic admin", href: HALL_ROUTES.classic, icon: "admin" },
		{ label: "Back to site", href: HALL_ROUTES.site, icon: "back" },
	],
	// Tri Nguyen: Phone bottom nav (Figma "Admin / Mobile — 1 Hall"). The middle one is the raised gold Scan button.
	bar: [
		LINK.hall,
		LINK.hackers,
		{ ...LINK.scan, label: "Scan" },
		LINK.points,
		LINK.keepers,
	],
} satisfies Record<string, HallLink[]>;

// Tri Nguyen: Wax seal art for the Not-a-Keeper screen, shared with the knight's pass card (public/img/pass).
export const HALL_SEAL = "/img/pass/seal-knight.webp";
