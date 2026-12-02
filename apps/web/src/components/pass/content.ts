import type { PartOfDay, QuestFilter, QuestStatus } from "./points";

// Tri Nguyen: Every piece of static text on the hacker pass tabs. Edit wording here instead of inside components.
export const PASS_COPY = {
	pageTitle: "Hacker Pass",
	ribbonStart: "✦  CodeQuantum 27",
	ribbonEnd: "Quest Pass  ✦",
	qrCaption: "Show at food & event check-ins",
	qrHint: "Tap the code to enlarge · turn brightness up",
	eventDate: "Sat · Feb 20, 2027",
	location: "UTSA Main Campus",
	questLog: "Quest Log",
	showQr: "Show QR full screen",
	showQrShort: "Show QR",
	savePass: "Save pass to phone",
	qrDialogTitle: "Your check-in code",
	qrFileName: "codequantum-pass.png",
	seeAll: "See all",
	yourPoints: "Your points",
	rank: "Rank",
	quests: "Quests",
	happeningNow: "Happening now",
	upNext: "Up next",
	mealNote: "Show your pass to get your meal",
	questHint: "Each scan adds its points right away",
	noQuests: "Quests appear here once the schedule is posted.",
	noFilterMatch: "No quests of this kind on the schedule.",
	leaderboard: "Leaderboard",
	ordersRace: "The Orders race",
	topQuesters: "Top questers",
	boardNote: "Updates every 30 seconds",
	hiddenHacker: "Hidden hacker",
	you: "You",
	points: "Points",
	pointsHistory: "Points history",
	pointsRule:
		"Check-in 100 · Workshops & ceremonies 50 · Socials 25 · Meals 0",
	noPoints:
		"No points yet. Get your pass scanned at check-in and at events.",
	welcomeKicker: "You're registered!",
	welcomeTitle: "Welcome to the",
	welcomeBody:
		"Your Hacker Pass is ready. Show its QR at the door on Feb 20 to check in and earn your first 100 points.",
	welcomeButton: "See my pass",
	welcomeHint: "Quests, the leaderboard and your points are in the tabs.",
	signOut: "Sign out",
	loading: "Loading your pass…",
} as const;

// Tri Nguyen: Words for each quest status (the icon alone is not enough for screen readers).
export const QUEST_STATUS: Record<QuestStatus, string> = {
	done: "Done",
	live: "Live now",
	missed: "Missed",
	upcoming: "Coming up",
};

export const QUEST_FILTERS: { id: QuestFilter; label: string }[] = [
	{ id: "all", label: "All" },
	{ id: "workshop", label: "Workshops" },
	{ id: "meal", label: "Meals" },
	{ id: "event", label: "Events" },
];

export const PART_LABEL: Record<PartOfDay, string> = {
	morning: "Morning",
	afternoon: "Afternoon",
	evening: "Evening",
};
