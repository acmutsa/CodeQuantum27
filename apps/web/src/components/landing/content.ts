import { CTA_CLOUD_ART } from "@/components/storybook/assets";
import { type Href, ROUTES } from "@/components/storybook/routes";

// Tri Nguyen: Every piece of text on the landing page (/), copied from Figma "Idea C · Book + Organizers". Edit wording here instead of inside components.
// Comments marked PLACEHOLDER point at copy that still needs real details from the team.

export const HERO_COPY = {
	title: "CodeQuantum",
	countdown: {
		// Tri Nguyen: Midnight Central time on event day. The kickoff time is still TBD (see /schedule), so move this to the real start once it is set.
		startsAt: "2027-02-20T00:00:00-06:00",
		label: "CodeQuantum 27 begins February 20, 2027.",
		started: "The quest has begun!",
	},
	// Tri Nguyen: Caption shown under a cloud whose page is not built yet (href null).
	comingSoon: "Coming soon",
} as const;

export type CtaCloud = {
	label: string;
	art: string;
	// Tri Nguyen: null = page not built yet. The cloud still shows but says "coming soon" instead of linking anywhere.
	href: Href;
};

// Tri Nguyen: The four hero clouds. Apply is the big one on top, the other three sit in a row under it (Judges in the middle, slightly lower).
// To wire up Mentor, Judges, or Volunteer later, replace null with the route, for example "/mentor".
export const CTA_CLOUDS = {
	apply: { label: "Register", art: CTA_CLOUD_ART.apply, href: ROUTES.register },
	mentor: { label: "Mentor", art: CTA_CLOUD_ART.mentor, href: null },
	judge: { label: "Judges", art: CTA_CLOUD_ART.judge, href: null },
	volunteer: {
		label: "Volunteer",
		art: CTA_CLOUD_ART.volunteer,
		href: null,
	},
} satisfies Record<string, CtaCloud>;

export const ABOUT_COPY = {
	title: "A Quest Awaits",
	dropCap: "O",
	lead: "nce upon a hackathon...",
	body: "CodeQuantum is ACM UTSA’s hackathon: one day where students from every corner of the realm gather to build something new. Beginners and veterans alike form parties, learn from mentors, and turn a wild idea into a working project before the sun sets.",
	callout:
		"No experience needed. Bring curiosity, a laptop, and a little courage.",
	features: [
		{
			title: "Build anything",
			text: "Web, mobile, hardware, games, AI. If you can dream it, you can ship it.",
		},
		{
			title: "Learn from mentors",
			text: "Workshops and side quests all day, plus mentors on call to help.",
		},
		{
			title: "Win treasure",
			text: "Prizes for the boldest, cleverest, and most magical creations.",
		},
	],
} as const;

export const TRACKS_COPY = {
	title: "Choose Your Quest",
	subtitle: "COMING SOON",
} as const;

export const PATRONS_COPY = {
	title: "Sponsors",
	// Tri Nguyen: Sponsor tiers, biggest first. Each tier is one row of framed paintings (frame art in storybook/assets.ts SPONSOR_FRAMES, layout in PatronsSection). slots is how many paintings the row shows; it wraps onto more lines as it grows. The paintings stay empty until sponsors are confirmed.
	tiers: [
		{ id: "diamond", name: "Diamond", slots: 1 },
		{ id: "platinum", name: "Platinum", slots: 2 },
		{ id: "gold", name: "Gold", slots: 3 },
		{ id: "silver", name: "Silver", slots: 4 },
	],
	slotLabel: "Your painting here",
	cta: "Become a sponsor",
} as const;

export const KEEPERS_COPY = {
	title: "The Team",
	leadsDivider: "Leads",
	orderDivider: "Organizers",
	// Tri Nguyen: Wheel controls and the screen reader line read out each time the wheel stops on someone.
	wheelLabel:
		"The Order wheel. Use the left and right arrow keys to turn it.",
	prev: "Turn the wheel left",
	next: "Turn the wheel right",
	announce: (name: string, role: string, guild: string) =>
		`${name}, ${role}, ${guild}`,
	join: {
		title: "Join the Order",
		text: "Want a pane of your own? Applications for next year’s Order open once CodeQuantum is over.",
		button: "Opens after the event",
		caption: "Locked until CodeQuantum ends",
	},
} as const;

// Tri Nguyen: PLACEHOLDER answers. Confirm the details (age limit, cost, food) with the team before launch.
export const FAQ_COPY = {
	title: "Questions from the Village",
	// Tri Nguyen: The desktop Figma title is just "FAQ" (481:255); phones keep the long title (486:248).
	shortTitle: "FAQ",
	footer: "Still curious? Ask the town criers on",
	footerLink: "Discord",
	items: [
		{
			question: "What is CodeQuantum?",
			answer: "CodeQuantum is ACM UTSA’s one-day hackathon. You team up, build a project from scratch, learn from mentors and workshops, and show it off at the end of the day.",
		},
		{
			question: "Who can join the quest?",
			answer: "Any college student can apply, from first-time coders to seasoned builders. You do not need to be a computer science major.",
		},
		{
			question: "Do I need a team before I arrive?",
			answer: "No. Teams can have up to four people, and we help solo hackers find a party at the start of the day.",
		},
		{
			question: "How much does it cost?",
			answer: "Nothing. CodeQuantum is free for every accepted hacker, thanks to our partners.",
		},
		{
			question: "What should I bring?",
			answer: "A laptop, your charger, a student ID, and anything you want to build with. We will have power, Wi-Fi, and snacks.",
		},
		{
			question: "Will there be food and swag?",
			answer: "Yes. Meals and snacks are provided through the day, and there is swag for every hacker while it lasts.",
		},
	],
} as const;
