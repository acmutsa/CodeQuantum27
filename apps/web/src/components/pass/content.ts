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

// Tri Nguyen: Title for the full and closed states, shared by RsvpLock and RsvpSheet.
export const RSVP_TITLE = {
	full: "The venue is full",
	closed: "RSVPs are closed",
} as const;

// Tri Nguyen: RSVP text (spec: docs/superpowers/specs/2026-12-02-pass-rsvp-design.md). Shown on the Pass tab, the ?rsvp=1 sheet and the phone menu.
export const RSVP_COPY = {
	banner: "You're registered! One step left: RSVP",
	lockTitle: "RSVP to get your QR",
	lockBody: "Show it at the door on Feb 20 to check in. It takes 5 seconds.",
	rsvpNow: "RSVP now",
	sheetTitle: "One last step,",
	spots: "Spots claimed",
	spotsCount: "and counting",
	deadline: "RSVP by Feb 18",
	deadlineNote: "So we order enough food and swag",
	checkAttend: "I can be there on Sat, Feb 20",
	checkId: "I'll bring my student or photo ID",
	hint: "Tick both boxes to confirm. Only RSVP if you're sure, spots are limited.",
	confirm: "Confirm my RSVP",
	goingTitle: "You're going!",
	goingBody:
		"Your Hacker Pass is unlocked. Show its QR at the door on Feb 20 to check in and earn your first 100 points.",
	goingButton: "See my QR",
	fullTitle: RSVP_TITLE.full,
	closedTitle: RSVP_TITLE.closed,
	walkIns: "Walk-ins are still welcome. Ask us anything on Discord.",
	discord: "Open Discord",
	backToPass: "Back to my pass",
	cancelLink: "Plans changed? Cancel my RSVP",
	cancelTitle: "Cancel your RSVP?",
	cancelBody:
		"Your QR locks again until you RSVP again. You can come back any time before the event.",
	keep: "Keep my RSVP",
	cancel: "Cancel RSVP",
	menuLocked: "RSVP to unlock your QR",
	welcomeLocked:
		"Your Hacker Pass is ready. RSVP to unlock your check-in QR for Feb 20.",
	errorNotRegistered: "Register first to RSVP.",
	errorCheckedIn: "You're already checked in, so your RSVP can't be cancelled.",
} as const;
