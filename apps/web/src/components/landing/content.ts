import {
	CTA_CLOUD_ART,
	CTA_CLOUD_SOON_ART,
} from "@/components/storybook/assets";
import {
	type Href,
	REGISTER_CTA,
	REGISTRATION_OPEN,
	ROUTES,
} from "@/components/storybook/routes";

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
} as const;

export type CtaCloud = {
	label: string;
	art: string;
	// Tri Nguyen: The same cloud reading "Coming Soon" (storybook/assets.ts CTA_CLOUD_SOON_ART), swapped in on hover while href is null.
	soonArt: string;
	// Tri Nguyen: null = page not built yet. The cloud still shows but says "coming soon" instead of linking anywhere.
	href: Href;
};

// Tri Nguyen: The four hero clouds. Apply is the big one on top, the other three sit in a row under it (Judges in the middle, slightly lower).
// To wire up Mentor, Judges, or Volunteer later, replace null with the route, for example "/mentor".
export const CTA_CLOUDS = {
	// The cloud art has "Register" painted in. While registration is closed (REGISTRATION_OPEN in storybook/routes.ts) it cannot be clicked and, like Mentor, Judges and Volunteer, turns into its "Coming Soon" cloud on hover.
	apply: {
		label: REGISTER_CTA.label,
		art: CTA_CLOUD_ART.apply,
		soonArt: CTA_CLOUD_SOON_ART.apply,
		href: REGISTER_CTA.href,
	},
	mentor: {
		label: "Mentor",
		art: CTA_CLOUD_ART.mentor,
		soonArt: CTA_CLOUD_SOON_ART.mentor,
		href: null,
	},
	judge: {
		label: "Judges",
		art: CTA_CLOUD_ART.judge,
		soonArt: CTA_CLOUD_SOON_ART.judge,
		href: null,
	},
	volunteer: {
		label: "Volunteer",
		art: CTA_CLOUD_ART.volunteer,
		soonArt: CTA_CLOUD_SOON_ART.volunteer,
		href: null,
	},
} satisfies Record<string, CtaCloud>;

export const ABOUT_COPY = {
	title: "A Quest Awaits",
	dropCap: "O",
	lead: "nce upon a hackathon...",
	body: "CodeQuantum is a 12-hour, student-run hackathon hosted by ACM at UTSA. First line of code or fiftieth project, you’ll trade ideas with fellow students and turn a creative spark into a working project before the sun sets.",
	mission:
		"Built for students underrepresented in tech: a place to share an untested idea, learn from a peer, and pass on what you know.",
	callout:
		"No experience needed. Bring curiosity, a laptop, and a little courage.",
	features: [
		{
			title: "Start with a question",
			text: "Pick a problem you’ve noticed, compare ideas with your party, and build one piece you can test.",
		},
		{
			title: "Learn side by side",
			text: "Workshops, mentors, and fellow hackers who see the same challenge in a new light.",
		},
		{
			title: "Win treasure",
			text: "Prizes for the boldest, cleverest, and most magical creations.",
		},
	],
} as const;

export const TRACKS_COPY = {
	// Hides the Quests (tracks) screen on the landing page until the tracks are final. TracksSection and its art are untouched; set to true to bring the screen back as it was.
	published: false,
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
	// Tri Nguyen: Each empty painting shows a big "?" until sponsors are confirmed; screen readers hear this line instead of "question mark".
	slotLabel: "Sponsor to be announced",
	// The partner card under the paintings: email the admin inbox, or read about the organization on cqhacks.org.
	partner: {
		title: "Interested in partnering with us?",
		text: "Join us in supporting innovation, students, and the tech community here at UTSA!",
		contact: "Contact Us",
		learnMore: "Learn more",
	},
} as const;

export const KEEPERS_COPY = {
	title: "The Team",
	leadsDivider: "Leads",
	orderDivider: "Organizers",
	// The organizer carousel (keepers/OrganizerCarousel.tsx).
	carouselLabel:
		"The CodeQuantum organizers. Scroll sideways to see everyone.",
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
// One FAQ entry; link is an optional follow-up link shown under the answer.
export type FaqItem = {
	question: string;
	answer: string;
	link?: { href: string; label: string };
};

// Questions merged from the original FAQ and the Tech team's updated FAQ draft. The list is split in half for the two desktop columns (first half left, second half right), so keep related questions in the same half.
const FAQ_ITEMS: FaqItem[] = [
	{
		question: "What is CodeQuantum?",
		answer: "CodeQuantum is ACM UTSA’s 12-hour, beginner-friendly hackathon. Team up with up to four people, build a software or hardware project from scratch, learn from mentors and workshops, and show what you made to the judges at the end of the day.",
	},
	{
		question: "When and where is it?",
		answer: "Saturday, February 20, 2027, at UTSA. Hacking runs for 12 hours.",
	},
	{
		question: "Who can join the quest?",
		answer: "Any college student who is 18 or older can register. You do not need to be a computer science major.",
	},
	{
		question: "Can this be my first hackathon?",
		answer: "Yes! You can come with no coding experience at all. Pick something you’d like to try, ask questions as you build, and learn from the mentors and hackers around you.",
	},
	{
		question: "How do I register, and is it free?",
		answer: REGISTRATION_OPEN
			? "It is completely free, thanks to our partners. Use the Register button on this site to sign up."
			: "It is completely free, thanks to our partners. Registration opens soon: check back here, or join our Discord to hear the moment it does.",
	},
	{
		question: "Do I need a team before I arrive?",
		answer: "No. Teams can have up to four people, and we help solo hackers find a party at the start of the day.",
	},
	{
		question: "What should I bring?",
		answer: "Your laptop and charger, a student ID, comfortable clothes, and any extras you like to work with, such as a mouse or hardware. We’ll have power and Wi-Fi.",
	},
	{
		question: "Will there be food and swag?",
		answer: "Yes. Food, snacks, and drinks are provided through the day, and there is swag for every hacker while it lasts.",
	},
	{
		question: "Can I start my project early?",
		answer: "No. Every project has to be built during the event, so save the building for when hacking starts.",
	},
	{
		question: "What did hackers build last time?",
		answer: "In 2026, hackers built projects around a Formula 1 theme, with tracks for working with data and pitching a tech product.",
		link: {
			href: "https://2026.cqhacks.org/",
			label: "Explore CodeQuantum 2026",
		},
	},
];

export const FAQ_COPY = {
	title: "Questions from the Village",
	// Tri Nguyen: The desktop Figma title is just "FAQ" (481:255); phones keep the long title (486:248).
	shortTitle: "FAQ",
	footer: "Still curious? Ask the town criers on",
	footerLink: "Discord",
	items: FAQ_ITEMS,
} as const;
