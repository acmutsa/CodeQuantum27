import { ROUTES } from "@/components/storybook/routes";

// Tri Nguyen: Where the Hall sends keepers. The home is /admin (app/admin/page.tsx); every tool is an existing HackKit page under app/admin, shown inside the Hall frame.
export const HALL_ROUTES = {
	hall: ROUTES.admin,
	points: `${ROUTES.admin}#top-questers`,
	scan: "/admin/check-in",
	users: "/admin/users",
	events: "/admin/events",
	roles: "/admin/roles",
	// Tri Nguyen: Registration and RSVP switches (app/admin/toggles), needs MANAGE_NAVLINKS.
	settings: "/admin/toggles",
	site: ROUTES.home,
	// Tri Nguyen: Scanner for one event (app/admin/scanner/[id]) and the hackers and attendance CSVs (app/api/admin/export).
	scanEvent: (id: number) => `/admin/scanner/${id}`,
	export: "/api/admin/export",
	exportAttendance: "/api/admin/export/attendance",
} as const;

// Tri Nguyen: Every piece of static text in the Keeper's Hall (app/admin layout and home). Edit wording here instead of inside components.
export const HALL_COPY = {
	pageTitle: "Keeper's Hall",
	hallLabel: "KEEPER'S HALL",
	keeper: "Keeper",
	signOut: "Sign out",
	loading: "Loading…",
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
	// Tri Nguyen: Home page sections (app/admin/page.tsx), in page order.
	kicker: "Sat · Feb 20, 2027 · Quest day",
	search: "Search hackers by name or email",
	openScanner: "Open scanner",
	live: {
		live: "Live now",
		next: "Up next",
		meal: "Meal",
		points: (n: number) => `+${n} points per check-in`,
		checkedIn: (n: number, total: number) =>
			`${n} of ${total} hackers checked in`,
		scan: "Scan for this event",
		none: "No more events today",
		noneBody: "Every quest on the schedule has ended.",
	},
	stats: {
		registered: "Registered",
		registeredNote: "hackers signed up",
		rsvped: "RSVP'd",
		checkedIn: "Checked in",
		ofHackers: (n: number) => `of ${n} hackers`,
		points: "Points given",
		pointsNote: "all events",
		workshops: "Workshops",
		workshopsNote: "finished",
		meals: "Meals served",
		mealsNote: "meals scanned",
	},
	quickActions: "Quick actions",
	recent: "Recent check-ins",
	liveCheckins: "Live check-ins",
	livePill: "Live",
	seeAll: "See all",
	exportHackers: "Export hackers",
	exportAttendance: "Export attendance",
	noCheckins: "No check-ins yet. They show up here as passes are scanned.",
	columns: ["Hacker", "Event", "Time", "Points"],
	top: "Top questers",
	topPoints: "Points",
	noPoints: "No points earned yet.",
	topRank: "First place",
};

// Tri Nguyen: Phone "Quick actions" list on /admin. QuickActions.tsx maps each icon name to a lucide icon. Award points comes in Phase 3.
export const HALL_ACTIONS = [
	{
		label: "Manual check-in",
		note: "Search by name, email or @handle",
		href: HALL_ROUTES.users,
		icon: "keyboard",
	},
	{
		label: "Grant keeper access",
		note: "Make a teammate an admin or volunteer",
		href: HALL_ROUTES.roles,
		icon: "userPlus",
	},
	{
		label: "Events",
		note: "Times, rooms and points per event",
		href: HALL_ROUTES.events,
		icon: "calendar",
	},
	{
		label: "Settings",
		note: "Registration and RSVP switches",
		href: HALL_ROUTES.settings,
		icon: "settings",
	},
] as const;

// Tri Nguyen: lucide-react icon per link. HallNav.tsx maps each name to its icon component.
export type HallIcon =
	| "house"
	| "qr"
	| "keyboard"
	| "users"
	| "star"
	| "calendar"
	| "shield"
	| "settings"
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
	settings: {
		label: "Settings",
		href: HALL_ROUTES.settings,
		icon: "settings",
	},
} satisfies Record<string, HallLink>;

// Tri Nguyen: Desktop sidebar (Figma "Admin / Desktop — Hall"): the tools, then the way back to the site.
export const HALL_LINKS = {
	sidebar: [
		LINK.hall,
		LINK.scan,
		LINK.manual,
		LINK.hackers,
		LINK.points,
		LINK.events,
		LINK.keepers,
		LINK.settings,
	],
	sidebarOut: [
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
