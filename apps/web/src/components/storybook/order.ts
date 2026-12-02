// Tri Nguyen: The organizers ("the Order"), shared by the landing page section and the /organizers page.
// Every name, role, and LinkedIn handle below is a PLACEHOLDER copied from Figma. Replace them with the real team before launch.
// Photos: drop a square or portrait image in /public/img/organizers and set `photo` to its path (for example "/img/organizers/avery-lin.webp"). While `photo` is null a stained glass placeholder is shown.

// Tri Nguyen: When the "join the Order" calls appear (landing Keepers "Join the Order" and the /organizers "Take a seat in the Order"): 9:30 PM Central on event day. Both are wrapped in ShowAfter.
export const ORDER_OPENS_AT = "2027-02-20T21:30:00-06:00";

export type GuildId = "tech" | "design" | "prFinance" | "logistics";

// Tri Nguyen: Glass colors from Figma. "crown" is the plum of the directors' windows.
export const GLASS_COLORS = {
	crown: "#854D87",
	gold: "#E0B045",
	tech: "#85B8DB",
	design: "#8FAB6E",
	prFinance: "#854D87",
	logistics: "#E0B045",
} as const;

export type Glass = keyof typeof GLASS_COLORS;

export type Organizer = {
	id: string;
	name: string;
	role: string;
	glass: Glass;
	// Tri Nguyen: Only the LinkedIn handle (the part after linkedin.com/in/). The full URL is built by linkedInUrl().
	linkedIn: string | null;
	photo: string | null;
};

export type Guild = {
	id: GuildId;
	label: string;
	name: string;
	blurb: string;
	lead: Organizer;
	members: Organizer[];
};

export function linkedInUrl(handle: string) {
	return `https://www.linkedin.com/in/${encodeURIComponent(handle)}`;
}

const person = (
	name: string,
	role: string,
	glass: Glass,
	linkedIn: string | null = null,
): Organizer => ({
	id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
	name,
	role,
	glass,
	linkedIn,
	photo: null,
});

// Tri Nguyen: Tier I on the organizers page. `title` is the storybook title shown above the name.
export const DIRECTORS = [
	{
		title: "High Wizard",
		...person("Avery Lin", "Director", "crown", "averylin"),
	},
	{
		title: "Grand Steward",
		...person("Rowan Hale", "Co-Director", "gold", "rowanhale"),
	},
];

// Tri Nguyen: Tier II. Exactly four guilds: Tech, Design & Media, PR & Finance, Logistics.
export const GUILDS: Guild[] = [
	{
		id: "tech",
		label: "Tech",
		name: "The Artificers",
		blurb: "Build the site, the hacker pass, check-in and the judging tools.",
		lead: person("Sage Moreno", "Tech Lead", "tech", "sagemoreno"),
		members: [
			person("Finn Gallagher", "Backend", "tech"),
			person("Daniel Cho", "Frontend", "tech"),
			person("Leo Park", "Infrastructure", "tech"),
		],
	},
	{
		id: "design",
		label: "Design & Media",
		name: "The Illuminators",
		blurb: "Draw the art, design every page, and capture the day in photo and video.",
		lead: person(
			"Jules Okafor",
			"Design & Media Lead",
			"design",
			"julesokafor",
		),
		members: [
			person("Pip Rivera", "Illustration", "design", "piprivera"),
			person("Elsa Lindqvist", "UI / UX", "design"),
			person("Mateo Silva", "Photo & Video", "design"),
		],
	},
	{
		id: "prFinance",
		label: "PR & Finance",
		name: "The Heralds",
		blurb: "Bring in sponsors, keep the treasury, and spread the word.",
		lead: person(
			"Mei Tanaka",
			"PR & Finance Lead",
			"prFinance",
			"meitanaka",
		),
		members: [
			person("Amira Haddad", "Sponsorships", "prFinance"),
			person("Marcus Bell", "Finance", "prFinance"),
			person("Kit Andersson", "Socials", "prFinance"),
			person("Imani Ward", "Outreach", "prFinance"),
		],
	},
	{
		id: "logistics",
		label: "Logistics",
		name: "The Quartermasters",
		blurb: "Venue, food, swag, safety and the schedule of the day.",
		lead: person("Nia Brooks", "Logistics Lead", "logistics", "niabrooks"),
		members: [
			person("Kai Nakoa", "Venue", "logistics"),
			person("Zara Mensah", "Food & Swag", "logistics"),
		],
	},
];

// Tri Nguyen: Landing page windows, left to right like Figma: two leads, the two directors in the middle (bigger), then two leads.
export const LANDING_WINDOWS = [
	GUILDS[0].lead,
	GUILDS[1].lead,
	DIRECTORS[0],
	DIRECTORS[1],
	GUILDS[2].lead,
	GUILDS[3].lead,
];

// Tri Nguyen: Everyone who is not a director or a lead turns on the landing page wheel. `guild` is shown under the featured name.
export const WHEEL_MEMBERS = GUILDS.flatMap((guild) =>
	guild.members.map((member) => ({ ...member, guild: guild.label })),
);
