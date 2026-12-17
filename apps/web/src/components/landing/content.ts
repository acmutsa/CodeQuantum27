import { CLOUD_VARIANTS } from "@/components/schedule/sky/assets";
import {
	CTA_CLOUD_ART,
	SCROLL_ART,
	TRACK_ICON_ART,
} from "@/components/storybook/assets";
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
	apply: { label: "Apply", art: CTA_CLOUD_ART.apply, href: ROUTES.register },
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
			seal: SCROLL_ART.sealBuild,
			title: "Build anything",
			text: "Web, mobile, hardware, games, AI. If you can dream it, you can ship it.",
			// Tri Nguyen: Shorter line used on phones, like the mobile Figma frame.
			textShort: "Web, mobile, hardware, games, AI.",
		},
		{
			seal: SCROLL_ART.sealLearn,
			title: "Learn from mentors",
			text: "Workshops and side quests all day, plus mentors on call to help.",
			textShort: "Workshops and side quests all day.",
		},
		{
			seal: SCROLL_ART.sealWin,
			title: "Win treasure",
			text: "Prizes for the boldest, cleverest, and most magical creations.",
			textShort: "Prizes for the most magical creations.",
		},
	],
} as const;

export type Track = {
	numeral: string;
	tab: string;
	title: string;
	subtitle: string;
	blurb: string;
	icon: string;
	// Tri Nguyen: Top, middle, and bottom of this track's bookmark ribbon gradient, copied from Figma "Bookmark · ...".
	ribbon: readonly [top: string, middle: string, bottom: string];
	build: string[];
	reward: string;
	mentorHall: string;
	workshop: string;
};

export const TRACKS_COPY = {
	title: "The Book of Tracks",
	subtitleMobile: "Swipe the page, or tap a tab to jump.",
	// Tri Nguyen: Labels on the book pages. They are shown in capitals by CSS.
	tabsLabel: "Tracks",
	track: "Track",
	questTitle: "The Quest",
	labels: {
		build: "What you might build",
		reward: "The Reward",
		mentorHall: "Mentor Hall",
		workshop: "Starter Workshop",
	},
	// Tri Nguyen: Shorter labels for the phone page card.
	shortLabels: {
		reward: "Reward",
		mentorHall: "Mentors",
		workshop: "Workshop",
	},
	previous: "Previous page",
	next: "Next page",
	swipeHint: "Swipe left to turn the page",
	pageOf: (page: number, total: number) => `Page ${page} of ${total}`,
} as const;

// Tri Nguyen: The six tracks, in book order. Only "The Arcane Mind" has final details in Figma. PLACEHOLDER: reward, mentor hall, and workshop for tracks II to VI are made up until the team confirms them.
export const TRACKS: Track[] = [
	{
		numeral: "I",
		tab: "Arcane Mind",
		title: "The Arcane Mind",
		subtitle: "AI & Machine Learning",
		blurb: "Teach machines to think, see, and speak. Train a model, build a chatbot with a soul, or make a camera that understands the room.",
		icon: TRACK_ICON_ART.ai,
		ribbon: ["#7F4683", "#68396B", "#4B294D"],
		build: [
			"A chatbot with a personality",
			"An app that sees and describes",
			"A model that predicts what you care about",
		],
		reward: "The Golden Circuit, for the best AI project",
		mentorHall: "Room 1.04 · AI mentors on call all day",
		workshop: "Intro to AI APIs · 10:00 AM",
	},
	{
		numeral: "II",
		tab: "Cartographers",
		title: "The Cartographer’s Guild",
		subtitle: "Web & Mobile",
		blurb: "Map new worlds people can visit and use. Ship a site, an app, or a tool your friends will open every day.",
		icon: TRACK_ICON_ART.map,
		ribbon: ["#387083", "#2E5C6B", "#21424D"],
		build: [
			"A web app that solves a campus problem",
			"A mobile app with a delightful flow",
			"A browser extension with a twist",
		],
		reward: "The Silver Compass, for the best web or mobile build",
		mentorHall: "Room 1.06 · Web mentors",
		workshop: "Ship a site in an hour · 11:00 AM",
	},
	{
		numeral: "III",
		tab: "The Forge",
		title: "The Forge",
		subtitle: "Hardware & IoT",
		blurb: "Wire, solder, and bring metal to life. Sensors, boards, and gadgets that move, blink, and react.",
		icon: TRACK_ICON_ART.forge,
		ribbon: ["#D79B29", "#B07F22", "#7F5B18"],
		build: [
			"A smart gadget for your dorm",
			"A sensor that tells a story",
			"A robot with a single brave job",
		],
		reward: "The Iron Anvil, for the best hardware hack",
		mentorHall: "Maker space · Hardware mentors",
		workshop: "Arduino in an afternoon · 1:00 PM",
	},
	{
		numeral: "IV",
		tab: "Dragon’s Game",
		title: "The Dragon’s Game",
		subtitle: "Games & Interactive",
		blurb: "Build play, story, and wonder. Games, interactive tales, and toys that make people smile.",
		icon: TRACK_ICON_ART.game,
		ribbon: ["#AB3838", "#8C2E2E", "#652121"],
		build: [
			"A tiny game with one great idea",
			"An interactive story",
			"A multiplayer party toy",
		],
		reward: "The Dragon’s Hoard, for the best game",
		mentorHall: "Room 1.08 · Game mentors",
		workshop: "Make a game in a day · 12:00 PM",
	},
	{
		numeral: "V",
		tab: "Healer’s Oath",
		title: "The Healer’s Oath",
		subtitle: "Social Good",
		blurb: "Make something that helps your village. Health, access, the planet, and the people around you.",
		icon: TRACK_ICON_ART.health,
		ribbon: ["#387048", "#2E5C3B", "#21422A"],
		build: [
			"A tool for a local nonprofit",
			"An app that makes care easier",
			"Something that helps the planet",
		],
		reward: "The Healer’s Crest, for the most helpful build",
		mentorHall: "Room 1.10 · Impact mentors",
		workshop: "Designing for real people · 2:00 PM",
	},
	{
		numeral: "VI",
		tab: "Squire’s Path",
		title: "The Squire’s Path",
		subtitle: "Beginner Friendly",
		blurb: "First quest? Start here, with a guide. Every hero starts as a squire.",
		icon: TRACK_ICON_ART.squire,
		ribbon: ["#6048A5", "#4F3B87", "#392A61"],
		build: [
			"Your very first website",
			"A small game or quiz",
			"A bot for your friends’ Discord",
		],
		reward: "The Squire’s Shield, for the best first hack",
		mentorHall: "Room 1.02 · Beginner guides all day",
		workshop: "Your first hackathon · 9:30 AM",
	},
];

export const JOURNEY_COPY = {
	title: "The Day’s Journey",
	subtitle:
		"From the opening horn to the final feast. Exact times are still being inked.",
	cta: "View the full schedule",
	// Tri Nguyen: The preview uses the first three /schedule event clouds (schedule/sky/assets.ts CLOUD_VARIANTS), so it matches the full schedule.
	stops: [
		{
			numeral: "I",
			time: "Morning",
			title: "Opening Ceremony",
			text: "Gather at the castle gates for the opening horn.",
			// Tri Nguyen: Shorter line for the narrow phone cloud (Figma mobile).
			textShort: "Gather at the castle gates",
			cloud: CLOUD_VARIANTS[0].src,
		},
		{
			numeral: "II",
			time: "Midday",
			title: "Workshops",
			text: "Learn new spells from mentors between hacking.",
			textShort: "Learn new spells from mentors",
			cloud: CLOUD_VARIANTS[1].src,
		},
		{
			numeral: "III",
			time: "Evening",
			title: "Demos & Feast",
			text: "Show your creation to the court and claim treasure.",
			textShort: "Show your creation to the court",
			cloud: CLOUD_VARIANTS[2].src,
		},
	],
} as const;

export const PATRONS_COPY = {
	title: "Our Sponsors",
	subtitle: "The noble houses who make the realm possible.",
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
	title: "The Keepers of the Order",
	subtitle:
		"The organizers behind CodeQuantum. Our leads keep the windows, and the rest of the Order turns the wheel.",
	leadsDivider: "The Crown & the Guild Leads",
	orderDivider: "The Order",
	hintDesktop: "Drag or use the arrows to turn the wheel",
	hintMobile: "Swipe to turn the wheel",
	// Tri Nguyen: Wheel controls and the screen reader line read out each time the wheel stops on someone.
	wheelLabel:
		"The Order wheel. Use the left and right arrow keys to turn it.",
	prev: "Turn the wheel left",
	next: "Turn the wheel right",
	position: (current: number, total: number) => `${current} of ${total}`,
	announce: (name: string, role: string, guild: string) =>
		`${name}, ${role}, ${guild}`,
	cta: "Meet the whole order",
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
