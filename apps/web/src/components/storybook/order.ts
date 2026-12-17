// Tri Nguyen: The organizers ("the Order"), used by the landing Keepers section.
// Names, teams and headshots come from the team's "CodeQuantum 2027 Photoshoot" Google Drive folder (one folder per team, one per person, "<First> Headshot.jpg").
// Photos live in /public/img/organizers/<id>.webp: 560px square WebP crops around the face with all metadata stripped. Add a new person by dropping their photo there under their id.
// LinkedIn handles and members' individual roles are not in the Drive folder yet. Fill them in here when the team sends them; null hides the LinkedIn coin.

// Tri Nguyen: When the "join the Order" calls appear (landing Keepers "Join the Order"): 9:30 PM Central on event day. It is wrapped in ShowAfter.
export const ORDER_OPENS_AT = "2027-02-20T21:30:00-06:00";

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
	// Tri Nguyen: null shows the stained glass silhouette (Portrait), for someone whose headshot is not in yet.
	photo: string | null;
};

export type Guild = {
	label: string;
	leads: Organizer[];
	members: Organizer[];
};

export function linkedInUrl(handle: string) {
	return `https://www.linkedin.com/in/${encodeURIComponent(handle)}`;
}

// Tri Nguyen: id is the name as a slug ("Tri Nguyen" -> "tri-nguyen") and also the photo's file name.
const person = (
	name: string,
	role: string,
	glass: Glass,
	linkedIn: string | null = null,
): Organizer => {
	const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
	return {
		id,
		name,
		role,
		glass,
		linkedIn,
		photo: `/img/organizers/${id}.webp`,
	};
};

// Tri Nguyen: Members show "Organizer" as their role; the wheel prints their team on the line below.
const members = (glass: Glass, names: string[]) =>
	names.map((name) => person(name, "Organizer", glass));

// Tri Nguyen: The two directors, shown in the middle of the landing windows.
export const DIRECTORS = [
	person("Marcopolo Agostadero", "Director", "crown"),
	person("Anam Sultana", "Co-Director", "gold"),
];

// Tri Nguyen: Exactly four guilds: Tech, Design & Media, PR & Finance, Logistics. PR & Finance has two leads.
export const GUILDS: Guild[] = [
	{
		label: "Tech",
		leads: [person("Tri Nguyen", "Tech Lead", "tech")],
		members: members("tech", [
			"Mary Korolova",
			"Martin Llano",
			"Haritha Sadhish Kumar",
			"Basil Khan",
		]),
	},
	{
		label: "Design & Media",
		leads: [person("Savanah Schaefer", "Design & Media Lead", "design")],
		members: members("design", [
			"Sanjana Sathish",
			"Devika Nair",
			"Carlington Miller",
			"Aminah Robinson",
			"Alanis Stewart",
		]),
	},
	{
		label: "PR & Finance",
		leads: [
			person("Layla Mendiola", "PR & Finance Lead", "prFinance"),
			person("Elisa Moran", "PR & Finance Lead", "prFinance"),
		],
		members: members("prFinance", [
			"Victoria Rivas",
			"Paula Com",
			"Francisco Espinoza",
		]),
	},
	{
		label: "Logistics",
		leads: [person("Josie Sauceda", "Logistics Lead", "logistics")],
		members: members("logistics", [
			"Shaun Philippe Hernandez",
			"Ryzen Wagas",
			"Roman Garanzuay",
			"Dominic Milone",
			"Aylin Garcia",
		]),
	},
];

// Tri Nguyen: Landing page windows, left to right: Tech and Design leads, the co-director, the director as the 4th of 7 (dead center), then the PR & Finance and Logistics leads.
export const LANDING_WINDOWS = [
	...GUILDS[0].leads,
	...GUILDS[1].leads,
	DIRECTORS[1],
	DIRECTORS[0],
	...GUILDS[2].leads,
	...GUILDS[3].leads,
];

// Tri Nguyen: Everyone who is not a director or a lead turns on the landing page wheel. `guild` is shown under the featured name.
export const WHEEL_MEMBERS = GUILDS.flatMap((guild) =>
	guild.members.map((member) => ({ ...member, guild: guild.label })),
);
