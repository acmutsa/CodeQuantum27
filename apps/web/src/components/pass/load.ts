import "server-only";
import { auth } from "@clerk/nextjs/server";
import c from "config";
import {
	countRsvps,
	getAllEvents,
	getHacker,
	getPointsBoard,
	getScansForUser,
} from "db/functions";
import { unstable_cache } from "next/cache";
import { redirect } from "next/navigation";
import { cache } from "react";
import { buildHackDay } from "@/components/schedule/sky/schedule-data";
import { ROUTES } from "@/components/storybook/routes";
import {
	parseRedisBoolean,
	parseRedisNumber,
	redisMGet,
} from "@/lib/utils/server/redis";
import { getHackerClass } from "./classes";
import { rankBoard, summarizeHacker } from "./points";
import { type RsvpInfo, rsvpState } from "./rsvp";

// Tri Nguyen: Everything the pass tabs and the phone menu card need about one hacker, or null when the account never registered.
// cache() makes the layout, the page and StoryNav share one set of database reads per request.
// Quests use the same events as /schedule (buildHackDay: hidden removed, sorted, max 10).
// All three reads go out at once (one Turso round trip, ~60 ms, instead of two); for an unregistered visitor the events and scans are simply unused.
export const loadPass = cache(async (userId: string) => {
	const [hacker, events, scans] = await Promise.all([
		getHacker(userId),
		getAllEvents(),
		getScansForUser(userId),
	]);
	if (!hacker?.hackerData) return null;
	const questEvents =
		buildHackDay(events, c.hackathonTimezone)?.events ?? [];
	return {
		userId,
		hacker,
		hackerClass: getHackerClass(hacker.hackerData.group),
		...summarizeHacker(
			events,
			questEvents,
			scans,
			hacker.checkinTimestamp,
			new Date(),
		),
	};
});

export type PassData = NonNullable<Awaited<ReturnType<typeof loadPass>>>;

// Tri Nguyen: Guard for every /pass tab (called by app/pass/(tabs)/layout.tsx and each page).
// Signed out → /sign-in (middleware.ts normally catches this first), not registered → /register, and the approval flag is respected if it is ever turned on.
export async function requirePass(): Promise<PassData> {
	const { userId } = await auth();
	if (!userId) redirect("/sign-in");
	const pass = await loadPass(userId);
	if (!pass) redirect(ROUTES.register);
	if (
		(c.featureFlags.core.requireUsersApproval as boolean) === true &&
		!pass.hacker.isApproved
	) {
		redirect("/i/approval");
	}
	return pass;
}

// Tri Nguyen: The leaderboard, worked out at most once every 30 seconds and shared by every viewer to keep Turso row reads low (~2,200 rows per run for 200 hackers).
// Only plain numbers and strings are cached (unstable_cache stores JSON). Rank can lag a scan by up to 30 s; points on the other tabs are live.
export const getBoard = unstable_cache(
	async () => {
		const { hackers, scans } = await getPointsBoard();
		return rankBoard(hackers, scans);
	},
	["pass-board"],
	{ revalidate: 30 },
);

// Tri Nguyen: RSVP on/off and the limit, set by organizers in /admin/toggles/registration (Redis). Same keys and defaults as that page.
export async function getRsvpSettings() {
	const [enabled, limit] = await redisMGet<string | boolean | null>(
		"config:registration:allowRSVPs",
		"config:registration:maxRSVPs",
	);
	return {
		enabled: parseRedisBoolean(enabled, true),
		limit: parseRedisNumber(
			limit == null ? null : String(limit),
			c.rsvpDefaultLimit,
		),
	};
}

// Tri Nguyen: RSVP state for the Pass tab (app/pass/(tabs)/page.tsx) and the phone menu note (StoryNav). An RSVP'd hacker needs no reads at all.
// cache() shares one Redis + one count read per request when both run on /pass.
export const loadRsvp = cache(async (rsvped: boolean): Promise<RsvpInfo> => {
	if (rsvped) return { state: "going", taken: 0, limit: 0 };
	const [{ enabled, limit }, taken] = await Promise.all([
		getRsvpSettings(),
		countRsvps(),
	]);
	return { state: rsvpState({ rsvped, enabled, taken, limit }), taken, limit };
});
